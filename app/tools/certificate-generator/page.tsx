import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import CertificateGenerator from "@/components/ui/tools/CertificateGenerator";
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
    <main className="w-full min-h-screen bg-linear-to-b from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
      {/* Header with Breadcrumb */}
      <section className="w-full px-3 sm:px-4 md:px-8 lg:px-16 xl:px-24 py-6 md:py-8 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          {/* Back Button */}
          <Link
            href="/tools"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors duration-200 mb-4"
          >
            <ArrowLeft size={16} />
            Back to Tools
          </Link>

          {/* Page Title */}
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
            Certificate Generator
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Create professional German language course completion certificates
            with instructor and student gender-based templates. Download as PNG
            or PDF.
          </p>
        </div>
      </section>

      {/* Tool Content */}
      <section className="w-full px-3 sm:px-4 md:px-8 lg:px-16 xl:px-24 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-6 md:p-8">
            <ErrorBoundary>
              <CertificateGenerator />
            </ErrorBoundary>
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="w-full px-3 sm:px-4 md:px-8 lg:px-16 xl:px-24 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Tip 1 */}
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-6">
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                💾 Save & Download
              </h3>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                Download certificates as high-quality PNG images or PDF files
                for printing or digital distribution.
              </p>
            </div>

            {/* Tip 2 */}
            <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-xl p-6">
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                👥 Instructor + Gender Templates
              </h3>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                Choose between Nirajan Dahal and Shubhechchha Karki, then pick
                student gender to use the correct certificate template
                automatically.
              </p>
            </div>

            {/* Tip 3 */}
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-6">
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                🎯 Real-time Preview
              </h3>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                See a live preview of your certificate as you fill in the
                student details. Get it perfect before downloading.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
