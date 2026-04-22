import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, FileText, Star, BookOpen } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Reveal } from "@/components/site/Reveal";

type Publication = {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  abstract: string;
  link_url: string | null;
  pdf_url: string | null;
  category: string;
  featured: boolean;
};

export const Route = createFileRoute("/publications")({
  head: () => ({
    meta: [
      { title: "Publications — Swahili Developers" },
      {
        name: "description",
        content:
          "Peer-reviewed papers, position papers and technical reports from the Swahili Developers research community.",
      },
      { property: "og:title", content: "Publications — Swahili Developers" },
      {
        property: "og:description",
        content:
          "Research from Swahili Developers on Swahili NLP, health AI, computer vision and African data ecosystems.",
      },
    ],
  }),
  loader: async () => {
    const { data, error } = await supabase
      .from("publications" as never)
      .select("*")
      .order("year", { ascending: false })
      .order("created_at", { ascending: false });
    if (error) throw error;
    return { publications: ((data ?? []) as unknown as Publication[]) };
  },
  errorComponent: ({ error, reset }) => (
    <section className="container-page py-24 text-center">
      <h1 className="display-section">Couldn't load publications</h1>
      <p className="mt-3 text-muted-foreground">{error.message}</p>
      <button
        onClick={reset}
        className="mt-6 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"
      >
        Retry
      </button>
    </section>
  ),
  component: PublicationsPage,
});

function PublicationsPage() {
  const loaderData = Route.useLoaderData() as { publications: Publication[] };
  const publications = loaderData.publications;
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const set = new Set<string>();
    publications.forEach((p) => set.add(p.category));
    return ["All", ...Array.from(set).sort()];
  }, [publications]);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return publications;
    return publications.filter((p) => p.category === activeCategory);
  }, [publications, activeCategory]);

  const featured = publications.filter((p) => p.featured);

  return (
    <>
      <section className="container-page pt-16 pb-10 md:pt-24 md:pb-14">
        <Reveal>
          <p className="eyebrow">Publications</p>
          <h1 className="display-hero mt-4 max-w-5xl text-pretty">
            Research that grounds the work.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Peer-reviewed papers, technical reports, and position papers from the Swahili
            Developers research community and our academic collaborators.
          </p>
        </Reveal>
      </section>

      {featured.length > 0 && (
        <section className="container-page pb-12">
          <Reveal delay={0.05}>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-green">
              <Star className="h-3.5 w-3.5" /> Featured research
            </div>
          </Reveal>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {featured.map((p, i) => (
              <motion.a
                key={p.id}
                href={p.link_url ?? "#"}
                target={p.link_url ? "_blank" : undefined}
                rel="noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group relative overflow-hidden rounded-3xl border border-border bg-brand-ink p-8 text-primary-foreground transition-shadow hover:shadow-elegant"
              >
                <motion.div
                  aria-hidden
                  className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-brand-green/30 blur-3xl"
                  animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
                  transition={{ duration: 7 + i, repeat: Infinity, ease: "easeInOut" }}
                />
                <div className="relative">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-brand-yellow">
                    <span>{p.category}</span>
                    <span>·</span>
                    <span>{p.year}</span>
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight md:text-[1.7rem]">
                    {p.title}
                  </h2>
                  <p className="mt-3 text-sm text-primary-foreground/70">{p.authors}</p>
                  <p className="mt-1 text-sm italic text-primary-foreground/60">{p.venue}</p>
                  <p className="mt-5 line-clamp-3 text-sm leading-relaxed text-primary-foreground/80">
                    {p.abstract}
                  </p>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green transition-transform group-hover:translate-x-1">
                    Read paper <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </section>
      )}

      <section className="container-page pb-24">
        <Reveal>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            <BookOpen className="h-3.5 w-3.5" /> All publications · {publications.length}
          </div>
        </Reveal>

        {/* Category filter */}
        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((c) => {
            const active = c === activeCategory;
            return (
              <button
                key={c}
                onClick={() => setActiveCategory(c)}
                className={`relative rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? "border-foreground text-foreground"
                    : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="pub-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-surface-strong"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                  />
                )}
                {c}
              </button>
            );
          })}
        </div>

        {/* List */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-border">
          <AnimatePresence mode="wait">
            <motion.ul
              key={activeCategory}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="divide-y divide-border bg-card"
            >
              {filtered.length === 0 ? (
                <li className="p-12 text-center text-sm text-muted-foreground">
                  No publications in this category yet.
                </li>
              ) : (
                filtered.map((p, i) => (
                  <motion.li
                    key={p.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35, delay: i * 0.04 }}
                  >
                    <a
                      href={p.link_url ?? "#"}
                      target={p.link_url ? "_blank" : undefined}
                      rel="noreferrer"
                      className="group grid gap-4 p-6 transition-colors hover:bg-surface md:grid-cols-12 md:gap-8 md:p-8"
                    >
                      <div className="md:col-span-2">
                        <p className="font-display text-3xl font-semibold tracking-tight text-brand-green">
                          {p.year}
                        </p>
                        <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                          {p.category}
                        </p>
                      </div>
                      <div className="md:col-span-9">
                        <h3 className="font-display text-lg font-semibold tracking-tight md:text-xl">
                          {p.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-muted-foreground">{p.authors}</p>
                        <p className="mt-0.5 text-sm italic text-muted-foreground">{p.venue}</p>
                        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                          {p.abstract}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-3 text-xs">
                          {p.link_url && (
                            <span className="inline-flex items-center gap-1 font-semibold text-brand-green">
                              Read <ArrowUpRight className="h-3 w-3" />
                            </span>
                          )}
                          {p.pdf_url && (
                            <span className="inline-flex items-center gap-1 font-semibold text-foreground">
                              <FileText className="h-3 w-3" /> PDF
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="hidden items-start justify-end md:col-span-1 md:flex">
                        <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-green" />
                      </div>
                    </a>
                  </motion.li>
                ))
              )}
            </motion.ul>
          </AnimatePresence>
        </div>
      </section>

      <section className="border-t border-border bg-brand-ink text-primary-foreground">
        <div className="container-page py-16 md:py-20">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-yellow">
                Collaborate
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-5xl">
                Co-author with us, or cite our work.
              </h2>
              <p className="mt-4 max-w-2xl text-primary-foreground/70">
                We partner with universities, hospitals, and policy institutes across East Africa
                and beyond. Reach out if you would like to collaborate, replicate our results, or
                request a dataset under our research license.
              </p>
            </div>
            <div className="md:col-span-4 md:text-right">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-brand-green px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                Start a research conversation <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
