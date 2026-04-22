import { createFileRoute, Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import builderImg from "@/assets/role-builder.jpg";
import researcherImg from "@/assets/role-researcher.jpg";
import dataImg from "@/assets/role-data.jpg";
import mleImg from "@/assets/role-mle.jpg";
import bigDataImg from "@/assets/role-bigdata.jpg";
import systemsImg from "@/assets/role-systems.jpg";

export const Route = createFileRoute("/roles")({
  head: () => ({
    meta: [
      { title: "Roles — Hire AI engineers | Swahili Developers" },
      {
        name: "description",
        content:
          "Vetted, Swahili-speaking AI engineers. Builders, researchers, data engineers, MLEs, big data and systems engineers ready to embed in your team.",
      },
      { property: "og:title", content: "Hire AI engineers — Swahili Developers" },
      {
        property: "og:description",
        content:
          "Vetted AI talent across six core roles: Builder, Researcher, Data Engineer, MLE, Big Data, Systems.",
      },
      { property: "og:image", content: builderImg },
      { name: "twitter:image", content: builderImg },
    ],
  }),
  component: RolesPage,
});

type Role = {
  id: string;
  badge: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  person: { initials: string; name: string; title: string };
  stack: string[];
  responsibilities: string[];
};

const roles: Role[] = [
  {
    id: "builder",
    badge: "AI Application Engineering",
    name: "The Builder",
    tagline: "Ships AI features end-to-end.",
    description:
      "Builds AI-powered product features by implementing LLM, retrieval, and agent-based capabilities that turn business requirements into working AI functionality.",
    image: builderImg,
    person: { initials: "AM", name: "Amina M.", title: "AI-Native Full-Stack Engineer" },
    stack: ["Python", "React/Next.js", "FastAPI", "OpenAI / Anthropic APIs"],
    responsibilities: [
      "Builds LLM, RAG, and agentic features",
      "Embeds AI directly into product experiences",
      "Turns business requirements into working AI functionality",
      "Optimizes prompts, workflows & model behavior",
    ],
  },
  {
    id: "researcher",
    badge: "Applied AI Research",
    name: "The Researcher",
    tagline: "Turns problems into models.",
    description:
      "Applied research scientists who design experiments, evaluate models on African data, and ship findings into production via the engineering team.",
    image: researcherImg,
    person: { initials: "JM", name: "Joseph M.", title: "Applied AI Researcher" },
    stack: ["PyTorch", "JAX", "Hugging Face", "W&B / MLFlow"],
    responsibilities: [
      "Designs and runs rigorous evaluations",
      "Fine-tunes & adapts foundation models for Swahili",
      "Publishes datasets, benchmarks and reports",
      "Bridges research and product engineering",
    ],
  },
  {
    id: "data",
    badge: "Data & Knowledge Engineering",
    name: "The Data Engineer",
    tagline: "Makes data AI-ready.",
    description:
      "Designs the pipelines, retrieval systems and governance that turn messy enterprise and field data into a reliable substrate for AI.",
    image: dataImg,
    person: { initials: "WK", name: "Wanjiku K.", title: "Senior Data Engineer" },
    stack: ["Python", "Airflow", "Postgres / pgvector", "dbt"],
    responsibilities: [
      "Builds ingestion, ETL and embeddings pipelines",
      "Stands up RAG and retrieval infrastructure",
      "Owns data quality, lineage and governance",
      "Partners with researchers on training datasets",
    ],
  },
  {
    id: "mle",
    badge: "Machine Learning Engineering",
    name: "The MLE",
    tagline: "Trains, ships, scales.",
    description:
      "Production ML engineers who own training, fine-tuning and serving — from a single GPU notebook to a multi-region deployment serving real users.",
    image: mleImg,
    person: { initials: "DO", name: "David O.", title: "Senior ML Engineer" },
    stack: ["PyTorch", "Triton / vLLM", "Kubernetes", "Modal / Runpod"],
    responsibilities: [
      "Trains and fine-tunes vision, speech & text models",
      "Designs efficient inference and serving pipelines",
      "Sets up evals, monitoring and model rollback",
      "Owns latency, cost and reliability targets",
    ],
  },
  {
    id: "bigdata",
    badge: "Big Data & Analytics Engineering",
    name: "The Big Data Engineer",
    tagline: "Lakehouses, streams, scale.",
    description:
      "Designs lakehouse architectures, real-time streaming pipelines and warehouse modernization for telcos, fintechs and ministries handling billions of events.",
    image: bigDataImg,
    person: { initials: "ZN", name: "Zainab N.", title: "Senior Big Data Engineer" },
    stack: ["Spark", "Kafka / Redpanda", "Delta / Iceberg", "dbt + Snowflake"],
    responsibilities: [
      "Architects lakehouse and streaming platforms",
      "Builds CDC pipelines from operational systems",
      "Designs domain-owned data products & contracts",
      "Owns cost, performance and SLA across the warehouse",
    ],
  },
  {
    id: "systems",
    badge: "Systems & Platform Development",
    name: "The Systems Engineer",
    tagline: "Builds platforms that last.",
    description:
      "Senior backend & platform engineers who design APIs, infrastructure, and reliability foundations for products that need to run for years across uneven African connectivity.",
    image: systemsImg,
    person: { initials: "EM", name: "Emmanuel M.", title: "Staff Systems Engineer" },
    stack: ["Go / Rust / Python", "Postgres", "Kubernetes / Terraform", "OpenTelemetry"],
    responsibilities: [
      "Designs typed APIs and modular monoliths",
      "Stands up CI/CD, IaC and observability",
      "Owns reliability, security and incident response",
      "Mentors local teams to take ownership long-term",
    ],
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

function RolesPage() {
  const [activeId, setActiveId] = useState<string>(roles[0].id);
  const active = roles.find((r) => r.id === activeId)!;
  const location = useLocation();

  useEffect(() => {
    const hash = location.hash?.replace(/^#/, "");
    if (hash && roles.some((r) => r.id === hash)) {
      setActiveId(hash);
    }
  }, [location.hash]);

  return (
    <>
      {/* Hero */}
      <section className="container-page pt-16 pb-10 md:pt-24 md:pb-14">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="eyebrow"
        >
          Hire AI engineers
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="display-hero mt-4 max-w-4xl text-pretty"
        >
          Embed Swahili-speaking AI talent into your team.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="mt-6 max-w-2xl text-lg text-muted-foreground"
        >
          Six core roles. Senior engineers who have shipped LLM, voice, vision, big data and
          platform systems for African contexts. Available as part of a pod or as embedded
          individual contributors.
        </motion.p>
      </section>

      {/* Role tabs */}
      <section className="container-page">
        <div
          role="tablist"
          aria-label="Roles"
          className="flex flex-wrap gap-2 border-y border-border py-4"
        >
          {roles.map((r) => {
            const isActive = r.id === activeId;
            return (
              <button
                key={r.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(r.id)}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="role-pill"
                    className="absolute inset-0 rounded-full bg-primary"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{r.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active role detail */}
      <section className="container-page py-14 md:py-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, y: -12 }}
            variants={cardVariants}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-10 md:grid-cols-12 md:gap-14"
          >
            {/* Left: copy */}
            <div className="md:col-span-5">
              <h2 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
                {active.name}
              </h2>
              <span className="mt-4 inline-flex rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-accent-foreground">
                {active.badge}
              </span>
              <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
                {active.description}
              </p>
              <Link
                to="/contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                Hire {active.name.toLowerCase()}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Right: profile card */}
            <div className="md:col-span-7">
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                className="rounded-3xl bg-accent p-3 md:p-4"
              >
                <div className="overflow-hidden rounded-2xl bg-card shadow-card">
                  <div className="overflow-hidden">
                    <img
                      src={active.image}
                      alt={`${active.person.name}, ${active.person.title}`}
                      width={1024}
                      height={1280}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                  <div className="p-6 md:p-8">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-ink font-display text-sm font-semibold text-primary-foreground">
                        {active.person.initials}
                      </div>
                      <div>
                        <p className="font-display text-lg font-semibold tracking-tight">
                          {active.person.name}
                        </p>
                        <p className="text-sm text-muted-foreground">{active.person.title}</p>
                      </div>
                    </div>

                    <div className="mt-6 border-t border-border pt-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                        Tech stack
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {active.stack.map((s) => (
                          <span
                            key={s}
                            className="rounded-full bg-surface-strong px-3 py-1 text-xs font-medium"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                        Responsibilities
                      </p>
                      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                        {active.responsibilities.map((r) => (
                          <li
                            key={r}
                            className="flex items-start gap-2 rounded-xl border border-border bg-card p-3 text-sm"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" />
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* All roles strip */}
      <section className="container-page pb-20">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow">All roles</p>
            <h2 className="display-section mt-3">Build a pod. Or hire individually.</h2>
          </div>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {roles.map((r, i) => (
            <motion.button
              key={r.id}
              onClick={() => setActiveId(r.id)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ y: -4 }}
              className={`group overflow-hidden rounded-2xl border bg-card text-left transition-shadow hover:shadow-card ${
                r.id === activeId ? "border-foreground" : "border-border"
              }`}
            >
              <div className="overflow-hidden">
                <img
                  src={r.image}
                  alt=""
                  loading="lazy"
                  width={1024}
                  height={1280}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-green">
                  {r.badge}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold tracking-tight">
                  {r.name}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{r.tagline}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="container-page pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="grid items-center gap-8 rounded-3xl bg-brand-ink p-8 text-primary-foreground md:grid-cols-12 md:p-14"
        >
          <div className="md:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-yellow">
              Ready when you are
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
              Embed senior AI engineers in days, not months.
            </h2>
          </div>
          <div className="md:col-span-4 md:text-right">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-primary-foreground px-6 py-3 text-sm font-semibold text-brand-ink transition-transform hover:-translate-y-0.5"
            >
              Book a discovery call
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </section>
    </>
  );
}
