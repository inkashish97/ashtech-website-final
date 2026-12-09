import React from "react";
import { BLOG_POSTS } from "../content/blog/index.js";
import { BlogLayout } from "../components/layouts.jsx";

export function BlogPostPage({ slug, nav }) {
  const b = BLOG_POSTS.find(x => x.slug === slug) || BLOG_POSTS[0];
  const related = BLOG_POSTS.filter(x => x.slug !== b.slug).slice(0, 3);
  return <BlogLayout b={b} related={related} nav={nav} />;
}
