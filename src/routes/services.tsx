import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Check,
  ArrowRight,
  Languages,
  Mic,
  ScanLine,
  Stethoscope,
  Bot,
  Globe2,
  Layers,
  Waves,
  Activity,
  Database,
  Shield,
} from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services & Plans — Swahili Developers" },
      {
        name: "description",
        content:
          "AI domains, Big Data specializations and engagement plans — from Swahili NLP and voice AI to lakehouses, streaming and sovereign data platforms.",
      },
      { property: "og:title", content: "Services & Plans — Swahili Developers" },
      {
        property: "og:description",
        content:
          "AI across NLP, voice, vision, health and agents. Big Data across lakehouse, streaming, analytics, ML platforms and governance.",
      },
    ],
  }),
  component: ServicesPage,
});

type Capability = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  bullets: string[];
};

const aiDomains: Capability[] = [
  {
    slug: "ai-nlp",
    name: "Swahili NLP & LLMs",
    tagline: "Models that actually understand Swahili.",
    description:
      "Tokenizers, embeddings and fine-tuned LLMs purpose-built for Swahili and East African code-switching — not bolted on to English-first systems.",
    icon: Languages,
    bullets: [
      "Custom Swahili tokenizers & embeddings",
      "Fine-tuned 7B–70B open-weight LLMs",
      "Swahili-first RAG over enterprise corpora",
      "Eval suites built on real Swahili tasks",
    ],
  },
  {
    slug: "ai-voice",
    name: "Voice & Speech AI",
    tagline: "ASR, TTS and voice agents tuned for the region.",
    description:
      "Speech recognition and synthesis trained on real Tanzanian and Kenyan voices, dialects and call-quality audio — production-ready for IVR, clinics and field ops.",
    icon: Mic,
    bullets: [
      "Swahili & Kiswahili-Sheng ASR",
      "Natural-sounding Swahili TTS voices",
      "Voice agents over telephony & WhatsApp",
      "Diarization for multi-speaker recordings",
    ],
  },
  {
    slug: "ai-vision",
    name: "Vision & OCR",
    tagline: "Eyes for documents, IDs and the field.",
    description:
      "Computer vision and OCR for African ID cards, handwritten forms, plates, agriculture imagery and scanned legacy archives — robust to low-light and low-bandwidth.",
    icon: ScanLine,
    bullets: [
      "ID, passport & driver licence OCR",
      "Handwritten Swahili form extraction",
      "Plate recognition & toll automation",
      "Agri & remote-sensing image models",
    ],
  },
  {
    slug: "ai-health",
    name: "Health AI",
    tagline: "Clinical voice notes & decision support.",
    description:
      "Voice-to-EMR transcription, triage assistants and clinical decision-support models built with Tanzanian hospitals — privacy-preserving and on-soil.",
    icon: Stethoscope,
    bullets: [
      "Swahili clinical ASR & summarization",
      "Triage & symptom-routing copilots",
      "On-prem deployments inside hospitals",
      "Audit logs aligned with health regs",
    ],
  },
  {
    slug: "ai-agents",
    name: "AI Agents & Automation",
    tagline: "Multi-step copilots embedded in operations.",
    description:
      "Tool-using agents that execute real back-office work — quotes, claims, KYC, scheduling and reporting — wired into your existing systems with guardrails.",
    icon: Bot,
    bullets: [
      "Tool/function-calling agent stacks",
      "Human-in-the-loop approval flows",
      "Cost, latency & safety guardrails",
      "Observability, tracing & evals",
    ],
  },
  {
    slug: "ai-localization",
    name: "Localization for Global AI",
    tagline: "Make foreign models work in Africa.",
    description:
      "We adapt frontier models, products and datasets for Swahili-speaking markets — translation memory, cultural review, voice persona and compliance.",
    icon: Globe2,
    bullets: [
      "Swahili translation & cultural review",
      "Local-voice persona for global brands",
      "African data licensing & sourcing",
      "Regulatory & compliance localization",
    ],
  },
];

