import JsonLd from "@/components/shared/JsonLd";
import { breadcrumbJsonLd, courseListJsonLd } from "@/lib/seo/json-ld";

export { metadata } from "./metadata";

/**
 * The page itself is a client component and so cannot export metadata or emit
 * server-rendered structured data. The layout carries both.
 */
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={[
          courseListJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Courses", path: "/courses" },
          ]),
        ]}
      />
      {children}
    </>
  );
}
