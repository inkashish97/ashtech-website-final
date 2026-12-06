#!/usr/bin/env python3
"""Local server for the ASHTECH SEO Audit tool.

Serves the tool and fetches audited pages directly from this computer, so URL audits
do not depend on public CORS proxies. Standard library only.

    python3 server.py                  # http://127.0.0.1:8090
    python3 server.py --port 9000
    python3 server.py --allow-private  # also allow auditing localhost / LAN sites

Safety: listens on 127.0.0.1 only, answers only requests addressed to 127.0.0.1/localhost
(blocks DNS rebinding), sends no CORS headers and requires a custom header on /api/ calls
(other websites cannot use it), fetches only http(s), refuses private and local network
addresses unless --allow-private is given, re-checks every redirect, and caps time and size.
"""
import argparse
import http.client
import ipaddress
import json
import os
import re
import socket
import ssl
import sys
import time
import zlib
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urljoin, urlsplit

ROOT = os.path.dirname(os.path.abspath(__file__))
MAX_BYTES = 10 * 1024 * 1024
TIMEOUT = 15
MAX_REDIRECTS = 5
USER_AGENT = ("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
              "(KHTML, like Gecko) Chrome/131.0 Safari/537.36 ASHTECH-SEO-Audit/1.0")
PASS_HEADERS = {"content-type", "x-robots-tag", "content-encoding", "strict-transport-security",
                "cache-control", "server", "last-modified", "content-length", "link", "vary"}


class FetchError(Exception):
    def __init__(self, message, blocked=False):
        super().__init__(message)
        self.blocked = blocked


def is_blocked_ip(ip):
    if ip.version == 6 and ip.ipv4_mapped:
        ip = ip.ipv4_mapped
    return (ip.is_private or ip.is_loopback or ip.is_link_local or ip.is_reserved
            or ip.is_multicast or ip.is_unspecified)


def resolve(host, port, allow_private):
    try:
        infos = socket.getaddrinfo(host, port, type=socket.SOCK_STREAM)
    except socket.gaierror:
        raise FetchError("could not find the server " + host + " (DNS lookup failed)")
    if not allow_private:
        for info in infos:
            ip = ipaddress.ip_address(info[4][0].split("%")[0])
            if is_blocked_ip(ip):
                raise FetchError(host + " points to a private or local address (" + str(ip) + "). "
                                 "Start the helper with --allow-private to audit local sites.", blocked=True)
    return infos[0][4]


class PinnedHTTPConnection(http.client.HTTPConnection):
    """Connects to the IP address we already checked, so DNS cannot change in between."""
    def __init__(self, host, port, addr):
        super().__init__(host, port, timeout=TIMEOUT)
        self._addr = addr

    def connect(self):
        self.sock = socket.create_connection(self._addr[:2], TIMEOUT)


class PinnedHTTPSConnection(http.client.HTTPSConnection):
    def __init__(self, host, port, addr):
        super().__init__(host, port, timeout=TIMEOUT, context=ssl.create_default_context())
        self._addr = addr

    def connect(self):
        sock = socket.create_connection(self._addr[:2], TIMEOUT)
        self.sock = self._context.wrap_socket(sock, server_hostname=self.host)


def decompress(raw, encoding):
    if encoding in ("gzip", "x-gzip", "deflate"):
        wbits = 16 + zlib.MAX_WBITS if encoding != "deflate" else zlib.MAX_WBITS
        try:
            d = zlib.decompressobj(wbits)
            return d.decompress(raw, MAX_BYTES * 3)
        except zlib.error:
            if encoding == "deflate":
                return zlib.decompressobj(-zlib.MAX_WBITS).decompress(raw, MAX_BYTES * 3)
            raise FetchError("the server sent a corrupt compressed response")
    return raw


def decode(body, content_type):
    m = re.search(r"charset=([\w-]+)", content_type or "", re.I)
    charset = m.group(1) if m else None
    if not charset:
        m = re.search(rb"<meta[^>]+charset=[\"']?([\w-]+)", body[:4096], re.I)
        charset = m.group(1).decode("ascii", "ignore") if m else "utf-8"
    try:
        return body.decode(charset, errors="replace")
    except LookupError:
        return body.decode("utf-8", errors="replace")


