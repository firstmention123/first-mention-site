import type { Metadata } from "next";
import Link from "next/link";
import { eyebrow, shell } from "@/components/shell";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main id="content" tabIndex={-1} className={`${shell} py-24 outline-none md:py-32`}>
      <p className={eyebrow}>404</p>
      <h1 className="mt-4 max-w-xl text-4xl text-ink sm:text-5xl">
        This page is not on the site.
      </h1>
      <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-soft">
        The address may be mistyped, or the page may have moved.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex min-h-12 items-center justify-center bg-ink px-6 text-base font-medium text-paper hover:bg-accent"
      >
        Back to First Mention
      </Link>
    </main>
  );
}
