/**
 * Homepage hero: a navy stage with the film behind it, the headline set in
 * three rising lines, and the Sample MIS card.
 *
 * Phones and small tablets: the film fills the top of the hero and fades into
 * the navy; the headline overlaps its bottom edge, then the sub-head, buttons
 * and card follow. From 1024px the film is full-bleed behind everything, the
 * copy sits on its darkest, most shaded part on the left, the card on the right.
 *
 * The opening sequence (HeroIntro) is decided before paint by the inline
 * script, so it never flashes the final state first.
 */
import { getImageProps } from "next/image";
import type { HomeBand } from "@/content/home";
import { MARK_BARS } from "@/lib/brand";
import { HERO_INTRO_SCRIPT } from "@/lib/motion/hero-intro";
import { Container } from "@/components/layout/container";
import { CopyText } from "@/components/content/pending";
import { CtaButton } from "@/components/ui/button";
import { HeroFilm } from "./hero-film";
import { HeroIntro } from "./hero-intro";
import { SampleMisCard } from "./sample-mis-card";

type HeroBand = Extract<HomeBand, { type: "hero" }>;

/** "From books to bank to board. One finance partner…" → lines "From books" / "to bank" / "to board." and the second sentence. */
function headline(h1: string): { lines: string[]; rest: string } {
  const end = h1.indexOf(". ");
  const lead = end === -1 ? h1 : h1.slice(0, end + 1);
  return { lines: lead.split(/ (?=to )/), rest: end === -1 ? "" : h1.slice(end + 2) };
}

/** First-frame poster, art-directed: the 960px still on phones, the 1280px still above. */
function FilmPoster({ film }: { film: HeroBand["film"] }) {
  const common = { alt: "", sizes: "100vw", fetchPriority: "high" } as const; // decorative: the film says nothing the copy doesn't
  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...common, src: film.desktop.poster, width: film.desktop.width, height: film.desktop.height });
  const {
    props: { srcSet: mobile, ...img },
  } = getImageProps({ ...common, src: film.mobile.poster, width: film.mobile.width, height: film.mobile.height });
  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktop} />
      <source srcSet={mobile} />
      <img {...img} alt="" />
    </picture>
  );
}

/**
 * Six navy bands over the film, each led by one of the logo's bars. The bars
 * grow in, then the bands sweep right and uncover the film. The plain bars are
 * translucent so any text over them stays readable; only the cover is visible
 * during the opening sequence.
 */
function IntroCover() {
  return (
    <div
      aria-hidden="true"
      className="hero-cover pointer-events-none absolute inset-0 flex-col [--intro-bar:min(70vw,22rem)] [container-type:size] lg:[--intro-bar:min(44vw,40rem)]"
    >
      {MARK_BARS.map((bar, i) => (
        <div key={i} data-intro-band className="-ml-[8.4cqh] flex w-[calc(100%+8.4cqh)] flex-1 items-center rounded-l-full bg-navy">
          <span
            data-intro-bar
            className={`capsule ml-[11cqh] h-[7cqh] ${bar.gold ? "bg-gold" : "bg-white/15"}`}
            style={{ width: `calc(${bar.length} * var(--intro-bar))` }}
          />
        </div>
      ))}
    </div>
  );
}

export function Hero({ band }: { band: HeroBand }) {
  const { lines, rest } = headline(band.h1);

  return (
    <HeroIntro aria-labelledby="hero-heading" className="surface-dark relative isolate overflow-hidden bg-navy text-white">
      <script dangerouslySetInnerHTML={{ __html: HERO_INTRO_SCRIPT }} />

      <HeroFilm
        desktopSrc={band.film.desktop.src}
        mobileSrc={band.film.mobile.src}
        poster={<FilmPoster film={band.film} />}
        className="relative aspect-[5/6] max-h-[round(down,58svh,1px)] w-full md:aspect-video lg:absolute lg:inset-0 lg:aspect-auto lg:max-h-none"
      >
        <div aria-hidden="true" className="hero-film-tint absolute inset-0" />
        <div aria-hidden="true" className="hero-film-shade absolute inset-0" />
        <IntroCover />
      </HeroFilm>

      <Container className="relative grid gap-14 pb-16 lg:grid-cols-12 lg:gap-8 lg:pb-20 lg:pt-14 xl:pt-16">
        {/* Below 1024px the headline leads, overlapping the film; the offer pills follow it. */}
        <div className="-mt-20 flex flex-col sm:-mt-28 lg:col-span-7 lg:mt-0">
          <ul className="order-2 mt-6 flex flex-wrap gap-2 lg:order-none lg:mt-0">
            {band.eyebrow.split(" · ").map((offer) => (
              <li key={offer} className="rounded-full bg-white/12 px-3 py-2 text-[0.9375rem] font-medium tracking-[0.03em] sm:px-3.5">
                {offer}
              </li>
            ))}
          </ul>
          <h1 id="hero-heading" className="order-1 lg:order-none lg:mt-8">
            <span className="block text-[clamp(3rem,5.5vw,5.25rem)] font-bold leading-[0.98] tracking-[-0.035em] [font-stretch:108%] sm:[font-stretch:118%]">
              {lines.map((line) => (
                <span key={line} data-intro-part="line" className="block">
                  {line}
                </span>
              ))}
            </span>
            {rest ? (
              <span
                data-intro-part="line"
                className="mt-5 block text-[clamp(1.5rem,2.2vw,2.125rem)] font-medium leading-tight tracking-[-0.01em] text-white/85 [font-stretch:100%]"
              >
                {rest}
              </span>
            ) : null}
          </h1>
          <p className="order-3 mt-6 max-w-[36rem] text-lg leading-[1.6] text-white/85 lg:text-xl">
            <CopyText copy={band.subhead} />
          </p>
          <div className="order-4 mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {band.ctas.map((cta, i) => (
              <CtaButton key={i} cta={cta} surface="dark" className="min-h-14" />
            ))}
          </div>
          <p className="order-5 mt-4 text-[0.9375rem] text-white/75">{band.smallPrint}</p>
        </div>

        <div data-intro-part="card" className="lg:col-span-5 lg:pt-4">
          <SampleMisCard card={band.sampleMisCard} />
        </div>
      </Container>
    </HeroIntro>
  );
}
