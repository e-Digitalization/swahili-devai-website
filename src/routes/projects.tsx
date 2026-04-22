import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import asrImg from "@/assets/project-asr.jpg";
import medaiImg from "@/assets/project-medai.jpg";
import ocrImg from "@/assets/project-ocr.jpg";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Swahili Developers" },
      {
        name: "description",
        content:
          "Clinical research, distributed learning, AI models, and AI applications built by Swahili Developers for African contexts.",
      },
      { property: "og:title", content: "Projects — Swahili Developers" },
      {
        property: "og:description",
        content:
          "Explore our four pillars: Clinical Research, Distributed Learning, AI Models, AI Applications.",
      },
      { property: "og:image", content: asrImg },
      { name: "twitter:image", content: asrImg },
    ],
  }),
  component: ProjectsPage,
});

type Pillar = "clinical" | "distributed" | "models" | "applications";

type Project = {
  name: string;
  description: string;
  countries?: string[]; // emoji flags
  link?: { label: string; href: string };
  status?: "Coming Soon";
  monogram: string; // 1–4 char visual mark
  accent: "green" | "blue" | "yellow" | "ink";
};

const pillars: {
  id: Pillar;
  number: string;
  label: string;
  title: string;
  blurb: string;
  projects: Project[];
}[] = [
  {
    id: "clinical",
    number: "01",
    label: "Clinical Research",
    title: "Clinical Research",
    blurb:
      "Embedded, adaptive trials that put rigorous evaluation of AI for health into real African clinical settings.",
    projects: [
      {
        name: "MOOVE",
        description:
          "Massive Open Online Validation & Evaluation — an embedded adaptive platform RCT to evaluate the safety and efficacy of medical LLMs.",
        countries: ["🇹🇿", "🇰🇪", "🇳🇬", "🇪🇹", "🇷🇼"],
        link: { label: "MOOVE website", href: "#" },
        monogram: "M",
        accent: "ink",
      },
      {
        name: "IMCI+",
        description:
          "Integrated Management of Childhood Illness using pulmonary lung ultrasound — an international RCT evaluating safety of ultrasound for pediatric respiratory illness.",
        countries: ["🇸🇳", "🇹🇿", "🇿🇦"],
        link: { label: "IMCI+ website", href: "#" },
        monogram: "I+",
        accent: "blue",
      },
      {
        name: "CAD-LUS4TB",
        description:
          "Computer-Assisted Diagnosis with lung ultrasound for the detection of pulmonary TB — an international RCT.",
        countries: ["🇲🇱", "🇿🇦"],
        link: { label: "CAD-LUS4TB website", href: "#" },
        monogram: "TB",
        accent: "green",
      },
    ],
  },
  {
    id: "distributed",
    number: "02",
    label: "Distributed Learning",
    title: "Distributed Learning",
    blurb:
      "Federated and privacy-preserving learning so African hospitals, universities and labs can train together without moving data.",
    projects: [
      {
        name: "FLowerNet",
        description:
          "A federated learning network connecting Tanzanian and East African research hospitals to co-train medical models on local data, without it ever leaving the institution.",
        countries: ["🇹🇿", "🇰🇪", "🇺🇬"],
        link: { label: "Read the brief", href: "#" },
        monogram: "FN",
        accent: "blue",
      },
      {
        name: "SwahiliCorpus-FL",
        description:
          "A federated Swahili text corpus pipeline that lets community contributors fine-tune language models on-device, then aggregates updates centrally.",
        countries: ["🇹🇿", "🇰🇪"],
        status: "Coming Soon",
        monogram: "SC",
        accent: "yellow",
      },
    ],
  },
  {
    id: "models",
    number: "03",
    label: "AI Models",
    title: "AI Models",
    blurb:
      "Open foundation models — speech, vision and language — tuned for Swahili and the realities of African data.",
    projects: [
      {
        name: "MEDITRON-SW",
        description:
          "A suite of medical LLMs adapted to low-resource and humanitarian contexts, with Swahili clinical language support.",
        link: { label: "Hugging Face", href: "#" },
        monogram: "MD",
        accent: "ink",
      },
      {
        name: "MMORE",
        description:
          "Massive Multimodal Open RAG & Extraction pipeline to personalize LLMs with a diverse corpus of multimodal inputs.",
        link: { label: "GitHub", href: "#" },
        monogram: "Mm",
        accent: "green",
      },
      {
        name: "Swahili ASR",
        description:
          "Open speech recognition model trained on 1,200+ hours of Swahili audio across Tanzania, Kenya and Uganda.",
        link: { label: "Model card", href: "#" },
        monogram: "ASR",
        accent: "blue",
      },
    ],
  },
  {
    id: "applications",
    number: "04",
    label: "AI Applications",
    title: "AI Applications",
    blurb:
      "Production-ready tools used by clinicians, students, businesses and government in East Africa today.",
    projects: [
      {
        name: "MOOVE Platform",
        description:
          "Massive Online Open Validation and Evaluation Platform for the assessment and personalization of LLMs.",
        link: { label: "MOOVE website", href: "#" },
        monogram: "M",
        accent: "ink",
      },
      {
        name: "MedASR",
        description:
          "Clinical voice transcription enabling Tanzanian doctors to dictate notes in Swahili and English seamlessly.",
        link: { label: "Case study", href: "#" },
        monogram: "Rx",
        accent: "green",
      },
      {
        name: "TZ Plates OCR",
        description:
          "Real-time license plate recognition tuned for Tanzanian formats, lighting conditions and dust. 97.4% accuracy on a 12,000-plate benchmark.",
        link: { label: "Case study", href: "#" },
        monogram: "OCR",
        accent: "yellow",
      },
      {
        name: "PRISM",
        description:
          "Program for Research in Intelligent Social Art and Media — exploring generative tooling for African creators.",
        status: "Coming Soon",
        monogram: "PR",
        accent: "blue",
      },
    ],
  },
];

