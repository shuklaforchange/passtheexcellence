import JsonLd from "@/components/shared/JsonLd";
import { INSTRUCTORS } from "@/lib/data/instructors";
import { breadcrumbJsonLd, personJsonLd } from "@/lib/seo/json-ld";

export { metadata } from "./metadata";

/**
 * The about page is a client component, so its structured data is emitted here
 * instead. Naming each instructor as a Person tied to the organisation is the
 * clearest Experience/Expertise signal the site can send.
 */
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
          ...INSTRUCTORS.map((person) =>
            personJsonLd({
              name: person.name,
              role: person.role,
              bio: person.bio,
              credential: person.certification,
              image: person.image,
              path: "/about",
            })
          ),
        ]}
      />
      {children}
    </>
  );
}
