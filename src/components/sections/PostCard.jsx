import { formatDate } from "../../hooks/useBlogPosts";
import TLink from "../ui/TLink";

export default function PostCard({ post }) {
  return (
    <TLink to={`/blogDetails/${post.id}`} data-cursor="Read" className="group flex flex-col gap-3.5 no-underline">
      <div className="aspect-[3/2] overflow-hidden rounded-2xl bg-paper">
        {post.image && <img src={post.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.06]" />}
      </div>
      <span className="font-mono text-xs font-medium uppercase leading-none tracking-[.08em] text-steel">{formatDate(post.date)}</span>
      <h3 className="text-[21px] font-bold leading-[1.2] stretch-106">{post.title}</h3>
      {post.summary && <p className="line-clamp-3 text-[15px] text-steel">{post.summary}</p>}
    </TLink>
  );
}
