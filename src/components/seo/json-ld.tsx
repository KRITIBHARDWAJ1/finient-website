import { serializeJsonLd } from "@/lib/seo/json-ld";

/** Structured data script. Content is serialised with "<" escaped (Next.js JSON-LD guide). */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}
