import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import communityImg from "@/assets/community.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Swahili Developers" },
      {
        name: "description",
        content:
          "Our mission, story and the people behind Swahili Developers — an African AI community building in Swahili and beyond.",
      },
      { property: "og:title", content: "About — Swahili Developers" },
      {
        property: "og:description",
        content: "An African AI community building datasets, models and products in Swahili.",
      },
      { property: "og:image", content: communityImg },
      { name: "twitter:image", content: communityImg },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="container-page pt-16 pb-12 md:pt-24 md:pb-16">
        <p className="eyebrow">About</p>
        <h1 className="display-hero mt-4 max-w-4xl text-pretty">
          A community building the AI Africa deserves.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          We started Swahili Developers because the world's largest AI systems didn't speak our
          languages, didn't see our faces, and didn't understand our context. So we're building
          the layer that does.
        </p>
      </section>

      <section className="container-page pb-16">
        <div className="overflow-hidden rounded-2xl">
          <img
            src={communityImg}
            alt="Swahili Developers community gathering"
            width={1600}
            height={1000}
            loading="lazy"
            className="aspect-[16/9] w-full object-cover"
          />
        </div>
      </section>

      <section className="container-page py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="eyebrow">Mission</p>
            <h2 className="display-section mt-3">
              Make African languages first-class citizens of the AI era.
            </h2>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
            <p>
              We build open datasets, voice and language models, and the tooling required to put
              them into production — from rural clinics to national platforms.
            </p>
            <p>
              Our work is rooted in Tanzania and reaches across East Africa. We collaborate with
              universities, ministries, hospitals and startups who share our belief that
              technology built in Africa can serve the world.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface">
        <div className="container-page py-16 md:py-24">
          <div className="grid gap-10 md:grid-cols-3">
            {[
              { k: "Open by default", v: "Datasets and models we publish are licensed for the whole ecosystem to build on." },
              { k: "Africa-rooted", v: "Decisions are made by people who live the problems we're solving." },
              { k: "Production-ready", v: "We ship — not just publish. Every project must reach real users." },
            ].map((item) => (
              <div key={item.k} className="rounded-2xl border border-border bg-card p-7 shadow-card">
                <h3 className="text-xl font-semibold">{item.k}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-20">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <h2 className="display-section max-w-xl text-pretty">
            Want to partner, fund, or contribute?
          </h2>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground"
          >
            Get in touch <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
