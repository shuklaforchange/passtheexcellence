import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import CertificateGenerator from "../../../components/ui/tools/CertificateGenerator";
import { ErrorBoundary } from "@/components/ui/tools/ErrorBoundary";

export const metadata: Metadata = {
  title: "Certificate Generator | Pass The Excellence",
  description:
    "Generate professional German language course completion certificates using instructor and student gender-based templates. Download as PNG or PDF.",
  keywords: [
    "certificate generator",
    "course completion",
    "German language",
    "student certificates",
  ],
  openGraph: {
    title: "Certificate Generator | Pass The Excellence",
    description:
      "Generate professional course completion certificates instantly.",
    type: "website",
  },
};

export default function CertificateGeneratorPage() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <section className="w-full px-4 sm:px-6 lg:px-10 xl:px-16 py-8 md:py-10 border-b border-gray-200/80 dark:border-gray-800/80 bg-white/90 dark:bg-gray-900/60 backdrop-blur">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/tools"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Tools
          </Link>

          <h1 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
            Certificate Generator
          </h1>
          <p className="mt-2 max-w-3xl text-sm sm:text-base text-gray-600 dark:text-gray-300">
            Generate clean, professional German course completion certificates
            with instructor and student gender based templates.
          </p>
        </div>
      </section>

      <section className="w-full px-4 sm:px-6 lg:px-10 xl:px-16 py-8 md:py-10">
        <div className="max-w-7xl mx-auto">
          <ErrorBoundary>
            <CertificateGenerator />
          </ErrorBoundary>
        </div>
      </section>
    </main>
  );
}
