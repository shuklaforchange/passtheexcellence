import JsonLd from "@/components/shared/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";

export { metadata } from "./metadata";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Enroll", path: "/enroll" },
        ])}
      />
      {children}
    </>
  );
}
