import { formatDate, postPath, type PostMeta } from "~/lib/blog";

/** Posts as a plain list: title, summary, date, and the cover as a thumbnail. */
export function PostList({ posts, heading: Heading = "h2" }: { posts: PostMeta[]; heading?: "h2" | "h3" }) {
  return (
    <ul className="post-list">
      {posts.map((post) => (
        <li key={post.slug}>
          <a className="post-row" href={postPath(post.slug)}>
            <div>
              <Heading className="post-row-title">{post.title}</Heading>
              <p className="post-row-desc">{post.description}</p>
              <p className="post-row-meta">
                <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
              </p>
            </div>
            {post.image && (
              // The title is right beside it, so the thumbnail is decorative.
              <span className="post-row-thumb">
                <img src={post.image.src} alt="" aria-hidden="true" width={post.image.width} height={post.image.height} loading="lazy" decoding="async" />
              </span>
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}
