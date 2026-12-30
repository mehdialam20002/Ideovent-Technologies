import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, CalendarDays, PenLine, Share2 } from "lucide-react";

import Layout from "@/components/layout/Layout";
import { Seo } from "@/components/seo/Seo";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/Reveal";
import { CtaButton } from "@/components/ui/cta-button";
import { EmptyState } from "@/components/ui/empty-state";
import { Aurora } from "@/components/ui/aurora";
import { staggerContainer, fadeUp } from "@/lib/motion";
import { useCms, useCollection, useDeferredBodies } from "@/lib/cms/context";
import { sanitizeRich } from "@/lib/sanitize";
import type { BlogPost } from "@/lib/cms/types";
import { postSeo } from "@/lib/seo/pages";
import { blogPostingNode } from "@/lib/seo/schema";
import { formatPostDate as formatDate, postByline } from "@/lib/postDate";

/** Single article view for /blog/: slug. */
export default function BlogDetail() {
  // /blogs/:id is the old site's address for a post (App.tsx keeps the route,
  // vercel.json 301s it). It names its parameter `id`, so read either one: the
  // lookup below already falls back to matching the id. The canonical is always
  // /blog/<slug>.
  const { slug: slugParam, id: idParam } = useParams();
  const slug = slugParam ?? idParam;
  // The nine article bodies are ~38 KB of HTML and are not in the entry chunk;
  // the /blog grid runs entirely off the metadata in the seed. This asks for them.
  const bodiesReady = useDeferredBodies();
  const posts = useCollection("posts");
  const { loading, data } = useCms();

  const post = useMemo<BlogPost | undefined>(
    () => posts.find((p) => p.slug === slug) ?? posts.find((p) => p.id === slug),
    [posts, slug]
);

  /* "Keep reading": the three posts AFTER this one, wrapping round (2 Oct 2026).
     It used to be the first three of the list on every page, so with five posts
     the fourth and fifth were linked from nowhere: internal links are how a
     crawler, and a reader, find a post. Now every post is linked from three. */
  const related = useMemo(() => {
    if (!post) return [] as BlogPost[];
    const live = posts.filter((p) => p.status !== "draft");
    const at = live.findIndex((p) => p.id === post.id);
    const others = at < 0 ? live : [...live.slice(at + 1), ...live.slice(0, at)];
    const shared = others.filter((p) => p.tags?.some((t) => post.tags?.includes(t)));
    const pool = shared.length ? shared : others;
    return pool.slice(0, 3);
  }, [posts, post]);

  // A post written in /admin lives only in the store's rows, so until load()
  // answers it would read as "not found". Hold a quiet placeholder instead.
  if (!post && loading) return <Layout><div className="min-h-[60vh]" aria-busy="true" /></Layout>;

  if (!post) {
    return (
      <Layout>
        {/* noindex: this friendly page still returns HTTP 200, so a mistyped or
            unpublished /blog/* URL would otherwise be indexed as a duplicate
            soft 404. */}
        <Seo title="Post not found" description="This article could not be found." path="/blog" noindex />
        <EmptyState
          headingAs="h1"
          eyebrow="Not found"
          icon={<PenLine className="h-5 w-5" aria-hidden="true" />}
          title={<>We could not find that{' '}<span className="accent-italic">article.</span></>}
          body="The post may have been renamed, or taken down because it was no longer accurate. Everything still published is on the blog index."
          action={{ label: "Back to the blog", href: "/blog" }}
          links={[{ label: "Selected work", to: "/work" }, { label: "Talk to us", to: "/contact" }]}
        />
      </Layout>
);
  }

  /* The post's canonical address (3 Oct 2026). It was window.location.href, and the
     build's render of this page has no window, so a hydrated page kept the
     build's relative "/blog/<slug>" in the share link (React 18 does not repair
     attributes while hydrating). The canonical is also the address to share. */
  const shareUrl = `${(data.settings?.defaultSeo?.canonicalHost || "").replace(/\/$/, "")}/blog/${post.slug}`;
  const awaitingBody = !post.body && !bodiesReady;

  return (
    <Layout>
      {/* Title (post title + brand when it fits in 60), a description cut at a
          sentence within 155, and the BlogPosting node: the same helpers the
          build uses for this post's prerendered head (src/lib/seo/pages.ts,
          schema.ts), so the two cannot disagree. */}
      <Seo
        title={postSeo(post).title}
        fullTitle
        description={postSeo(post).description}
        image={post.coverImage}
        path={`/blog/${post.slug}`}
        type="article"
        publishedTime={post.publishDate}
        breadcrumbs={[
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
        schema={blogPostingNode(post)}
      />

      {/* Header */}
      <section className="section relative overflow-hidden pb-0">
        <Aurora />
        {/* NO ENTRANCE MOTION ABOVE THE FOLD (1 Oct 2026): the h1 and the cover
            image, the page's largest paint, sat inside <Reveal> at opacity 0
            until JavaScript faded them in (SEO audit, P1-2). */}
        <div className="container-page relative">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to blog
          </Link>

          <div className="mx-auto mt-8 flex max-w-3xl flex-col items-center gap-6 text-center">
            {post.tags?.length ? (
              <div className="flex flex-wrap justify-center gap-1.5">
                {post.tags.slice(0, 4).map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            ) : null}

            <h1 className="text-display font-display font-semibold text-balance">{post.title}</h1>

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <PenLine className="h-3.5 w-3.5" aria-hidden="true" /> {postByline(post.author)}
              </span>
              {/* No date unless the record has a real one (see seed.ts). Labelled
                  "Published", as Google's byline-date guidance asks, and in a
                  <time> carrying the same value BlogPosting sends as
                  datePublished. */}
              {post.publishDate && (
                <span className="inline-flex items-center gap-1.5 tabular-nums whitespace-nowrap">
                  <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" /> Published{" "}
                  <time dateTime={post.publishDate}>{formatDate(post.publishDate)}</time>
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Cover image */}
      {post.coverImage && (
        <section className="section pt-10">
          <div className="container-page">
            <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-border bg-card/60">
              {/* Decorative header image: the <h1> above it already carries the title. */}
              <img
                src={post.coverImage}
                alt=""
                width={1200}
                height={675}
                // fetchpriority goes through as a plain attribute: React 18's types have
                // no prop for it. (The eslint-disable that sat here named a rule this
                // project does not install, which ESLint reports as an error itself.)
                {...({ fetchpriority: "high" } as Record<string, string>)}
                decoding="async"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </div>
        </section>
)}

      {/* Article body */}
      <section className="section pt-0">
        <div className="container-page">
          {/* amount={0} is load-bearing. Reveal's default is amount=0.2, "fire
              once 20% of the element is on screen". And a blog post body is
              taller than five viewports, so 20% of it never fits on screen at
              once and the IntersectionObserver never fires. Measured on
              /blog/why-digital-transformation-…: body 4,080px, viewport 605px,
              computed opacity "0": the post rendered COMPLETELY BLANK below the
              cover image. It only appeared on tall (900px+) viewports, which is
              why it survived earlier checks. */}
          <Reveal amount={0}>
            {awaitingBody ? (
              /* The article HTML is a separate chunk (see useDeferredBodies at the
                 top of this component). aria-busy plus a polite live region tells a
                 screen reader the text is on its way instead of handing it an empty
                 article; the bars themselves are aria-hidden. */
              <div aria-busy="true" aria-live="polite" className="mx-auto max-w-3xl">
                <p className="sr-only">Loading the article.</p>
                <div aria-hidden="true" className="space-y-3">
                  {["w-full", "w-full", "w-11/12", "w-2/5", "w-full", "w-full", "w-full", "w-9/12"].map(
                    (w, i) => (
                      <div
                        key={i}
                        className={`h-4 rounded bg-muted ${w} ${i === 3 ? "mt-10 h-7": ""}`}
                      />
)
)}
                </div>
              </div>
): (
            <div
              className={[
                "prose prose-lg mx-auto max-w-3xl leading-relaxed text-foreground/90",
                "[&>p]:my-5 [&>p]:text-foreground/85",
                "[&>h2]:mt-12 [&>h2]:mb-4 [&>h2]:font-display [&>h2]:text-2xl [&>h2]:font-semibold [&>h2]:text-foreground md:[&>h2]:text-3xl",
                "[&>h3]:mt-10 [&>h3]:mb-3 [&>h3]:font-display [&>h3]:text-xl [&>h3]:font-semibold [&>h3]:text-foreground",
                "[&>h4]:mt-8 [&>h4]:mb-2 [&>h4]:font-display [&>h4]:text-lg [&>h4]:font-semibold [&>h4]:text-foreground",
                "[&_a]:font-medium [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-primary/80",
                "[&_strong]:text-foreground [&_strong]:font-semibold",
                // "marker:text-primary", one token. A space after the colon (26 Sep
                // release) split it into a bare `text-primary` on this container,
                // which coloured every list item instead of only the bullets.
                "[&>ul]:my-5 [&>ul]:list-disc [&>ul]:pl-6 [&>ul>li]:my-2 [&>ul>li]:marker:text-primary",
                "[&>ol]:my-5 [&>ol]:list-decimal [&>ol]:pl-6 [&>ol>li]:my-2 [&>ol>li]:marker:text-muted-foreground",
                "[&>blockquote]:my-6 [&>blockquote]:rounded-r-2xl [&>blockquote]:border-l-4 [&>blockquote]:border-primary [&>blockquote]:bg-card/60 [&>blockquote]:py-2 [&>blockquote]:pl-5 [&>blockquote]:pr-4 [&>blockquote]:italic [&>blockquote]:text-foreground/80",
                "[&_code]:rounded [&_code]:bg-muted [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-sm [&_code]:text-foreground",
                "[&>pre]:my-6 [&>pre]:overflow-x-auto [&>pre]:rounded-2xl [&>pre]:border [&>pre]:border-border [&>pre]:bg-muted [&>pre]:p-5 [&>pre]:text-sm [&_pre_code]:bg-transparent [&_pre_code]:p-0",
                "[&_img]:my-8 [&_img]:rounded-2xl [&_img]:border [&_img]:border-border",
                "[&>hr]:my-10 [&>hr]:border-border",
                // Tables (2 Oct 2026, the price comparisons). The typography plugin
                // is not installed, so `prose` styles nothing and a table arrived
                // bare. sanitizeRich wraps each table in div.legal-table; that box
                // scrolls sideways on a phone, so a table of three or more columns
                // keeps a readable width and the page itself never scrolls sideways.
                "[&_.legal-table]:my-8 [&_.legal-table]:overflow-x-auto [&_.legal-table]:rounded-2xl [&_.legal-table]:border [&_.legal-table]:border-border",
                "[&_table]:w-full [&_table]:border-collapse [&_table]:text-left [&_table]:text-sm md:[&_table]:text-base [&_table:has(th:nth-child(3))]:min-w-[34rem]",
                "[&_th]:bg-muted/60 [&_th]:px-4 [&_th]:py-3 [&_th]:align-top [&_th]:font-semibold [&_th]:text-foreground",
                "[&_td]:px-4 [&_td]:py-3 [&_td]:align-top [&_td]:text-foreground/85 [&_td:first-child]:font-medium [&_td:first-child]:text-foreground [&_tbody_tr]:border-t [&_tbody_tr]:border-border",
              ].join(" ")}
              dangerouslySetInnerHTML={{ __html: sanitizeRich(post.body) }}
            />
)}
          </Reveal>
        </div>
      </section>

      {/* Share / CTA footer */}
      <section className="section pt-0">
        <div className="container-page">
          <Reveal>
            <div className="card-surface relative mx-auto flex max-w-3xl flex-col items-center gap-5 overflow-hidden rounded-3xl border border-border bg-card/60 px-8 py-12 text-center">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Share2 className="h-5 w-5" />
              </span>
              <h2 className="font-display text-2xl font-semibold text-balance">
                Enjoyed this{' '}<span className="accent-italic text-gradient">read</span>?
              </h2>
              <p className="max-w-md text-sm text-muted-foreground">
                Share it with your team, or start a conversation with us about building something great.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <CtaButton cta={{ label: "Start a project", href: "/contact", variant: "primary" }} />
                <a
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}`}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Share2 className="h-4 w-4" /> Share
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Read more */}
      {related.length > 0 && (
        <section className="section pt-0">
          <div className="container-page">
            <SectionHeading
              align="left"
              eyebrow="Keep reading"
              title={<>More from the{' '}<span className="accent-italic text-gradient">journal</span></>}
              subtitle="Hand-picked articles you might also enjoy."
            />

            <motion.div
              variants={staggerContainer()}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {related.map((p) => (
                <motion.article key={p.id} variants={fadeUp}>
                  <Link
                    to={`/blog/${p.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card/60 transition-transform duration-200 hover:-translate-y-1 motion-reduce:hover:translate-y-0"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={p.coverImage}
                        alt=""
                        width={800}
                        height={500}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                    </div>
                    <div className="flex flex-1 flex-col gap-3 p-6">
                      <div className="flex flex-wrap gap-1.5">
                        {p.tags?.slice(0, 2).map((t) => (
                          <span key={t} className="rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground">
                            {t}
                          </span>
))}
                      </div>
                      <h3 className="font-display text-lg font-semibold leading-snug text-balance transition-colors group-hover:text-primary">
                        {p.title}
                      </h3>
                      <p className="line-clamp-3 text-sm text-muted-foreground">{p.excerpt}</p>
                      <div className="mt-auto flex items-center justify-between gap-4 pt-2 text-xs text-muted-foreground">
                        {p.publishDate ? (
                          <span className="inline-flex items-center gap-1.5 tabular-nums whitespace-nowrap">
                            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />{" "}
                            <time dateTime={p.publishDate}>{formatDate(p.publishDate)}</time>
                          </span>
                        ) : <span aria-hidden="true" />}
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.article>
))}
            </motion.div>
          </div>
        </section>
)}
    </Layout>
);
}
