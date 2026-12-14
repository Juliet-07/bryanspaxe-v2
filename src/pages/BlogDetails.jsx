import { useParams } from "react-router-dom";
import { useBlogPost, formatDate } from "../hooks/useBlogPosts";
import PageHero, { Crumb } from "../components/sections/PageHero";
import Button from "../components/ui/Button";
import CtaBand from "../components/sections/CtaBand";
import { usePageTitle } from "../hooks/usePageTitle";

export default function BlogDetails() {
  const { id } = useParams();
  const { post, loading } = useBlogPost(id);
  usePageTitle(post?.title || "Insights");
  return (
    <>
      <PageHero>
        <Crumb items={[["Home", "/"], ["Insights", "/blog"], [post ? "Article" : "…"]]} />
        {post && (
          <>
            <span className="font-mono text-[13px] font-medium uppercase leading-none tracking-[.12em] text-signal-lit">{formatDate(post.date)}</span>
            <h1 className="mt-[18px] max-w-[22ch] text-[clamp(36px,5vw,76px)] font-extrabold leading-none tracking-[-.03em] stretch-118">{post.title}</h1>
          </>
        )}
      </PageHero>
      <section className="sec">
        <div className="wrap">
          <div className="mx-auto max-w-[760px]">
            {loading && <p className="text-steel">Loading…</p>}
            {!loading && !post && (
              <>
                <p className="text-steel">We could not find that article.</p>
                <Button to="/blog" variant="line" arrow className="mt-6">Back to insights</Button>
              </>
            )}
            {post && (
              <article>
                {post.image && <img src={post.image} alt="" className="mb-10 aspect-[16/9] w-full rounded-[20px] object-cover" />}
                {post.summary && <p className="mb-8 font-display text-[clamp(20px,2vw,26px)] font-medium leading-[1.4] stretch-104">{post.summary}</p>}
                <div className="whitespace-pre-line text-[18px] leading-[1.75] text-ink/85">{post.content}</div>
                <Button to="/blog" variant="line" className="mt-12">← All articles</Button>
              </article>
            )}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
