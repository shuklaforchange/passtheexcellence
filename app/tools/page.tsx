import Link from "next/link";
import { Metadata } from "next";
import { Sparkles, FileText, Zap, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Tools | Pass The Excellence",
  description:
    "Access powerful tools to streamline your institute operations. Certificate generator, student management, and more.",
  openGraph: {
    title: "Tools | Pass The Excellence",
    description:
      "Access powerful tools to streamline your institute operations.",
    type: "website",
  },
};

interface Tool {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  path: string;
  badge?: string;
  status: "active" | "coming-soon";
}

const tools: Tool[] = [
  {
    id: "certificate-generator",
    name: "Certificate Generator",
    description:
      "Generate professional male and female German language course completion certificates. Customize with student details and download as PNG or PDF.",
    icon: <FileText className="w-6 h-6" />,
    path: "/tools/certificate-generator",
    badge: "Popular",
    status: "active",
  },
  {
    id: "batch-certificates",
    name: "Batch Certificate Generation",
    description:
      "Generate multiple certificates at once from a CSV file. Perfect for bulk certificate creation at course completions.",
    icon: <Zap className="w-6 h-6" />,
    path: "#",
    status: "coming-soon",
  },
  {
    id: "student-reports",
    name: "Student Performance Reports",
    description:
      "Create detailed performance and progress reports for individual students or entire classes.",
    icon: <Sparkles className="w-6 h-6" />,
    path: "#",
    status: "coming-soon",
  },
];

export default function ToolsPage() {
  return (
    <main className="w-full min-h-screen bg-linear-to-b from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
      {/* Hero Section */}
      <section className="w-full px-3 sm:px-4 md:px-8 lg:px-16 xl:px-24 py-12 md:py-16 lg:py-20">
        <div className="max-w-5xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-indigo-600 via-blue-600 to-cyan-500 dark:from-indigo-700 dark:via-blue-700 dark:to-cyan-600 text-white p-8 sm:p-10 lg:p-12">
            {/* Gradient Blobs */}
            <div className="absolute -top-20 -right-16 w-64 h-64 rounded-full bg-white/20 blur-3xl" />
            <div className="absolute -bottom-24 -left-20 w-72 h-72 rounded-full bg-indigo-900/30 blur-3xl" />

            {/* Content */}
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 mb-4 border border-white/30">
                <Sparkles size={16} />
                <span className="text-xs sm:text-sm font-semibold tracking-wide">
                  Institute Operations
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mb-4">
                Powerful Tools for Your Institute
              </h1>

              <p className="text-indigo-100 text-base sm:text-lg leading-relaxed max-w-2xl">
                Streamline your operations with our suite of professional tools
                designed specifically for Pass The Excellence. Generate
                certificates, manage student data, and automate workflows.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tools Grid Section */}
      <section className="w-full px-3 sm:px-4 md:px-8 lg:px-16 xl:px-24 py-12 md:py-16">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2">
              Available Tools
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Choose a tool below to get started. More tools coming soon!
            </p>
          </div>

          {/* Tools Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full px-3 sm:px-4 md:px-8 lg:px-16 xl:px-24 py-12 md:py-16 bg-white dark:bg-gray-900/50">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Need More Tools?
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            We&apos;re constantly building new tools to help manage your institute
            better. Suggestions are welcome!
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 dark:hover:bg-indigo-500 text-white font-semibold rounded-lg transition-colors duration-200"
          >
            Contact Us
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

interface ToolCardProps {
  tool: Tool;
}

function ToolCard({ tool }: ToolCardProps) {
  const isActive = tool.status === "active";

  return (
    <div
      className={`group relative rounded-2xl border transition-all duration-300 h-full flex flex-col ${
        isActive
          ? "border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:shadow-lg dark:hover:shadow-lg dark:hover:shadow-indigo-900/20 hover:border-indigo-300 dark:hover:border-indigo-700"
          : "border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 opacity-75"
      }`}
    >
      {/* Badge */}
      {tool.badge && (
        <div className="absolute -top-3 right-4 inline-flex items-center gap-1 rounded-full bg-indigo-600 text-white px-3 py-1 text-xs font-semibold">
          {tool.badge}
        </div>
      )}

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col">
        {/* Icon */}
        <div className="w-12 h-12 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
          {tool.icon}
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
          {tool.name}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed flex-1">
          {tool.description}
        </p>

        {/* Status */}
        {!isActive && (
          <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-200 dark:bg-gray-800 w-fit">
            <span className="text-xs font-medium text-gray-600 dark:text-gray-300">
              Coming Soon
            </span>
          </div>
        )}
      </div>

      {/* CTA */}
      {isActive && (
        <div className="p-6 pt-0">
          <Link
            href={tool.path}
            className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors duration-200 group-hover:gap-3"
          >
            Open Tool
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      )}
    </div>
  );
}