const accentClasses: Record<Project["accent"], string> = {
  green: "bg-brand-green text-primary-foreground",
  blue: "bg-brand-blue text-primary-foreground",
  yellow: "bg-brand-yellow text-brand-ink",
  ink: "bg-brand-ink text-primary-foreground",
};

function ProjectsPage() {
  const [active, setActive] = useState<Pillar>("clinical");
  const current = pillars.find((p) => p.id === active)!;

  const featuredImages: Record<Pillar, string> = {
    clinical: medaiImg,
    distributed: asrImg,
    models: asrImg,
    applications: ocrImg,
  };

  return (
    <>
      {/* Hero */}
      <section className="container-page pt-16 pb-10 md:pt-24 md:pb-14">
        <p className="eyebrow">Projects</p>
        <h1 className="display-hero mt-4 max-w-4xl text-pretty">
          Four pillars.
          <br />
          One mission.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          We measure ourselves by deployments, not papers. Our work spans clinical research,
          distributed learning, foundation models and shipped applications — all rooted in Swahili
          and African contexts.
        </p>
      </section>

      {/* Pillar tabs */}
      <section className="container-page">
        <div
          role="tablist"
          aria-label="Project pillars"
          className="grid grid-cols-2 gap-3 md:grid-cols-4"
        >
          {pillars.map((p) => {
            const isActive = p.id === active;
            return (
              <button
                key={p.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(p.id)}
                className={`group relative overflow-hidden rounded-2xl border px-5 py-5 text-left transition-all ${
                  isActive
                    ? "border-transparent bg-primary text-primary-foreground shadow-elegant"
                    : "border-border bg-card hover:border-foreground/30 hover:-translate-y-0.5"
                }`}
              >
                <div
                  className={`text-xs font-semibold tracking-[0.18em] ${
                    isActive ? "text-primary-foreground/70" : "text-muted-foreground"
                  }`}
                >
                  {p.number}
                </div>
                <div className="mt-2 font-display text-lg font-semibold tracking-tight md:text-xl">
                  {p.label}
                </div>
                <div
                  className={`mt-3 inline-flex items-center gap-1 text-xs font-medium transition-opacity ${
                    isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  }`}
                >
                  View projects <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Pillar header strip */}
      <section className="container-page mt-16">
        <Reveal>
          <div className="grid items-end gap-8 border-b border-border pb-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="eyebrow">{current.number} — Pillar</p>
              <h2 className="display-section mt-3">{current.title}</h2>
            </div>
            <p className="text-base leading-relaxed text-muted-foreground md:col-span-5">
              {current.blurb}
            </p>
          </div>
        </Reveal>
      </section>

      {/* Project cards */}
      <section className="container-page mt-12 pb-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {current.projects.map((proj, i) => (
            <Reveal key={`${current.id}-${proj.name}`} delay={i * 60}>
              <article className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-card md:p-7">
                <div className="flex items-start justify-between">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-xl font-display text-lg font-semibold ${accentClasses[proj.accent]}`}
                    aria-hidden
                  >
                    {proj.monogram}
                  </div>
                  {proj.status === "Coming Soon" && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                      <Sparkles className="h-3 w-3" /> Coming soon
                    </span>
                  )}
                </div>

                <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight">
                  {proj.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {proj.description}
                </p>

                {proj.countries && (
                  <div className="mt-5 flex flex-wrap gap-1.5 text-lg" aria-label="Countries">
                    {proj.countries.map((flag, idx) => (
                      <span key={idx}>{flag}</span>
                    ))}
                  </div>
                )}

                <div className="mt-auto pt-6">
                  {proj.link ? (
                    <a
                      href={proj.link.href}
                      className="inline-flex items-center gap-2 text-sm font-medium text-foreground"
                    >
                      <span className="link-underline">{proj.link.label}</span>
                      <span
                        aria-hidden
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border transition-transform group-hover:translate-x-0.5"
                      >
                        →
                      </span>
                    </a>
                  ) : (
                    <span className="text-sm text-muted-foreground">More details soon.</span>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured visual band */}
      <section className="container-page pb-20">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-border bg-surface">
            <div className="grid md:grid-cols-12">
              <div className="md:col-span-7">
                <img
                  src={featuredImages[current.id]}
                  alt={`${current.title} in the field`}
                  width={1600}
                  height={1000}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center gap-4 p-8 md:col-span-5 md:p-12">
                <p className="eyebrow">In the field</p>
                <h3 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
                  {current.title} — at work across East Africa.
                </h3>
                <p className="text-base text-muted-foreground">
                  Every project listed above is either deployed today or in active trials with
                  partner institutions. We publish what we learn so others can build on it.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Open Research Projects callout */}
      <section className="container-page pb-24">
        <Reveal>
          <div className="rounded-3xl bg-brand-ink p-8 text-primary-foreground md:p-14">
            <div className="grid items-center gap-10 md:grid-cols-12">
              <div className="md:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-yellow">
                  Open Research
                </p>
                <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-5xl">
                  Explore our open research projects.
                </h2>
                <p className="mt-5 max-w-xl text-base text-primary-foreground/75 md:text-lg">
                  Joining us for a semester project, master's thesis, PhD, internship, or research
                  collaboration? Browse our active research tracks and apply directly to the one
                  that best matches your interests and background.
                </p>
              </div>
              <div className="md:col-span-5">
                <div className="rounded-2xl bg-primary-foreground/5 p-6 ring-1 ring-primary-foreground/10 md:p-8">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-yellow font-display text-lg font-bold text-brand-ink">
                      L
                    </div>
                    <div>
                      <p className="font-display text-xl font-semibold">Light</p>
                      <p className="text-xs text-primary-foreground/60">
                        Open research collaboration program
                      </p>
                    </div>
                  </div>
                  <p className="mt-5 text-sm text-primary-foreground/75">
                    From Swahili speech datasets to federated medical imaging — apply to a track,
                    work with our researchers, and ship something open.
                  </p>
                  <Link
                    to="/contact"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary-foreground px-5 py-2.5 text-sm font-medium text-brand-ink transition-transform hover:-translate-y-0.5"
                  >
                    Check open tracks
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
