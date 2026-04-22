import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  Database,
  Stethoscope,
  ScanLine,
  Mic,
  Brain,
  Globe2,
  Users,
  GraduationCap,
  Briefcase,
  ArrowRight,
  Languages,
  Bot,
  Waves,
  Layers,
  Activity,
  Shield,
} from "lucide-react";
import sdtLogo from "@/assets/sdt-logo.png";

type SubItem = {
  to: string;
  hash?: string;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
};

type NavItem =
  | { kind: "link"; to: string; label: string }
  | {
      kind: "mega";
      label: string;
      sections: { heading: string; items: SubItem[] }[];
      cta: { title: string; subtitle: string; to: string; label: string };
      footerLink?: { label: string; to: string };
    };

const nav: NavItem[] = [
  { kind: "link", to: "/", label: "Home" },
  {
    kind: "mega",
    label: "AI Domains",
    sections: [
      {
        heading: "Artificial Intelligence",
        items: [
          {
            to: "/services",
            hash: "ai-nlp",
            label: "Swahili NLP & LLMs",
            description: "Tokenizers, fine-tuned LLMs and RAG for Swahili.",
            icon: Languages,
          },
          {
            to: "/services",
            hash: "ai-voice",
            label: "Voice & Speech AI",
            description: "ASR, TTS and voice agents tuned for East Africa.",
            icon: Mic,
          },
          {
            to: "/services",
            hash: "ai-vision",
            label: "Vision & OCR",
            description: "Documents, IDs, plates and field imagery.",
            icon: ScanLine,
          },
          {
            to: "/services",
            hash: "ai-health",
            label: "Health AI",
            description: "Clinical voice notes and decision support.",
            icon: Stethoscope,
          },
          {
            to: "/services",
            hash: "ai-agents",
            label: "AI Agents & Automation",
            description: "Multi-step copilots embedded in operations.",
            icon: Bot,
          },
          {
            to: "/services",
            hash: "ai-localization",
            label: "Localization for Global AI",
            description: "Adapt foreign models for African languages & data.",
            icon: Globe2,
          },
        ],
      },
    ],
    cta: {
      title: "Talk to an AI architect",
      subtitle: "30 minutes. Real engineers. Free.",
      to: "/contact",
      label: "Schedule now",
    },
    footerLink: { label: "Explore all solutions", to: "/services" },
  },
  {
    kind: "mega",
    label: "Big Data",
    sections: [
      {
        heading: "Data Platforms & Analytics",
        items: [
          {
            to: "/services",
            hash: "bd-lakehouse",
            label: "Lakehouse Architecture",
            description: "Delta / Iceberg lakehouses on object storage.",
            icon: Layers,
          },
          {
            to: "/services",
            hash: "bd-streaming",
            label: "Real-time Streaming",
            description: "Kafka / Redpanda + CDC from operational DBs.",
            icon: Waves,
          },
          {
            to: "/services",
            hash: "bd-analytics",
            label: "Analytics & BI Modernization",
            description: "dbt, semantic layer, warehouse migrations.",
            icon: Activity,
          },
          {
            to: "/services",
            hash: "bd-ml-platforms",
            label: "ML Data Platforms",
            description: "Feature stores & vector indexes for AI workloads.",
            icon: Database,
          },
          {
            to: "/services",
            hash: "bd-governance",
            label: "Governance & Sovereignty",
            description: "Catalogs, lineage and on-soil data residency.",
            icon: Shield,
          },
        ],
      },
    ],
    cta: {
      title: "Modernize your data platform",
      subtitle: "Lakehouse, streaming & AI-ready in one engagement.",
      to: "/contact",
      label: "Plan a roadmap",
    },
    footerLink: { label: "See Big Data plan", to: "/services" },
  },
  {
    kind: "mega",
    label: "Hire AI engineers",
    sections: [
      {
        heading: "Talent",
        items: [
          {
            to: "/roles",
            hash: "builder",
            label: "The Builder",
            description: "AI-native full-stack engineers.",
            icon: Briefcase,
          },
          {
            to: "/roles",
            hash: "researcher",
            label: "The Researcher",
            description: "ML, evaluation & applied research.",
            icon: Brain,
          },
          {
            to: "/roles",
            hash: "data",
            label: "The Data Engineer",
            description: "Pipelines, RAG, retrieval & governance.",
            icon: Database,
          },
          {
            to: "/roles",
            hash: "mle",
            label: "The MLE",
            description: "Training, fine-tuning & deployment.",
            icon: Mic,
          },
          {
            to: "/roles",
            hash: "bigdata",
            label: "The Big Data Engineer",
            description: "Lakehouse, streaming & warehouse modernization.",
            icon: Database,
          },
          {
            to: "/roles",
            hash: "systems",
            label: "The Systems Engineer",
            description: "Platforms, APIs & reliability that last 5+ years.",
            icon: Briefcase,
          },
        ],
      },
    ],
    cta: {
      title: "Hire vetted Swahili-speaking AI talent",
      subtitle: "Embedded teams in days, not months.",
      to: "/contact",
      label: "Book a discovery call",
    },
    footerLink: { label: "See all roles", to: "/roles" },
  },
  {
    kind: "mega",
    label: "Community",
    sections: [
      {
        heading: "Programs",
        items: [
          {
            to: "/community",
            label: "Open contributors",
            description: "Join the open-source community.",
            icon: Users,
          },
          {
            to: "/community",
            label: "Light — research tracks",
            description: "Apply to a research project.",
            icon: GraduationCap,
          },
          {
            to: "/blog",
            label: "Insights",
            description: "Notes from the field.",
            icon: Globe2,
          },
          {
            to: "/publications",
            label: "Publications",
            description: "Peer-reviewed research and reports.",
            icon: GraduationCap,
          },
        ],
      },
    ],
    cta: {
      title: "Join the community",
      subtitle: "Datasets, models, meet-ups across East Africa.",
      to: "/community",
      label: "Get involved",
    },
    footerLink: { label: "Read the blog", to: "/blog" },
  },
  { kind: "link", to: "/projects", label: "Projects" },
  { kind: "link", to: "/about", label: "About" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openMega, setOpenMega] = useState<string | null>(null);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile / mega on route change via Escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setOpenMega(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const scheduleClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenMega(null), 120);
  };
  const cancelClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors ${
        scrolled
          ? "border-b border-border bg-background/85 backdrop-blur"
          : "border-b border-transparent bg-background"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between md:h-20">
        <Link
          to="/"
          className="flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight"
          onClick={() => {
            setOpen(false);
            setOpenMega(null);
          }}
        >
          <img
            src={sdtLogo}
            alt="Swahili Developers"
            width={36}
            height={36}
            className="h-9 w-9 object-contain"
          />
          <span className="hidden sm:inline">
            Swahili<span className="text-muted-foreground">Developers</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex" onMouseLeave={scheduleClose}>
          {nav.map((item) => {
            if (item.kind === "link") {
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  activeProps={{ className: "text-foreground" }}
                  inactiveProps={{ className: "text-muted-foreground hover:text-foreground" }}
                  className="rounded-full px-3 py-2 text-sm font-medium transition-colors"
                  onMouseEnter={() => {
                    cancelClose();
                    setOpenMega(null);
                  }}
                >
                  {item.label}
                </Link>
              );
            }
            const isOpen = openMega === item.label;
            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => {
                  cancelClose();
                  setOpenMega(item.label);
                }}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                    isOpen
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  onClick={() => setOpenMega(isOpen ? null : item.label)}
                >
                  {item.label}
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
              </div>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            to="/contact"
            className="hidden rounded-full border border-border px-4 py-2 text-sm font-medium hover:border-foreground lg:inline-flex"
          >
            Login
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            Book a discovery call
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mega menu panel */}
      <AnimatePresence>
        {openMega &&
          (() => {
            const item = nav.find(
              (n) => n.kind === "mega" && n.label === openMega,
            ) as Extract<NavItem, { kind: "mega" }> | undefined;
            if (!item) return null;
            return (
              <motion.div
                key={openMega}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-0 top-full hidden md:block"
                onMouseEnter={cancelClose}
                onMouseLeave={scheduleClose}
              >
                <div className="container-page pt-3 pb-6">
                  <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-elegant">
                    <div className="grid gap-0 md:grid-cols-12">
                      {/* Left: capability list */}
                      <div className="p-8 md:col-span-7 md:p-10">
                        {item.sections.map((sec) => (
                          <div key={sec.heading}>
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                              {sec.heading}
                            </p>
                            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                              {sec.items.map((sub) => (
                                <li key={sub.label}>
                                  <Link
                                    to={sub.to}
                                    hash={sub.hash}
                                    onClick={() => setOpenMega(null)}
                                    className="group flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-surface"
                                  >
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-background">
                                      <sub.icon className="h-4 w-4 text-brand-green" />
                                    </span>
                                    <span>
                                      <span className="block text-sm font-semibold">
                                        {sub.label}
                                      </span>
                                      <span className="mt-0.5 block text-xs text-muted-foreground">
                                        {sub.description}
                                      </span>
                                    </span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                        {item.footerLink && (
                          <Link
                            to={item.footerLink.to}
                            onClick={() => setOpenMega(null)}
                            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand-green"
                          >
                            {item.footerLink.label}
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        )}
                      </div>

                      {/* Right: CTA card */}
                      <div className="md:col-span-5">
                        <div className="relative h-full overflow-hidden bg-brand-ink p-8 text-primary-foreground md:p-10">
                          <div
                            aria-hidden
                            className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-brand-green/30 blur-3xl"
                          />
                          <div
                            aria-hidden
                            className="pointer-events-none absolute -bottom-12 -left-8 h-44 w-44 rounded-full bg-brand-yellow/20 blur-3xl"
                          />
                          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-yellow">
                            Featured
                          </p>
                          <h3 className="mt-3 font-display text-2xl font-semibold">
                            {item.cta.title}
                          </h3>
                          <p className="mt-2 text-sm text-primary-foreground/70">
                            {item.cta.subtitle}
                          </p>
                          <Link
                            to={item.cta.to}
                            onClick={() => setOpenMega(null)}
                            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-green"
                          >
                            {item.cta.label}
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })()}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border bg-background md:hidden"
          >
            <nav className="container-page flex flex-col py-4">
              {nav.map((item) => {
                if (item.kind === "link") {
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setOpen(false)}
                      activeOptions={{ exact: item.to === "/" }}
                      activeProps={{ className: "text-foreground" }}
                      inactiveProps={{ className: "text-muted-foreground" }}
                      className="border-b border-border py-3 text-base font-medium last:border-b-0"
                    >
                      {item.label}
                    </Link>
                  );
                }
                return (
                  <div key={item.label} className="border-b border-border">
                    <p className="pt-4 pb-1 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                      {item.label}
                    </p>
                    <ul className="flex flex-col pb-3">
                      {item.sections[0].items.map((sub) => (
                        <li key={sub.label}>
                          <Link
                            to={sub.to}
                            hash={sub.hash}
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-3 py-2.5 text-sm"
                          >
                            <sub.icon className="h-4 w-4 text-brand-green" />
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="mt-4 inline-flex items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
              >
                Book a discovery call →
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
