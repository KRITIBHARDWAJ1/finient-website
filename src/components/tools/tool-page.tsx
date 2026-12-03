/**
 * Frame for each tool page under /tools/ (brief p.25–28): a short hero, the
 * calculator, "How this is worked out" (the formula and assumptions in plain
 * words), the calculator disclaimer, other tools, and the closing band.
 */
import type { ReactNode } from "react";
import { SAMPLE_MIS_LINK, TOOLS, type ToolLink } from "@/content/tools";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SmartLink } from "@/components/ui/smart-link";
import { ArrowRightIcon } from "@/components/ui/icons";
import { IndiaClosing } from "@/components/service/service-parts";

export function ToolPage({
  tool,
  h1,
  intro,
  children,
  method,
}: {
  tool: ToolLink;
  h1: string;
  intro: ReactNode;
  children: ReactNode;
  /** "How this is worked out": formula and assumptions. */
  method: readonly ReactNode[];
}) {
  const others = [SAMPLE_MIS_LINK, ...TOOLS].filter((t) => t.href !== tool.href).slice(0, 4);
  return (
    <>
      <section aria-labelledby="tool-heading" className="surface-dark relative isolate overflow-hidden bg-ink text-cream">
        <div aria-hidden="true" className="hero-backdrop absolute inset-0 -z-10" />
        <Container className="pb-14 pt-14 sm:pb-16 sm:pt-20">
          <SmartLink href="/tools" className="eyebrow text-cream/75 hover:text-white">
            Free tools
          </SmartLink>
          <h1 id="tool-heading" className="hero-rise mt-6 max-w-[22ch] text-[2.375rem] leading-[1.06] text-white sm:text-[3.25rem]">
            {h1}
          </h1>
          <div className="mt-6 max-w-2xl text-lg leading-8 text-cream/80">{intro}</div>
          <p className="mt-5 text-[0.9375rem] text-cream/70">Runs in your browser. Nothing you enter is stored or sent.</p>
        </Container>
      </section>

      <section aria-label={tool.label} className="bg-white py-14 sm:py-20">
        <Container>{children}</Container>
      </section>

      <Section tone="cream" labelledBy="method-heading">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <h2 id="method-heading" className="text-[2rem] leading-[1.1] sm:text-[2.5rem]">
              How this is worked out
            </h2>
          </div>
          <ul className="space-y-5 text-[1.0625rem] leading-8 lg:col-span-8">
            {method.map((item, i) => (
              <li key={i} className="border-l-2 border-gold/70 pl-5">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section labelledBy="more-tools-heading">
        <h2 id="more-tools-heading" className="text-[2rem] leading-[1.1] sm:text-[2.5rem]">
          More free tools
        </h2>
        <ul className="mt-10 grid gap-px border-y border-navy/12 bg-navy/12 sm:grid-cols-2 xl:grid-cols-4">
          {others.map((t) => (
            <li key={t.href} className="bg-white">
              <SmartLink href={t.href} className="group flex h-full flex-col justify-between gap-6 py-7 transition-colors hover:bg-cream sm:px-6">
                <span>
                  <span className="block text-lg font-medium leading-snug">{t.label}</span>
                  <span className="mt-2 block text-[0.9375rem] leading-7 text-navy/70">{t.summary}</span>
                </span>
                <ArrowRightIcon className="size-5 text-navy/40 transition-[transform,color] group-hover:translate-x-1 group-hover:text-navy" />
              </SmartLink>
            </li>
          ))}
        </ul>
      </Section>

      <IndiaClosing />
    </>
  );
}

