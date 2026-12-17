import { absoluteUrl, getPosts, postPath } from "~/lib/blog";
import { WORKS, workPath } from "~/lib/works";

export const handle = { staticPage: true };

const escapeXml = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const SITE_UPDATED = "2026-10-19";
const WORKS_UPDATED = "2026-12-17";
const HOME_UPDATED = "2026-12-17";
const BLOG_INDEX_UPDATED = "2026-12-16";

/** Last-modified dates for static pages. "/blog/" follows the newest post. */
const STATIC_LASTMOD: Record<string, string> = {
  "/": HOME_UPDATED,
  "/works": WORKS_UPDATED,
  "/resume": WORKS_UPDATED,
  "/writings": SITE_UPDATED,
};
const WORK_PATHS = WORKS.map(workPath);
const STATIC_PATHS = ["/", "/works", ...WORK_PATHS, "/resume", "/writings", "/blog/"];

export async function loader() {
  const posts = getPosts();

  const newestPost = posts.reduce(
    (max, p) => ((p.updated ?? p.date) > max ? (p.updated ?? p.date) : max),
    "",
  );

  const pages = STATIC_PATHS.map((path) => {
    const lastmod = path === "/blog/" ? (newestPost > BLOG_INDEX_UPDATED ? newestPost : BLOG_INDEX_UPDATED) : (STATIC_LASTMOD[path] ?? WORKS_UPDATED);
    return `  <url>\n    <loc>${escapeXml(absoluteUrl(path))}</loc>\n    <lastmod>${escapeXml(lastmod)}</lastmod>\n  </url>`;
  });

  const postEntries = posts.map((post) => {
    const lines = [
      `    <loc>${escapeXml(absoluteUrl(postPath(post.slug)))}</loc>`,
      `    <lastmod>${escapeXml(post.updated ?? post.date)}</lastmod>`,
    ];
    if (post.image) {
      lines.push(
        `    <image:image>\n      <image:loc>${escapeXml(absoluteUrl(post.image.src))}</image:loc>\n    </image:image>`,
      );
    }
    return `  <url>\n${lines.join("\n")}\n  </url>`;
  });

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${[...pages, ...postEntries].join("\n")}
</urlset>
`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
