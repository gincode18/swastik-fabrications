import Link from "next/link";
import { ArrowUpRight, Menu } from "lucide-react";

const navItems = [
  ["Solutions", "#solutions"],
  ["Approach", "#approach"],
  ["Projects", "#projects"],
  ["Process", "#process"],
] as const;

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-shell flex h-20 items-center justify-between gap-6 lg:h-24">
        <Link href="#top" className="brand-lockup" aria-label="Swastik Fabrications home">
          <span className="brand-mark" aria-hidden="true">
            <span>SF</span>
          </span>
          <span className="leading-none">
            <span className="block font-semibold tracking-[-0.03em]">Swastik</span>
            <span className="mt-1 block text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Fabrications
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
          {navItems.map(([label, href]) => (
            <Link key={href} className="nav-link" href={href}>
              {label}
            </Link>
          ))}
        </nav>

        <Link className="button-primary hidden lg:inline-flex" href="#contact">
          Discuss your project
          <ArrowUpRight aria-hidden="true" />
        </Link>

        <details className="mobile-menu lg:hidden">
          <summary aria-label="Open navigation menu">
            <Menu aria-hidden="true" />
          </summary>
          <nav aria-label="Mobile navigation">
            {navItems.map(([label, href]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
            <Link className="button-primary mt-3" href="#contact">
              Discuss your project
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
