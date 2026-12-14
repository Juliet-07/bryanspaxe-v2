import { useEffect, useState } from "react";
import { createClient } from "contentful";

const space = import.meta.env.VITE_CONTENTFUL_SPACEID;
const accessToken = import.meta.env.VITE_CONTENTFUL_ACCESS_TOKEN;
const client = space && accessToken ? createClient({ space, accessToken }) : null;

/** Blog posts from Contentful (same content model as the previous site). */
export function useBlogPosts(limit) {
  const [state, setState] = useState({ posts: [], loading: Boolean(client) });
  useEffect(() => {
    if (!client) return undefined;
    let alive = true;
    client
      .getEntries(limit ? { limit } : {})
      .then((res) => alive && setState({ posts: res.items.map(normalisePost), loading: false }))
      .catch((err) => {
        console.error("Could not load blog posts:", err);
        if (alive) setState({ posts: [], loading: false });
      });
    return () => {
      alive = false;
    };
  }, [limit]);
  return state;
}

export function useBlogPost(id) {
  const [state, setState] = useState({ post: null, loading: Boolean(client) });
  useEffect(() => {
    if (!client) return undefined;
    let alive = true;
    client
      .getEntry(id)
      .then((entry) => alive && setState({ post: normalisePost(entry), loading: false }))
      .catch((err) => {
        console.error("Could not load blog post:", err);
        if (alive) setState({ post: null, loading: false });
      });
    return () => {
      alive = false;
    };
  }, [id]);
  return state;
}

function normalisePost(entry) {
  const f = entry.fields || {};
  const url = f.blogImage?.fields?.file?.url;
  return {
    id: entry.sys.id,
    title: f.popularMachinesThatServeIndustryPurpose,
    summary: f.blogSummary,
    content: f.postContent,
    date: f.dateCreated,
    image: url ? (url.startsWith("//") ? `https:${url}` : url) : null,
  };
}

export const formatDate = (d) =>
  d ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date(d)) : "";
