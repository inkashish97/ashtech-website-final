import { study as c0 } from "./mabel-immigration.js";
import { study as c1 } from "./quiero-ser-italiano.js";
import { study as c2 } from "./dilvin-australia.js";
import { study as c3 } from "./sky-riders-transport.js";
import { study as c4 } from "./urban-craft-renovation.js";
import { study as c5 } from "./luna-de-miel.js";
import { study as c6 } from "./nexo-auto-glass.js";
import { study as c7 } from "./mandalin-collective-beauty.js";

export const CASE_DETAILS = [c0, c1, c2, c3, c4, c5, c6, c7];

export const CASE_STUDIES = CASE_DETAILS.slice(0, 4).map(d => ({
  tag: d.client.tag, title: `${d.client.name} — ${d.client.services.join(", ")}`,
  metric: "", metricLabel: "", desc: d.overview, grad: d.client.grad, slug: d.slug,
}));
