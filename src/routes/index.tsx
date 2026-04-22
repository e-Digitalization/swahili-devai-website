import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Brain, Database, Mic, Stethoscope, ScanLine, Globe2 } from "lucide-react";

import heroImg from "@/assets/hero-developer.jpg";
import asrImg from "@/assets/project-asr.jpg";
import medaiImg from "@/assets/project-medai.jpg";
import ocrImg from "@/assets/project-ocr.jpg";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Swahili Developers — Building Africa's AI Future in Swahili" },
      {
        name: "description",
        content:
          "An African AI and software innovation community building open datasets, language models, and digital products in Swahili.",
      },
      { property: "og:title", content: "Swahili Developers — AI in Swahili" },
      {
        property: "og:description",
        content:
          "Open datasets, models and products engineered for African languages — starting with Swahili.",
      },
      { property: "og:image", content: heroImg },
      { name: "twitter:image", content: heroImg },
    ],
  }),
  component: HomePage,
});

const focusAreas = [
  { icon: Mic, title: "Swahili ASR", text: "Speech recognition tuned to East African accents and code-switching." },
  { icon: Stethoscope, title: "Health AI", text: "Clinical voice and triage models for low-resource settings." },
  { icon: ScanLine, title: "Vision & OCR", text: "Document, ID and license-plate recognition trained locally." },
  { icon: Brain, title: "Language Models", text: "Foundational LLMs grounded in Swahili and African contexts." },
  { icon: Database, title: "Open Datasets", text: "Crowd-sourced, ethically licensed datasets for the ecosystem." },
  { icon: Globe2, title: "Localization", text: "Translation, voice and search for products entering Africa." },
];

const projects = [
  {
    tag: "Speech",
    title: "Swahili ASR",
    desc: "An open speech recognition model trained on 1,200+ hours of Swahili audio.",
    img: asrImg,
    to: "/projects" as const,
  },
  {
    tag: "Health",
    title: "MedASR",
    desc: "Voice transcription for clinicians in Tanzanian hospitals — Swahili-first.",
    img: medaiImg,
    to: "/projects" as const,
  },
  {
    tag: "Vision",
    title: "TZ Plates OCR",
    desc: "Real-time license plate recognition tuned for Tanzanian formats and lighting.",
    img: ocrImg,
    to: "/projects" as const,
  },
];

const stats = [
  { k: "1,200+", v: "Hours of Swahili audio" },
  { k: "40+", v: "Open-source contributors" },
  { k: "12", v: "Production deployments" },
  { k: "5", v: "Partner institutions" },
];

