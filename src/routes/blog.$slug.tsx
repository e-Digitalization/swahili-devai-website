import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Clock, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { supabase } from "@/integrations/supabase/client";
import { Reveal } from "@/components/site/Reveal";
import { getCoverForSlug } from "@/lib/blog-covers";

type FullPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  tag: string;
  read_minutes: number;
  published_at: string;
  author_name: string;
  cover_image_url: string | null;
};

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    const { data, error } = await supabase
      .from("blog_posts" as never)
      .select(
        "id, slug, title, excerpt, content, tag, read_minutes, published_at, author_name, cover_image_url",
      )
      .eq("slug" as never, params.slug as never)
      .eq("published" as never, true as never)
      .maybeSingle();
    if (error) throw error;
    if (!data) throw notFound();

    const { data: more } = await supabase
      .from("blog_posts" as never)
      .select("id, slug, title, tag, read_minutes, published_at, cover_image_url")
      .eq("published" as never, true as never)
      .neq("slug" as never, params.slug as never)
      .order("published_at", { ascending: false })
      .limit(3);

    type Related = Pick<
      FullPost,
      "id" | "slug" | "title" | "tag" | "read_minutes" | "published_at" | "cover_image_url"
    >;
    return { post: data as unknown as FullPost, related: (more ?? []) as unknown as Related[] };
  },
  head: ({ loaderData }) => {
    const post = loaderData?.post;
    if (!post) return { meta: [{ title: "Article — Swahili Developers" }] };
    const cover = getCoverForSlug(post.slug, post.cover_image_url);
    return {
      meta: [
        { title: `${post.title} — Swahili Developers` },
        { name: "description", content: post.excerpt },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.excerpt },
        { property: "og:type", content: "article" },
        ...(cover
          ? [
              { property: "og:image", content: cover },
              { name: "twitter:image", content: cover },
            ]
          : []),
      ],
    };
  },
  errorComponent: ({ error, reset }) => (
    <section className="container-page py-24 text-center">
      <h1 className="display-section">Couldn't load article</h1>
      <p className="mt-3 text-muted-foreground">{error.message}</p>
      <button
        onClick={reset}
        className="mt-6 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"
      >
        Retry
      </button>
    </section>
  ),
  notFoundComponent: () => (
    <section className="container-page py-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="display-section mt-3">Article not found</h1>
      <p className="mt-3 text-muted-foreground">
        The article you're looking for doesn't exist or hasn't been published yet.
      </p>
      <Link
        to="/blog"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Insights
      </Link>
    </section>
  ),
  component: PostPage,
});

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "2-digit",
    year: "numeric",
  });
}

function PostPage() {
  type Related = Pick<
    FullPost,
    "id" | "slug" | "title" | "tag" | "read_minutes" | "published_at" | "cover_image_url"
  >;
  const loaderData = Route.useLoaderData() as { post: FullPost; related: Related[] };
  const { post, related } = loaderData;
  const cover = getCoverForSlug(post.slug, post.cover_image_url);

  return (
    <>
      {/* Cinematic hero */}
      <section className="relative overflow-hidden bg-brand-ink text-primary-foreground">
        {cover && (
          <motion.img
            src={cover}
            alt=""
            initial={{ scale: 1.08, opacity: 0.6 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 h-full w-full object-cover opacity-50"
            aria-hidden
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-ink/70 via-brand-ink/85 to-brand-ink" aria-hidden />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-brand-green/30 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute right-0 top-10 h-72 w-72 rounded-full bg-brand-yellow/15 blur-3xl"
        />

        <div className="container-page relative z-10 pt-10 pb-16 md:pt-14 md:pb-24">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-foreground/70 hover:text-primary-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> All articles
          </Link>

          <div className="mx-auto mt-10 max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.18em] text-primary-foreground/70"
            >
              <span className="rounded-full bg-brand-yellow px-3 py-1 font-semibold text-brand-ink">
                {post.tag}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                {formatDate(post.published_at)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {post.read_minutes} min read
              </span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl"
            >
              {post.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="mt-6 text-lg leading-relaxed text-primary-foreground/80 md:text-xl"
            >
              {post.excerpt}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="mt-10 flex items-center gap-3 border-t border-primary-foreground/15 pt-6"
            >
              <span
                aria-hidden
                className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-green/30 text-sm font-semibold text-brand-yellow"
              >
                {post.author_name.charAt(0)}
              </span>
              <div className="text-sm">
                <p className="font-medium">{post.author_name}</p>
                <p className="text-primary-foreground/60">Published {formatDate(post.published_at)}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Article body */}
      <article className="container-page pt-12 pb-16 md:pt-16 md:pb-24">
        <Reveal>
          <div className="prose-article mx-auto max-w-3xl">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
          </div>
        </Reveal>

        {/* Author footer */}
        <div className="mx-auto mt-16 max-w-3xl">
          <div className="rounded-3xl border border-border bg-surface p-6 md:p-8">
            <div className="flex items-start gap-4">
              <span
                aria-hidden
                className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-green/15 text-base font-semibold text-brand-green"
              >
                {post.author_name.charAt(0)}
              </span>
              <div className="flex-1">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Written by
                </p>
                <p className="mt-1 font-display text-lg font-semibold tracking-tight">
                  {post.author_name}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Field notes from the team building Swahili-first AI across East Africa.
                </p>
                <Link
                  to="/contact"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green"
                >
                  Work with us <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-border bg-surface">
          <div className="container-page py-16">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Keep reading</p>
                <h2 className="display-section mt-3 text-2xl md:text-3xl">More from the field</h2>
              </div>
              <Link
                to="/blog"
                className="hidden items-center gap-1.5 text-sm font-medium text-brand-green sm:inline-flex"
              >
                All articles <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {related.map((r, i) => {
                const rc = getCoverForSlug(r.slug, r.cover_image_url);
                return (
                  <motion.div
                    key={r.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.45, delay: i * 0.06 }}
                  >
                    <Link
                      to="/blog/$slug"
                      params={{ slug: r.slug }}
                      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background transition-all hover:-translate-y-1 hover:shadow-elegant"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-surface-strong">
                        {rc ? (
                          <img
                            src={rc}
                            alt=""
                            loading="lazy"
                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                          />
                        ) : (
                          <div className="absolute inset-0 bg-gradient-to-br from-brand-ink to-brand-green/40" />
                        )}
                      </div>
                      <div className="flex flex-1 flex-col gap-3 p-6">
                        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                          <span className="font-semibold text-brand-green">{r.tag}</span>
                          <span>·</span>
                          <span>{r.read_minutes} min</span>
                        </div>
                        <h3 className="font-display text-lg font-semibold leading-tight tracking-tight">
                          {r.title}
                        </h3>
                        <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-transform group-hover:translate-x-1">
                          Read <ArrowRight className="h-4 w-4" />
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
