import { PostList } from "~/components/PostList";
import { BLOG_PATH, SUBSCRIBE_URL, formatDate, getPosts, type PostMeta } from "~/lib/blog";

interface ArticleLayoutProps {
  meta: PostMeta;
  /** Trusted, build-time HTML fragment from app/content/blog/<slug>.html */
  html: string;
}

export function ArticleLayout({ meta, html }: ArticleLayoutProps) {
  const hasUpdate = meta.updated && meta.updated !== meta.date;
  const more = getPosts().filter(({ slug }) => slug !== meta.slug).slice(0, 3);

  return (
    <main className="article-main">
      <article>
        <header className="article-header">
          <h1 className="article-title">{meta.title}</h1>
          <p className="dek">{meta.description}</p>
          <div className="byline">
            <img src="/apple-touch-icon.png" alt="" aria-hidden="true" width={40} height={40} />
            <div>
              <a href="/">Humza Khan</a>
              <p>
                <time dateTime={meta.date}>{formatDate(meta.date)}</time>
                {hasUpdate && (
                  <>
                    {" · updated "}
                    <time dateTime={meta.updated}>{formatDate(meta.updated!)}</time>
                  </>
                )}
                {` · ${meta.readingMinutes} min read`}
              </p>
            </div>
          </div>
        </header>
        <div className="article-body" dangerouslySetInnerHTML={{ __html: html }} />
        <footer className="article-footer">
          <p>Get the next post by email.</p>
          <a className="subscribe" href={SUBSCRIBE_URL} rel="noopener">Subscribe</a>
          {meta.originalUrl && (
            <p className="article-origin">
              Originally published on <a href={meta.originalUrl} rel="noopener">Substack</a>.
            </p>
          )}
        </footer>
      </article>

      {more.length > 0 && (
        <section className="article-more">
          <h2>More posts</h2>
          <PostList posts={more} heading="h3" />
          <a className="article-all" href={BLOG_PATH}>See all</a>
        </section>
      )}
    </main>
  );
}
