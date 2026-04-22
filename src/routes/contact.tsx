import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, Send, Loader2, Check } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Swahili Developers" },
      {
        name: "description",
        content:
          "Reach out to Swahili Developers — partnerships, research collaborations, press and community questions.",
      },
      { property: "og:title", content: "Contact — Swahili Developers" },
      {
        property: "og:description",
        content: "Partner, collaborate or get in touch with the Swahili Developers team.",
      },
    ],
  }),
  component: ContactPage,
});

type Status = "idle" | "submitting" | "success" | "error";

function ContactPage() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", organization: "", message: "" });

  const update =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill in your name, email and message.");
      return;
    }

    setStatus("submitting");
    const { error: insertErr } = await supabase.from("contact_messages").insert({
      name: form.name.trim().slice(0, 120),
      email: form.email.trim().slice(0, 254),
      organization: form.organization.trim().slice(0, 180) || null,
      message: form.message.trim().slice(0, 4000),
    });

    if (insertErr) {
      console.error(insertErr);
      setError("Sorry, something went wrong. Please try again or email us directly.");
      setStatus("error");
      return;
    }

    setStatus("success");
    setForm({ name: "", email: "", organization: "", message: "" });
  }

  return (
    <>
      <section className="container-page pt-16 pb-10 md:pt-24 md:pb-12">
        <p className="eyebrow">Contact</p>
        <h1 className="display-hero mt-4 max-w-4xl text-pretty">
          Let's build something <span className="text-brand-green">together</span>.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Tell us about your project, your research, or how you'd like to contribute. We read every
          message.
        </p>
      </section>

      <section className="container-page pb-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="space-y-6 rounded-2xl border border-border bg-surface p-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-green">
                  Email
                </p>
                <a
                  href="mailto:hello@swahilidevelopers.org"
                  className="mt-2 flex items-center gap-2 text-base font-medium hover:text-brand-green"
                >
                  <Mail className="h-4 w-4" /> hello@swahilidevelopers.org
                </a>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-green">
                  Location
                </p>
                <p className="mt-2 flex items-center gap-2 text-base font-medium">
                  <MapPin className="h-4 w-4" /> Dar es Salaam, Tanzania
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-green">
                  Response time
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  We respond to most enquiries within 2 business days.
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-8">
            <form onSubmit={onSubmit} className="space-y-5 rounded-2xl border border-border bg-card p-7 shadow-card">
              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Your name" required>
                  <input
                    type="text"
                    value={form.name}
                    onChange={update("name")}
                    required
                    maxLength={120}
                    autoComplete="name"
                    className="ring-focus w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm"
                  />
                </Field>
                <Field label="Email" required>
                  <input
                    type="email"
                    value={form.email}
                    onChange={update("email")}
                    required
                    maxLength={254}
                    autoComplete="email"
                    className="ring-focus w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm"
                  />
                </Field>
              </div>
              <Field label="Organization (optional)">
                <input
                  type="text"
                  value={form.organization}
                  onChange={update("organization")}
                  maxLength={180}
                  autoComplete="organization"
                  className="ring-focus w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm"
                />
              </Field>
              <Field label="How can we help?" required>
                <textarea
                  value={form.message}
                  onChange={update("message")}
                  required
                  rows={6}
                  maxLength={4000}
                  className="ring-focus w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm"
                />
              </Field>

              {error && (
                <p className="text-sm text-destructive" role="alert">
                  {error}
                </p>
              )}
              {status === "success" && (
                <p className="flex items-center gap-2 text-sm text-brand-green" role="status">
                  <Check className="h-4 w-4" /> Thanks — your message is on its way. We'll be in touch.
                </p>
              )}

              <div className="flex items-center justify-between gap-4 pt-2">
                <p className="text-xs text-muted-foreground">
                  By submitting, you agree to be contacted about your enquiry.
                </p>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:opacity-60"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                    </>
                  ) : (
                    <>
                      Send message <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
        {label}
        {required && <span className="ml-1 text-destructive">*</span>}
      </span>
      {children}
    </label>
  );
}