const bigDataSpecs: Capability[] = [
  {
    slug: "bd-lakehouse",
    name: "Lakehouse Architecture",
    tagline: "One source of truth for analytics and AI.",
    description:
      "Open-format lakehouses on Delta or Iceberg — bronze/silver/gold layers, ACID transactions and a single substrate that powers BI and AI from the same tables.",
    icon: Layers,
    bullets: [
      "Delta Lake or Apache Iceberg",
      "Medallion (bronze/silver/gold) modelling",
      "Object storage on S3 / GCS / on-prem",
      "Time travel, schema evolution, ACID",
    ],
  },
  {
    slug: "bd-streaming",
    name: "Real-time Streaming",
    tagline: "From batch to streaming-native.",
    description:
      "Kafka or Redpanda backbones with CDC from operational databases — sub-second pipelines that feed dashboards, fraud models and customer-facing experiences.",
    icon: Waves,
    bullets: [
      "Kafka / Redpanda event backbone",
      "Debezium CDC from Postgres / MySQL / Mongo",
      "Flink or Spark Structured Streaming",
      "Exactly-once delivery & replay",
    ],
  },
  {
    slug: "bd-analytics",
    name: "Analytics & BI Modernization",
    tagline: "Trustworthy numbers for the whole company.",
    description:
      "dbt-driven semantic layers, warehouse migrations (Snowflake / BigQuery / ClickHouse) and BI rebuilds that finally give every team the same definition of revenue.",
    icon: Activity,
    bullets: [
      "dbt models, tests & docs",
      "Semantic layer & metric catalogues",
      "Snowflake / BigQuery / ClickHouse",
      "Self-serve BI in Metabase / Looker",
    ],
  },
  {
    slug: "bd-ml-platforms",
    name: "ML Data Platforms",
    tagline: "Feature stores & vector indexes for AI.",
    description:
      "The data plumbing AI actually needs — feature stores, training-serving parity, vector indexes and embedding pipelines wired into your lakehouse.",
    icon: Database,
    bullets: [
      "Online & offline feature stores",
      "pgvector / Qdrant / Milvus indexes",
      "Embedding & retrieval pipelines",
      "Training-set lineage & versioning",
    ],
  },
  {
    slug: "bd-governance",
    name: "Governance & Sovereignty",
    tagline: "Catalogs, lineage & on-soil residency.",
    description:
      "Data catalogs, lineage, access control and sovereign deployments that meet EAC and national data-protection requirements without slowing teams down.",
    icon: Shield,
    bullets: [
      "Catalogs (DataHub / Unity / OpenMetadata)",
      "Column-level lineage & access policy",
      "On-soil & on-prem deployments",
      "PDPA / GDPR-aligned audit trails",
    ],
  },
];

const plans = [
  {
    name: "Basic",
    price: "1,000,000",
    period: "TZS",
    audience: "Startups & non-profits piloting an AI idea",
    features: [
      "Discovery workshop & solution brief",
      "1 prototype (chatbot, ASR demo, OCR pipeline)",
      "Open dataset access",
      "Up to 4 weeks of engagement",
      "Email support",
    ],
  },
  {
    name: "Standard",
    price: "3,000,000",
    period: "TZS",
    featured: true,
    audience: "Growing teams shipping a Swahili-first product",
    features: [
      "Everything in Basic",
      "Custom model fine-tuning (ASR, NLP or vision)",
      "Production-ready API integration",
      "Up to 10 weeks of engagement",
      "Priority Slack support",
      "Knowledge transfer sessions",
    ],
  },
  {
    name: "Advanced",
    price: "4,000,000",
    period: "TZS",
    audience: "Enterprises, ministries & health institutions",
    features: [
      "Everything in Standard",
      "Dedicated research engineer",
      "On-prem / sovereign deployment options",
      "Custom dataset collection & annotation",
      "12+ weeks engagement & SLA",
      "Quarterly strategy reviews",
    ],
  },
  {
    name: "Big Data",
    price: "6,500,000",
    period: "TZS",
    audience: "Telcos, fintechs & ministries modernizing the warehouse",
    features: [
      "Lakehouse architecture (Delta / Iceberg)",
      "Streaming spine (Kafka / Redpanda + CDC)",
      "dbt models, semantic layer & catalog",
      "AI-ready feature store & vector indexes",
      "12-week engagement with on-call handover",
      "SLA-backed data quality monitoring",
    ],
  },
  {
    name: "System Development",
    price: "8,000,000",
    period: "TZS",
    audience: "Organizations building a platform meant to last 5+ years",
    features: [
      "Typed APIs, modular monolith or microservices",
      "Infrastructure as code (Terraform / Pulumi)",
      "CI/CD, observability, runbooks & SLOs",
      "Security hardening & incident response setup",
      "16-week engagement with 90-day handover",
      "Dedicated staff systems engineer",
    ],
  },
];

