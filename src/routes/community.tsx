import { createFileRoute, Link } from "@tanstack/react-router";
import { Calendar, Github, MessagesSquare, Mic, ArrowRight } from "lucide-react";
import communityImg from "@/assets/community.jpg";

export const Route = createFileRoute("/community")({
  head: () => ({
    meta: [
      { title: "Community — Swahili Developers" },
      {
        name: "description",
        content:
          "Join the Swahili Developers community: contribute data, attend hackathons, mentor, or build open source with us.",
      },
      { property: "og:title", content: "Community — Swahili Developers" },
      {
        property: "og:description",
        content: "Hackathons, dataset hubs, mentorship and open source for African AI.",
      },
      { property: "og:image", content: communityImg },
      { name: "twitter:image", content: communityImg },
    ],
  }),
  component: CommunityPage,
});

const ways = [
  {
    icon: Mic,
    title: "Contribute data",
    text: "Record Swahili voice clips, transcribe audio, or label images — every contribution improves the next model.",
  },
  {
    icon: Github,
    title: "Build open source",
    text: "Pick up issues on our GitHub: SDKs, evaluation tools, demo apps and dataset pipelines.",
  },
  {
    icon: Calendar,
    title: "Join events",
    text: "Monthly meetups in Dar es Salaam, quarterly hackathons, and an annual Swahili AI summit.",
  },
  {
    icon: MessagesSquare,
    title: "Mentor & learn",
    text: "Pair with experienced ML engineers, or share your expertise with newcomers entering AI.",
  },
];

function CommunityPage() {
  return (
    <>
      <section className="container-page pt-16 pb-10 md:pt-24 md:pb-12">
        <p className="eyebrow">Community</p>
        <h1 className="display-hero mt-4 max-w-4xl text-pretty">
          Africa's AI is built together.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Whether you're a student in Mwanza, a researcher in Nairobi, or an engineer at a global
          lab — there's a way to plug in.
        </p>
      </section>

      <section className="container-page pb-16">
        <div className="overflow-hidden rounded-2xl">
          <img
            src={communityImg}
            alt="Swahili Developers community at a hackathon"
            width={1600}
            height={1000}
            loading="lazy"
            className="aspect-[16/9] w-full object-cover"
          />
        </div>
      </section>

      <section className="container-page py-16 md:py-20">
        <div className="grid gap-px overflow-hidden rounded-2xl bg-border md:grid-cols-2">
          {ways.map(({ icon: Icon, title, text }) => (
            <div key={title} className="bg-background p-8">
              <Icon className="h-7 w-7 text-brand-green" strokeWidth={1.5} />
              <h3 className="mt-5 text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-surface">
        <div className="container-page py-16 md:py-20">
          <div className="grid items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="eyebrow">Swahili AI Dataset Hub</p>
              <h2 className="display-section mt-3 text-pretty">
                A growing library of open Swahili data.
              </h2>
              <p className="mt-4 max-w-xl text-muted-foreground">
                Audio, text, images and structured data — ethically sourced, transparently licensed,
                ready for the next generation of African AI.
              </p>
            </div>
            <div className="md:col-span-5 md:text-right">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground"
              >
                Request access <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