const partners = [
  "UDSM", "NM-AIST", "Tanzania AI Lab", "Sahara Ventures", "EleutherAI", "Mozilla Common Voice",
  "Masakhane", "AI4D Africa",
];

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        {/* Animated background layers */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 hero-grid-bg opacity-60 [animation:grid-pan_30s_linear_infinite]" />
          <div className="absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full bg-brand-green/25 blur-3xl [animation:blob_18s_ease-in-out_infinite]" />
          <div className="absolute top-40 -right-32 h-[480px] w-[480px] rounded-full bg-brand-yellow/30 blur-3xl [animation:blob_22s_ease-in-out_infinite_reverse]" />
          <div className="absolute bottom-0 left-1/3 h-[360px] w-[360px] rounded-full bg-brand-blue/20 blur-3xl [animation:blob_26s_ease-in-out_infinite]" />
        </div>

        <div className="container-page grid gap-10 pt-14 pb-16 md:grid-cols-12 md:gap-12 md:pt-24 md:pb-28">
          <div className="md:col-span-7">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/60 px-3 py-1.5 backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75 [animation:pulse-ring_2.6s_cubic-bezier(0.22,1,0.36,1)_infinite]" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-green" />
                </span>
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-foreground/80">
                  An African AI ecosystem
                </p>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="display-hero mt-5 text-pretty">
                Building Africa's{" "}
                <span className="relative inline-block">
                  <span className="text-gradient-brand">AI</span>
                </span>{" "}
                future in{" "}
                <span className="relative inline-block">
                  <span className="text-brand-green">Swahili</span>
                  <span className="absolute -right-2 top-1 h-[0.85em] w-1.5 bg-brand-green animate-pulse" aria-hidden />
                </span>
                .
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                We design open datasets, train language and voice models, and ship digital products
                that work in the languages 200+ million Africans actually speak.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to="/community"
                  className="shine-on-hover group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-elegant transition-all duration-300 hover:-translate-y-0.5"
                >
                  Join the community
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/projects"
                  className="group inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-6 py-3 text-sm font-medium backdrop-blur transition-all duration-300 hover:border-foreground hover:bg-background"
                >
                  Explore projects
                  <ArrowRight className="h-4 w-4 -translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                </Link>
              </div>
            </Reveal>

            {/* Mini stat strip */}
            <Reveal delay={320}>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Mic className="h-4 w-4 text-brand-green" />
                  <span><strong className="text-foreground">1,200+</strong> hrs Swahili audio</span>
                </div>
                <div className="hidden h-4 w-px bg-border sm:block" />
                <div className="flex items-center gap-2">
                  <Brain className="h-4 w-4 text-brand-green" />
                  <span><strong className="text-foreground">12</strong> models in production</span>
                </div>
                <div className="hidden h-4 w-px bg-border sm:block" />
                <div className="flex items-center gap-2">
                  <Globe2 className="h-4 w-4 text-brand-green" />
                  <span><strong className="text-foreground">5</strong> partner institutions</span>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-5">
            <Reveal delay={120}>
              <div className="group relative">
                {/* Floating decorative chips */}
                <div className="pointer-events-none absolute -left-6 top-10 z-20 hidden rotate-[-6deg] rounded-2xl border border-border bg-background/95 px-4 py-3 shadow-card backdrop-blur md:block [animation:float_7s_ease-in-out_infinite]">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-brand-green">
                    Live
                  </p>
                  <p className="mt-0.5 text-xs font-medium">Swahili ASR · 6.2% WER</p>
                </div>
                <div className="pointer-events-none absolute -right-4 top-1/3 z-20 hidden rotate-[5deg] rounded-2xl border border-border bg-background/95 px-4 py-3 shadow-card backdrop-blur md:block [animation:float_9s_ease-in-out_infinite_reverse]">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-brand-green">
                    Open data
                  </p>
                  <p className="mt-0.5 text-xs font-medium">+340 hrs added this month</p>
                </div>

                {/* Main image card */}
                <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-elegant transition-transform duration-700 group-hover:-translate-y-1">
                  <img
                    src={heroImg}
                    alt="African software engineers collaborating on AI code"
                    width={1600}
                    height={1200}
                    className="aspect-[4/5] w-full object-cover transition-transform duration-[1400ms] group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/60 via-transparent to-transparent" />
                  <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-border/40 bg-background/85 p-4 backdrop-blur-md">
                    <div className="flex items-center gap-2">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75 [animation:pulse-ring_2.6s_cubic-bezier(0.22,1,0.36,1)_infinite]" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-green" />
                      </span>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-green">
                        Now shipping
                      </p>
                    </div>
                    <p className="mt-1.5 text-sm font-medium">
                      Swahili ASR v2 — 23% lower WER than commercial baselines.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Marquee partner strip */}
        <div className="border-y border-border bg-surface">
          <div className="container-page py-6">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Partners & ecosystem
            </p>
            <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
              <div className="flex w-max items-center gap-12 [animation:marquee_40s_linear_infinite]">
                {[...partners, ...partners].map((p, i) => (
                  <span
                    key={`${p}-${i}`}
                    className="font-display text-lg font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT BLOCK */}
      <section className="container-page py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow">Who we are</p>
            <h2 className="display-section mt-3 text-pretty">
              An open community for African AI.
            </h2>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <p className="text-lg leading-relaxed text-pretty">
              Swahili Developers is a research and engineering community building the data, models,
              and tooling Africa needs to participate in the AI economy on its own terms.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              We work in the open, partner with universities and ministries, and deliver products
              that move from notebook to production — in clinics, courts, classrooms, and farms.
            </p>
            <Link
              to="/about"
              className="link-underline mt-6 inline-flex text-sm font-medium text-foreground"
            >
              Read our story <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FOCUS AREAS */}
      <section className="bg-surface">
        <div className="container-page py-20 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Focus areas</p>
              <h2 className="display-section mt-3">What we work on.</h2>
            </div>
            <Link to="/services" className="link-underline text-sm font-medium">
              See services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-border md:grid-cols-3">
            {focusAreas.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="group relative bg-background p-7 transition-colors hover:bg-card"
              >
                <Icon className="h-7 w-7 text-brand-green" strokeWidth={1.5} />
                <h3 className="mt-6 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="container-page py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Featured projects</p>
            <h2 className="display-section mt-3">From research to production.</h2>
          </div>
          <Link to="/projects" className="link-underline text-sm font-medium">
            All projects <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {projects.map((p) => (
            <Link
              key={p.title}
              to={p.to}
              className="group block overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-card"
            >
              <div className="overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-green">
                  {p.tag}
                </p>
                <h3 className="mt-2 text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium">
                  Read case study <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="bg-primary text-primary-foreground">
        <div className="container-page py-20 md:py-24">
          <div className="grid gap-10 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.v}>
                <p className="font-display text-5xl font-semibold tracking-tight md:text-6xl">
                  {s.k}
                </p>
                <p className="mt-2 text-sm text-primary-foreground/70">{s.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-page py-20 md:py-28">
        <div className="grid items-center gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="eyebrow">Let's build together</p>
            <h2 className="display-section mt-3 text-pretty">
              Have a Swahili-AI problem worth solving?
            </h2>
          </div>
          <div className="md:col-span-5 md:text-right">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground"
            >
              Start a conversation <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
