import {
  Outlet,
  createRootRoute,
  HeadContent,
  Scripts,
  ScrollRestoration,
} from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { Header } from "../components/site/Header";
import { Footer } from "../components/site/Footer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-3 display-section">Page not found</h1>
        <p className="mt-3 text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Swahili Developers — Building Africa's AI Future in Swahili" },
      {
        name: "description",
        content:
          "Swahili Developers is an African AI and software innovation community building open datasets, language models, and digital products in Swahili and beyond.",
      },
      { name: "author", content: "Swahili Developers" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@SwahiliDevs" },
      { name: "theme-color", content: "#0d1320" },
      { property: "og:title", content: "Swahili Developers — Building Africa's AI Future in Swahili" },
      { name: "twitter:title", content: "Swahili Developers — Building Africa's AI Future in Swahili" },
      { name: "description", content: "Swahili AI Hub is a professional website showcasing African AI and data innovation in Swahili." },
      { property: "og:description", content: "Swahili AI Hub is a professional website showcasing African AI and data innovation in Swahili." },
      { name: "twitter:description", content: "Swahili AI Hub is a professional website showcasing African AI and data innovation in Swahili." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/5a1bd78c-6014-4bf6-b3e2-7e06efd1ac4d/id-preview-2f1033a1--f2df2ae7-c7ce-450a-b254-2fa3e5fc8221.lovable.app-1776700782458.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/5a1bd78c-6014-4bf6-b3e2-7e06efd1ac4d/id-preview-2f1033a1--f2df2ae7-c7ce-450a-b254-2fa3e5fc8221.lovable.app-1776700782458.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