def fetch(url, allow_private):
    chain = []
    started = time.monotonic()
    for _ in range(MAX_REDIRECTS + 1):
        parts = urlsplit(url)
        if parts.scheme not in ("http", "https") or not parts.hostname:
            raise FetchError("only http:// and https:// addresses can be fetched")
        https = parts.scheme == "https"
        try:
            port = parts.port or (443 if https else 80)
        except ValueError:
            raise FetchError("invalid port in URL")
        addr = resolve(parts.hostname, port, allow_private)
        conn = (PinnedHTTPSConnection if https else PinnedHTTPConnection)(parts.hostname, port, addr)
        path = (parts.path or "/") + ("?" + parts.query if parts.query else "")
        t0 = time.monotonic()
        try:
            conn.request("GET", path, headers={
                "User-Agent": USER_AGENT,
                "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,text/plain;q=0.8,*/*;q=0.5",
                "Accept-Encoding": "gzip, deflate",
                "Accept-Language": "en-GB,en;q=0.9",
                "Connection": "close",
            })
            resp = conn.getresponse()
            ttfb = round((time.monotonic() - t0) * 1000)
        except ssl.SSLCertVerificationError as e:
            conn.close()
            raise FetchError("the SSL certificate of " + parts.hostname + " could not be verified (" + str(e.verify_message or e) + ")")
        except (OSError, http.client.HTTPException) as e:
            conn.close()
            raise FetchError("could not connect to " + parts.hostname + " (" + (str(e) or e.__class__.__name__) + ")")
        chain.append({"url": url, "status": resp.status, "ms": ttfb})
        location = resp.getheader("Location")
        if resp.status in (301, 302, 303, 307, 308) and location:
            conn.close()
            url = urljoin(url, location)
            continue
        try:
            raw = resp.read(MAX_BYTES + 1)
        except (OSError, http.client.HTTPException) as e:
            conn.close()
            raise FetchError("the connection dropped while downloading (" + str(e) + ")")
        conn.close()
        truncated = len(raw) > MAX_BYTES
        raw = raw[:MAX_BYTES]
        encoding = (resp.getheader("Content-Encoding") or "").strip().lower()
        body = decompress(raw, encoding)
        headers = {k.lower(): v for k, v in resp.getheaders() if k.lower() in PASS_HEADERS}
        return {
            "ok": True, "status": resp.status, "finalUrl": url, "redirects": chain[:-1],
            "timeMs": ttfb, "totalMs": round((time.monotonic() - started) * 1000),
            "headers": headers, "encoding": encoding, "bytes": len(raw), "truncated": truncated,
            "text": decode(body, resp.getheader("Content-Type")),
        }
    raise FetchError("too many redirects (more than " + str(MAX_REDIRECTS) + ")")


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        super().end_headers()

    def host_ok(self):
        return self.headers.get("Host", "") in self.server.allowed_hosts

    def send_json(self, code, data):
        body = json.dumps(data).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_HEAD(self):
        if not self.host_ok() or self.path.startswith("/api/"):
            self.send_error(403)
            return
        super().do_HEAD()

    def do_GET(self):
        if not self.host_ok():
            self.send_error(403, "Use http://127.0.0.1 or http://localhost")
            return
        if self.path.startswith("/api/"):
            self.api()
            return
        if self.path.endswith(".py") or "/." in self.path:
            self.send_error(404)
            return
        super().do_GET()

    def api(self):
        site = self.headers.get("Sec-Fetch-Site")
        if self.headers.get("X-SEO-Tool") != "1" or (site is not None and site != "same-origin"):
            self.send_json(403, {"ok": False, "error": "forbidden"})
            return
        parts = urlsplit(self.path)
        if parts.path == "/api/health":
            self.send_json(200, {"ok": True, "tool": "ashtech-seo-helper", "version": 1,
                                 "allowPrivate": self.server.allow_private})
        elif parts.path == "/api/fetch":
            target = parse_qs(parts.query).get("url", [""])[0].strip()
            try:
                data = fetch(target, self.server.allow_private)
            except FetchError as e:
                data = {"ok": False, "error": str(e), "blocked": e.blocked}
            self.send_json(200, data)
        else:
            self.send_json(404, {"ok": False, "error": "unknown endpoint"})

    def log_message(self, fmt, *args):
        if self.path.startswith("/api/fetch"):
            target = parse_qs(urlsplit(self.path).query).get("url", [""])[0]
            sys.stderr.write("fetch " + target[:120] + "\n")


def main():
    ap = argparse.ArgumentParser(description="Serve the ASHTECH SEO Audit tool with a local page-fetch helper.")
    ap.add_argument("--port", type=int, default=8090)
    ap.add_argument("--allow-private", action="store_true", help="allow auditing localhost and private network sites")
    args = ap.parse_args()
    server = ThreadingHTTPServer(("127.0.0.1", args.port), Handler)
    server.allow_private = args.allow_private
    server.allowed_hosts = {"127.0.0.1:%d" % args.port, "localhost:%d" % args.port}
    print("ASHTECH SEO Audit running at http://127.0.0.1:%d  (Ctrl+C to stop)" % args.port)
    if args.allow_private:
        print("Private/local network addresses are allowed.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")


if __name__ == "__main__":
    main()