function CapabilityGrid({
  items,
  accent,
}: {
  items: Capability[];
  accent: "green" | "yellow";
}) {
  const accentText = accent === "green" ? "text-brand-green" : "text-brand-yellow";
  const accentBg = accent === "green" ? "bg-brand-green/10" : "bg-brand-yellow/15";
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {items.map((c, i) => (
        <motion.article
          key={c.name}
          id={c.slug}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="group relative flex h-full scroll-mt-24 flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-elegant"
        >
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-xl ${accentBg}`}
          >
            <c.icon className={`h-5 w-5 ${accentText}`} />
          </div>
          <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">
            {c.name}
          </h3>
          <p className={`mt-1 text-xs font-semibold uppercase tracking-[0.16em] ${accentText}`}>
            {c.tagline}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {c.description}
          </p>
          <ul className="mt-5 space-y-2 border-t border-border pt-4 text-sm">
            {c.bullets.map((b) => (
              <li key={b} className="flex items-start gap-2">
                <Check className={`mt-0.5 h-4 w-4 shrink-0 ${accentText}`} />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </motion.article>
      ))}
    </div>
  );
}

function ServicesPage() {
  return (
    <>
      <section className="container-page pt-16 pb-10 md:pt-24 md:pb-12">
        <p className="eyebrow">Services</p>
        <h1 className="display-hero mt-4 max-w-4xl text-pretty">
          Engagements that move from idea to <span className="text-brand-green">production</span>.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          We work across two distinct disciplines — <strong>Artificial Intelligence</strong> and{" "}
          <strong>Big Data</strong> — each with its own specializations. Pick a domain, then a
          plan that matches your stage. Pricing is transparent and listed in Tanzanian Shillings.
        </p>
      </section>

      {/* AI Domains */}
      <section id="ai" className="container-page pb-16 md:pb-20">
        <div className="flex flex-col gap-2 border-t border-border pt-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-green">
            01 — Artificial Intelligence
          </p>
          <h2 className="display-section mt-2 max-w-3xl">
            AI across the domains that matter in Africa.
          </h2>
          <p className="mt-3 max-w-2xl text-base text-muted-foreground">
            Six focused AI practices. Each one staffed by engineers who have shipped the same
            class of system inside East African organizations — not generic prompt-tinkerers.
          </p>
        </div>
        <div className="mt-10">
          <CapabilityGrid items={aiDomains} accent="green" />
        </div>
      </section>

      {/* Big Data Specializations */}
      <section id="big-data" className="container-page pb-16 md:pb-20">
        <div className="flex flex-col gap-2 border-t border-border pt-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-yellow">
            02 — Big Data
          </p>
          <h2 className="display-section mt-2 max-w-3xl">
            Big Data, specified — not a single buzzword.
          </h2>
          <p className="mt-3 max-w-2xl text-base text-muted-foreground">
            "Big data" usually hides five very different jobs. We separate them clearly so you
            buy the capability you actually need — from a streaming spine to a sovereign
            governance layer.
          </p>
        </div>
        <div className="mt-10">
          <CapabilityGrid items={bigDataSpecs} accent="yellow" />
        </div>
      </section>

      {/* Plans */}
      <section className="container-page pb-16 md:pb-24">
        <div className="flex flex-col gap-2 border-t border-border pt-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            03 — Engagement plans
          </p>
          <h2 className="display-section mt-2 max-w-3xl">Pick a plan that matches your stage.</h2>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative flex flex-col rounded-2xl border p-7 ${
                p.featured
                  ? "border-foreground bg-primary text-primary-foreground shadow-elegant"
                  : "border-border bg-card shadow-card"
              }`}
            >
              {p.featured && (
                <span className="absolute -top-3 left-7 rounded-full bg-brand-yellow px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-ink">
                  Most popular
                </span>
              )}
              <h3 className="font-display text-2xl font-semibold">{p.name}</h3>
              <p className={`mt-1 text-sm ${p.featured ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                {p.audience}
              </p>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="font-display text-4xl font-semibold tracking-tight">
                  {p.price}
                </span>
                <span className={p.featured ? "text-primary-foreground/70" : "text-muted-foreground"}>
                  {p.period}
                </span>
              </div>
              <ul className="mt-8 space-y-3 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${p.featured ? "text-brand-yellow" : "text-brand-green"}`}
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium ${
                  p.featured
                    ? "bg-primary-foreground text-primary"
                    : "bg-primary text-primary-foreground"
                }`}
              >
                Get started <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-muted-foreground">
          Need something different? We also offer custom retainers and grant collaborations.{" "}
          <Link to="/contact" className="link-underline font-medium text-foreground">
            Talk to us
          </Link>
          .
        </p>
      </section>
    </>
  );
}
