/**
 * 404 page (T3 shell, TD-27). Plain interface wording only, no client claims.
 * Kept out of search results by the root layout's noindex until launch, and
 * by its 404 status afterwards.
 */
import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section aria-labelledby="not-found-heading" className="flex flex-1 items-center bg-cream py-24 text-navy sm:py-32">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <p aria-hidden="true" className="numeral text-[7rem] leading-none text-gold/80 sm:text-[10rem] lg:col-span-5">
            404
          </p>
          <div className="lg:col-span-7">
            <p className="eyebrow text-navy/60">Page not found</p>
            <h1 id="not-found-heading" className="mt-6 text-[2.5rem] sm:text-6xl">
              This page isn&apos;t here.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-navy/70">
              The address may be mistyped, or the page may have moved.
            </p>
            <div className="mt-10">
              <ButtonLink href="/" variant="secondary">
                Back to the homepage
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
