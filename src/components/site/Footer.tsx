import { Link } from "@tanstack/react-router";
import sdtLogo from "@/assets/sdt-logo.png";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-page py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="flex items-center gap-3 font-display text-xl font-semibold">
              <img
                src={sdtLogo}
                alt="Swahili Developers"
                width={44}
                height={44}
                className="h-11 w-11 object-contain"
              />
              Swahili Developers
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Building Africa's AI future in Swahili — open datasets, language models, and
              digital products engineered by and for our communities.
            </p>
            <div className="mt-6 flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              <span className="inline-block h-1.5 w-6 bg-brand-green" />
              <span className="inline-block h-1.5 w-6 bg-brand-yellow" />
              <span className="inline-block h-1.5 w-6 bg-brand-blue" />
              <span className="inline-block h-1.5 w-6 bg-brand-ink" />
              <span className="ml-2">Dar es Salaam · Tanzania</span>
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Explore
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-brand-green">About</Link></li>
              <li><Link to="/services" className="hover:text-brand-green">Services</Link></li>
              <li><Link to="/projects" className="hover:text-brand-green">Projects</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Engage
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link to="/community" className="hover:text-brand-green">Community</Link></li>
              <li><Link to="/blog" className="hover:text-brand-green">Insights</Link></li>
              <li><Link to="/publications" className="hover:text-brand-green">Publications</Link></li>
              <li><Link to="/contact" className="hover:text-brand-green">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Get in touch
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="mailto:hello@swahilidevelopers.org" className="hover:text-brand-green">hello@swahilidevelopers.org</a></li>
              <li className="text-muted-foreground">Dar es Salaam, Tanzania</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Swahili Developers. Built in Africa, for the world.</p>
          <p>Made with care · Open by default</p>
        </div>
      </div>
    </footer>
  );
}
