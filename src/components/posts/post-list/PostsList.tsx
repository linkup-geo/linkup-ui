import Sheet from "@/components/common/Sheet";
import type { Post } from "@/types/post";

import PostCard from "./PostCard";

export default function PostsList({ posts }: { posts: Post[] }) {
  return (
    <Sheet>
      {posts.map((post, index) => (
        <PostCard key={post.id} post={post} isFirst={index === 0} />
      ))}
    </Sheet>
  );
}
