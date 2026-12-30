
import { getAllPosts } from "@/lib/posts";

export default function TestPostsPage() {
  const posts = getAllPosts();

  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="mb-6 text-2xl font-bold">
        Content System Test
      </h1>

      <p className="mb-6">
        Posts found: {posts.length}
      </p>

      {posts.map((post) => (
        <article
          key={post.slug}
          className="mb-6 rounded-xl border p-5"
        >
          <h2 className="text-xl font-semibold">{post.title}</h2>
          <p>{post.description}</p>
          <p className="mt-2 text-sm">
            Slug: {post.slug} · Reading time: {post.readingTime} min
          </p>
          <p className="text-sm">Tags: {post.tags.join(", ")}</p>
        </article>
      ))}
    </main>
  );
}
