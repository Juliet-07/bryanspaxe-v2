import { useBlogPosts } from "../hooks/useBlogPosts";
import PageHero, { Crumb } from "../components/sections/PageHero";
import Eyebrow from "../components/ui/Eyebrow";
import SplitText from "../components/ui/SplitText";
import Reveal from "../components/ui/Reveal";
import PostCard from "../components/sections/PostCard";
import CtaBand from "../components/sections/CtaBand";
import { usePageTitle } from "../hooks/usePageTitle";

export default function Blog() {
  usePageTitle("Insights");
  const { posts, loading } = useBlogPosts();
  return (
    <>
      <PageHero>
        <Crumb items={[["Home", "/"], ["Insights"]]} />
        <Eyebrow tone="dark">Insights</Eyebrow>
        <SplitText as="h1" hero className="h-xl mt-[22px] max-w-[12ch]">Industry news and technical notes.</SplitText>
        <Reveal as="p" className="muted-d mt-[26px] max-w-[56ch] text-[19px]">Updates from the Bryanspaxe team on process automation, instrumentation and engineering supply.</Reveal>
      </PageHero>
      <section className="sec min-h-[40vh]">
        <div className="wrap">
          {loading && <p className="text-steel">Loading articles…</p>}
          {!loading && !posts.length && <p className="text-steel">No articles have been published yet. Please check back soon.</p>}
          <Reveal stagger deps={[posts.length]} className="grid gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => <PostCard key={p.id} post={p} />)}
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
