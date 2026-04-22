import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { Reveal } from "@/components/site/Reveal";
import { getCoverForSlug } from "@/lib/blog-covers";

type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  tag: string;
  read_minutes: number;
  published_at: string;
  cover_image_url: string | null;
};

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Insights — Swahili Developers" },
      {
        name: "description",
        content:
          "Articles, research notes and field reports from the Swahili Developers community on AI in Africa.",
      },
      { property: "og:title", content: "Insights — Swahili Developers" },
      {
        property: "og:description",
        content: "Notes from the field on AI, Swahili NLP and African data ecosystems.",
      },
    ],
  }),
  loader: async () => {
    const { data, error } = await supabase
      .from("blog_posts" as never)
      .select("id, slug, title, excerpt, tag, read_minutes, published_at, cover_image_url")
      .eq("published" as never, true as never)
      .order("published_at", { ascending: false });
    if (error) throw error;
    return { posts: ((data ?? []) as unknown as Post[]) };
  },
  errorComponent: ({ error, reset }) => (
    <section className="container-page py-24 text-center">
      <p className="eyebrow">Insights</p>
      <h1 className="display-section mt-4">Couldn't load articles</h1>
      <p className="mt-3 text-muted-foreground">{error.message}</p>
      <button
        onClick={reset}
        className="mt-6 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"
      >
        Retry
      </button>
    </section>
  ),
  component: BlogPage,
});

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

function BlogPage() {
  const loaderData = Route.useLoaderData() as { posts: Post[] };
  const posts = loaderData.posts;
  const [featured, ...rest] = posts;
  const featuredCover = featured ? getCoverForSlug(featured.slug, featured.cover_image_url) : undefined;

  return (
    <>
      <section className="container-page pt-16 pb-12 md:pt-24 md:pb-16">
        <Reveal>
          <p className="eyebrow">Insights</p>
          <h1 className="display-hero mt-4 max-w-4xl text-pretty">
            Notes from the field.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Research, reflections and practical lessons from building AI in African contexts.
          </p>
        </Reveal>
      </section>

      {posts.length === 0 ? (
        <section className="container-page pb-24">
          <div className="rounded-3xl border border-border bg-surface p-12 text-center">
            <p className="text-muted-foreground">No articles published yet. Check back soon.</p>
          </div>
        </section>
      ) : (
        <>
          {/* Featured */}
          {featured && (
            <section className="container-page pb-12">
              <Reveal>
                <Link
                  to="/blog/$slug"
                  params={{ slug: featured.slug }}
                  className="group block overflow-hidden rounded-3xl border border-border bg-card transition-shadow hover:shadow-elegant"
                >
                  <div className="grid gap-0 md:grid-cols-12">
                    <div className="relative aspect-[16/10] overflow-hidden bg-brand-ink md:col-span-7 md:aspect-auto">
                      {featuredCover ? (
                        <>
                          <motion.img
                            src={featuredCover}
                            alt=""
                            loading="eager"
                            initial={{ scale: 1.04 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-tr from-brand-ink/85 via-brand-ink/45 to-transparent" />
                        </>
                      ) : (
                        <>
                          <motion.div
                            aria-hidden
                            className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-brand-green/30 blur-3xl"
                            animate={{ scale: [1, 1.1, 1], opacity: [0.6, 0.9, 0.6] }}
                            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                          />
                          <motion.div
                            aria-hidden
                            className="pointer-events-none absolute -bottom-20 -left-12 h-72 w-72 rounded-full bg-brand-yellow/25 blur-3xl"
                            animate={{ scale: [1.1, 1, 1.1], opacity: [0.5, 0.8, 0.5] }}
                            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                          />
                        </>
                      )}
                      <div className="relative z-10 flex h-full items-end p-8 md:p-12">
                        <div className="text-primary-foreground">
                          <span className="inline-flex items-center rounded-full bg-brand-yellow px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-ink">
                            Featured
                          </span>
                          <h2 className="mt-4 max-w-xl font-display text-3xl font-semibold tracking-tight md:text-4xl">
                            {featured.title}
                          </h2>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col justify-between gap-6 p-8 md:col-span-5 md:p-12">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                          <span className="font-semibold text-brand-green">{featured.tag}</span>
                          <span>·</span>
                          <span>{formatDate(featured.published_at)}</span>
                          <span>·</span>
                          <span>{featured.read_minutes} min read</span>
                        </div>
                        <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                          {featured.excerpt}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green transition-transform group-hover:translate-x-1">
                        Read article <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            </section>
          )}

          {/* Grid */}
          {rest.length > 0 && (
            <section className="container-page pb-24">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((p, i) => {
                  const cover = getCoverForSlug(p.slug, p.cover_image_url);
                  return (
                    <motion.article
                      key={p.id}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.45, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Link
                        to="/blog/$slug"
                        params={{ slug: p.slug }}
                        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-elegant"
                      >
                        <div className="relative aspect-[16/10] overflow-hidden bg-surface-strong">
                          {cover ? (
                            <img
                              src={cover}
                              alt=""
                              loading="lazy"
                              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                            />
                          ) : (
                            <div className="absolute inset-0 bg-gradient-to-br from-brand-ink via-brand-ink to-brand-green/40" />
                          )}
                          <div className="absolute left-4 top-4 z-10 inline-flex rounded-full bg-background/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-green backdrop-blur">
                            {p.tag}
                          </div>
                        </div>
                        <div className="flex flex-1 flex-col gap-3 p-6">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                            <span>{formatDate(p.published_at)}</span>
                            <span>·</span>
                            <span>{p.read_minutes} min read</span>
                          </div>
                          <h2 className="font-display text-xl font-semibold leading-tight tracking-tight md:text-2xl">
                            {p.title}
                          </h2>
                          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                            {p.excerpt}
                          </p>
                          <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-brand-green transition-transform group-hover:translate-x-1">
                            Read article <ArrowRight className="h-4 w-4" />
                          </span>
                        </div>
                      </Link>
                    </motion.article>
                  );
                })}
              </div>
            </section>
          )}
        </>
      )}

      <section className="container-page pb-24">
        <p className="text-center text-sm text-muted-foreground">
          Want to write with us?{" "}
          <Link to="/contact" className="link-underline font-medium text-foreground">
            Pitch a story
          </Link>
          .
        </p>
      </section>
    </>
  );
}
