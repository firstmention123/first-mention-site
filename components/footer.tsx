import { shell } from "@/components/shell";
import {
  CONTACT_EMAIL,
  COPYRIGHT_YEAR,
  SITE_NAME,
  X_HANDLE,
  X_URL,
} from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className={`${shell} grid gap-10 py-14 md:grid-cols-12 md:items-start md:py-16`}>
        <div className="md:col-span-5">
          <p className="font-serif text-2xl font-medium tracking-[-0.03em]">
            {SITE_NAME}
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-mist">
            Answer engine optimization for companies that want to be
            recommended.
          </p>
        </div>
        <ul className="flex flex-col gap-3 text-sm md:col-span-4">
          <li>
            <a
              className="underline decoration-mist underline-offset-[0.25em] hover:decoration-paper"
              href={`mailto:${CONTACT_EMAIL}`}
            >
              {CONTACT_EMAIL}
            </a>
          </li>
          <li>
            <a
              className="underline decoration-mist underline-offset-[0.25em] hover:decoration-paper"
              href={X_URL}
              rel="me"
            >
              X ({X_HANDLE})
            </a>
          </li>
        </ul>
        <p className="text-sm text-mist md:col-span-3 md:text-right">
          © {COPYRIGHT_YEAR} {SITE_NAME}
        </p>
      </div>
    </footer>
  );
}
