import Image from "next/image";
import { LEGAL_NAME, LOGOS, ONE_LINE_DESCRIPTION } from "@/lib/brand";

/**
 * Temporary holding page (T1). The real 14-band homepage is built in T10.
 * Shows only values fixed in the brief; no pending client data.
 */
export default function Home() {
  const logo = LOGOS.horizontalColour; // solid white background, so it sits on white (TD-12)

  return (
    <main className="flex flex-1 flex-col">
      <section className="flex flex-1 items-center justify-center bg-white px-4 py-16 sm:px-6">
        <div className="w-full max-w-2xl">
          <Image
            src={logo.src}
            alt={LEGAL_NAME}
            width={logo.width}
            height={logo.height}
            preload
            sizes="(min-width: 640px) 360px, 70vw"
            className="h-auto w-[70vw] max-w-[360px]"
          />
          <div className="mt-10 h-1 w-16 rounded-full bg-gold" aria-hidden="true" />
          <h1 className="mt-6 text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            Website in development
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-8 text-navy/80">{ONE_LINE_DESCRIPTION}</p>
        </div>
      </section>
      <footer className="bg-navy px-4 py-6 text-sm text-cream sm:px-6">
        <p className="mx-auto max-w-2xl">{LEGAL_NAME}</p>
      </footer>
    </main>
  );
}
