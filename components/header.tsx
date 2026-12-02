import Link from "next/link";
import { shell } from "@/components/shell";

const sectionLinks = [
  { href: "#why", label: "Why" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#faq", label: "FAQ" },
] as const;

export function Header() {
  return (
    <header className="border-b border-line">
      <div className={`${shell} flex items-center justify-between gap-4 py-5`}>
        <Link
          href="/"
          className="font-serif text-[1.45rem] leading-none font-medium tracking-[-0.03em] text-ink"
        >
          First Mention
        </Link>
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-sm">
            {sectionLinks.map((link) => (
              <li key={link.href}>
                <a className="text-ink-soft hover:text-ink" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                className="text-ink underline decoration-line underline-offset-[0.28em] hover:decoration-accent"
                href="#audit"
              >
                Request a free audit
              </a>
            </li>
          </ul>
        </nav>
        <a
          className="text-sm text-ink underline decoration-line underline-offset-[0.28em] lg:hidden"
          href="#audit"
        >
          Free audit
        </a>
      </div>
      <div className={`${shell} pb-3 lg:hidden`}>
        <nav aria-label="Sections">
          <ul className="flex gap-5 text-sm">
            {sectionLinks.map((link) => (
              <li key={link.href}>
                <a className="text-ink-soft hover:text-ink" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
