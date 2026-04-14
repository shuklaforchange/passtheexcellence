import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "./blogPosts";

const pageTitle = "Blog | Pass The Excellence";
const pageDescription =
	"Read practical guides on German language learning, studying in Germany, and Ausbildung pathways for Nepali students.";

export const metadata: Metadata = {
	title: pageTitle,
	description: pageDescription,
	alternates: {
		canonical: "/blog",
	},
	openGraph: {
		title: pageTitle,
		description: pageDescription,
		url: "https://www.passtheexcellence.com/blog",
		type: "website",
		siteName: "Pass The Excellence",
	},
	robots: {
		index: true,
		follow: true,
	},
};

function formatDate(date: string) {
	return new Date(date).toLocaleDateString("en-US", {
		year: "numeric",
		month: "short",
		day: "numeric",
	});
}

export default function BlogPage() {
	const sortedPosts = [...blogPosts].sort(
		(a, b) =>
			new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
	);

	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "CollectionPage",
		name: pageTitle,
		description: pageDescription,
		url: "https://www.passtheexcellence.com/blog",
		hasPart: sortedPosts.map((post) => ({
			"@type": "BlogPosting",
			headline: post.title,
			url: `https://www.passtheexcellence.com/blog/${post.slug}`,
			datePublished: post.publishedAt,
		})),
	};

	return (
		<main className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-24 pb-16">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
			/>

			<section className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
				<header className="rounded-3xl bg-linear-to-r from-[#5227FF] to-[#7A55FF] p-8 sm:p-10 text-white shadow-lg">
					<p className="text-sm uppercase tracking-wide font-semibold text-white/90">
						Pass The Excellence Blog
					</p>
					<h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
						Insights for German Learning and Germany Pathways
					</h1>
					<p className="mt-4 max-w-3xl text-white/90 text-base sm:text-lg">
						Explore practical, student-focused guides on learning German,
						choosing the right courses, and planning your next steps for study
						and career opportunities.
					</p>
				</header>

				<section className="mt-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
					{sortedPosts.map((post) => (
						<article
							key={post.slug}
							className="group h-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
						>
							<div className="flex items-center justify-between gap-3">
								<span className="inline-flex items-center rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200">
									{post.category}
								</span>
								<span className="text-xs text-slate-500 dark:text-slate-400">
									{post.readTime}
								</span>
							</div>

							<h2 className="mt-4 text-xl font-bold leading-snug text-slate-900 dark:text-slate-100 group-hover:text-[#5227FF] transition-colors">
								{post.title}
							</h2>

							<p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
								{post.excerpt}
							</p>

							<div className="mt-6 flex items-center justify-between">
								<span className="text-xs text-slate-500 dark:text-slate-400">
									{formatDate(post.publishedAt)}
								</span>
								<Link
									href={`/blog/${post.slug}`}
									className="inline-flex items-center rounded-lg bg-[#5227FF] px-3 py-2 text-xs font-semibold text-white hover:bg-[#3F1FE0] transition-colors"
								>
									Read Article
								</Link>
							</div>
						</article>
					))}
				</section>
			</section>
		</main>
	);
}
