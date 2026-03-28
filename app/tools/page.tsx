import CertificateGenerator from "@/components/ui/tools/CertificateGenerator";

export default function ToolsPage() {
  return (
    <main className="w-full px-3 sm:px-4 md:px-8 lg:px-16 xl:px-24 py-8 md:py-12 lg:py-16">
      <div className="w-full max-w-[1400px] mx-auto space-y-8">
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-500 text-white p-8 sm:p-10 lg:p-12">
          <div className="absolute -top-20 -right-16 w-64 h-64 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-20 w-72 h-72 rounded-full bg-indigo-900/30 blur-3xl" />

          <div className="relative z-10 max-w-3xl">
            <p className="uppercase tracking-[0.18em] text-xs sm:text-sm text-indigo-100 mb-3">
              Pass The Excellence Tools
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              Smart Tools for Student Operations
            </h1>
            <p className="mt-3 inline-flex rounded-full bg-white/20 px-3 py-1 text-xs sm:text-sm font-semibold tracking-wide">
              Updated Experience: Certificate Studio v2
            </p>
            <p className="mt-4 text-indigo-100 text-sm sm:text-base leading-relaxed">
              Manage certificates and automate repetitive institute workflows
              from one place.
            </p>
          </div>
        </section>

        <section className="rounded-3xl border border-gray-200/70 dark:border-gray-800 bg-white/95 dark:bg-gray-900/90 shadow-xl p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Available Tools
          </h2>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
            These are the currently available tools for Pass The Excellence.
          </p>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-indigo-100 dark:border-indigo-900/40 bg-gradient-to-br from-indigo-50 to-white dark:from-gray-900 dark:to-gray-900 p-5">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Certificate Generator
              </h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                Generate male and female German language course completion
                certificates from your official templates.
              </p>
            </div>
          </div>
        </section>

        <CertificateGenerator />
      </div>
    </main>
  );
}
