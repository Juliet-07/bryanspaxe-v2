import { useBlogPosts } from "../../hooks/useBlogPosts";
import Eyebrow from "../ui/Eyebrow";
import Reveal from "../ui/Reveal";
import Button from "../ui/Button";
import PostCard from "../sections/PostCard";

/** Latest three articles from Contentful. Hidden entirely when there are none (or the fetch fails). */
export default function Insights() {
  const { posts, loading } = useBlogPosts(3);
  if (loading || !posts.length) return null;
  return (
    <section className="sec bg-white !pt-0" id="insights">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-[30px] border-t border-line-l pt-[clamp(90px,11vw,160px)]">
          <div>
            <Eyebrow>Insights</Eyebrow>
            <h2 className="h-m mt-5">Industry news and technical notes</h2>
          </div>
          <Button to="/blog" variant="line" arrow>All articles</Button>
        </div>
        <Reveal stagger deps={[posts.length]} className="mt-11 grid gap-7 md:grid-cols-3">
          {posts.map((p) => <PostCard key={p.id} post={p} />)}
        </Reveal>
      </div>
    </section>
  );
}
