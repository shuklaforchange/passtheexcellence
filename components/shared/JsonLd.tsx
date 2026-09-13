import type { JsonLd as JsonLdObject } from "@/lib/seo/json-ld";

/**
 * Emits schema.org payloads as ld+json.
 *
 * The content is always built server-side from typed literals in lib/seo, never
 * from user input, so serialising it into a script tag is safe. `<` is escaped
 * anyway to guarantee the payload can never terminate the script element.
 */
export default function JsonLd({ data }: { data: JsonLdObject | JsonLdObject[] }) {
  const items = Array.isArray(data) ? data : [data];

  return (
    <>
      {items.map((item, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(item).replace(/</g, "\\u003c"),
          }}
        />
      ))}
    </>
  );
}
