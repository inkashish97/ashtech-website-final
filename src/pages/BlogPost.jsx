import React from "react";
import { BLOG_POSTS } from "../content/blog/index.js";
import { useContent } from "../content/pages.js";
import { BlogLayout, LoadingPage } from "../components/layouts.jsx";

export function BlogPostPage({ slug, nav, onContent }) {
  const meta = BLOG_POSTS.find(x => x.slug === slug) || BLOG_POSTS[0];
  const b = useContent("post", meta.slug, onContent);
  const others = BLOG_POSTS.filter(x => x.slug !== meta.slug);
  const related = [...others.filter(x => x.tag === meta.tag), ...others.filter(x => x.tag !== meta.tag)].slice(0, 3);
  if (!b) return <LoadingPage title={meta.title} lead={meta.excerpt} />;
  return <BlogLayout b={b} related={related} nav={nav} />;
}
