import type { Metadata } from "next";
import Link from "next/link";

const pageUrl =
	"https://www.passtheexcellence.com/blog/german-language-class-in-nepal";
const pageTitle =
	"German Language Classes in Nepal: What Students Need to Know Before Starting";
const pageDescription =
	"A complete guide for students in Nepal choosing German language classes in 2026. Learn what to check before enrolling, common mistakes, and how to pick the right training path.";

export const metadata: Metadata = {
	title: `${pageTitle} | Pass The Excellence Blog`,
	description: pageDescription,
	alternates: {
		canonical: "/blog/german-language-class-in-nepal",
	},
	keywords: [
		"German language class in Nepal",
		"German classes Kathmandu",
		"learn German in Nepal",
		"A1 A2 B1 German course Nepal",
		"German language institute Nepal",
		"study in Germany from Nepal",
	],
	openGraph: {
		title: `${pageTitle} | Pass The Excellence Blog`,
		description: pageDescription,
		url: pageUrl,
		type: "article",
		siteName: "Pass The Excellence",
	},
	twitter: {
		card: "summary_large_image",
		title: `${pageTitle} | Pass The Excellence Blog`,
		description: pageDescription,
	},
	robots: {
		index: true,
		follow: true,
	},
};

export default function GermanLanguageClassInNepalPage() {
	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "BlogPosting",
		headline: pageTitle,
		description: pageDescription,
		datePublished: "2026-04-15",
		dateModified: "2026-04-15",
		author: {
			"@type": "Organization",
			name: "Pass The Excellence",
		},
		publisher: {
			"@type": "Organization",
			name: "Pass The Excellence",
			logo: {
				"@type": "ImageObject",
				url: "https://www.passtheexcellence.com/logo.png",
			},
		},
		mainEntityOfPage: pageUrl,
	};

	return (
		<main className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-24 pb-16">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
			/>

			<article className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
				<header className="rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-6 sm:p-10">
					<p className="text-sm font-semibold tracking-wide uppercase text-[#5227FF]">
						German Learning in Nepal
					</p>
					<h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-slate-900 dark:text-slate-100">
						German Language Classes in Nepal: What Students Need to Know Before
						Starting
					</h1>
					<p className="mt-4 text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
						German classes are growing fast in Nepal, but selecting the right
						place to learn is what decides whether you only pass levels or
						actually build opportunities in Germany.
					</p>

					<div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
						<span className="rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1 text-slate-700 dark:text-slate-200">
							Published: April 15, 2026
						</span>
						<span className="rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1 text-slate-700 dark:text-slate-200">
							Read time: 6 min
						</span>
					</div>
				</header>

				<section className="mt-8 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm">
					<h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
						In This Guide
					</h2>
					<ul className="mt-3 space-y-2 text-slate-700 dark:text-slate-300 leading-relaxed list-disc pl-5">
						<li>Why German demand is growing among Nepali students</li>
						<li>The biggest mistakes students make while learning</li>
						<li>How to evaluate German classes before you enroll</li>
						<li>What practical outcomes matter more than exam scores</li>
					</ul>
				</section>

				<section className="mt-8 prose prose-slate dark:prose-invert max-w-none prose-headings:font-bold prose-a:text-[#5227FF]">
					<h2>Why German Language Classes Are Growing in Nepal</h2>
					<p>
						In recent years, Germany has become one of the most practical and
						attractive destinations for Nepali students. Lower tuition costs at
						public universities, strong employment demand, and pathways like
						Ausbildung have made Germany a serious option for long-term growth.
					</p>
					<p>
						But all these opportunities share one requirement: German language
						proficiency. That is why demand for quality German training in Nepal
						has increased sharply.
					</p>

					<h2>What Most Students Get Wrong</h2>
					<p>
						Many students complete levels like A1 and A2 but still lack speaking
						confidence. The core issue is that they focus only on memorization
						and test performance.
					</p>
					<p>
						Real progress happens when students train for communication,
						listening, and practical usage. These skills directly affect visa
						interviews, classroom interaction in Germany, and job readiness.
					</p>

					<h2>How to Choose the Right German Class in Nepal</h2>
					<p>
						Before enrolling, do not evaluate an institute by price alone.
						Choose based on teaching method and outcome quality.
					</p>
					<p>Look for these signals:</p>
					<ul>
						<li>Speaking-focused practice in every batch</li>
						<li>Structured level progression from A1 to B2</li>
						<li>Practical conversation and interview preparation</li>
						<li>
							Clear guidance for pathways like study in Germany and Ausbildung
						</li>
					</ul>

					<h2>A Smarter Learning Approach</h2>
					<p>
						Strong German training should not end at exam preparation. It should
						build real confidence and help students adapt to life in Germany.
					</p>
					<p>
						At Pass The Excellence, students are trained with practical language
						use, structured progression, and pathway-oriented guidance so they
						are prepared for actual decisions, not only certificates.
					</p>

					<h2>Final Thought</h2>
					<p>
						German language classes in Nepal are growing because students are
						making smarter, future-focused decisions. The language itself is
						important, but how you learn it is what creates results.
					</p>
					<p>
						Choose training that prepares you to communicate, adapt, and
						succeed.
					</p>
				</section>

				<section className="mt-10 rounded-3xl bg-linear-to-r from-[#5227FF] to-[#7A55FF] p-6 sm:p-8 text-white shadow-lg">
					<h2 className="text-2xl font-bold">Plan Your German Journey Properly</h2>
					<p className="mt-2 text-white/90">
						Explore course options, compare levels, and start with a structured
						roadmap designed for Nepal-based students.
					</p>
					<div className="mt-5 flex flex-wrap gap-3">
						<Link
							href="/courses"
							className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#3C1DCC] hover:bg-slate-100 transition-colors"
						>
							View Courses
						</Link>
						<Link
							href="/enroll"
							className="inline-flex items-center justify-center rounded-xl border border-white/40 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
						>
							Enroll Now
						</Link>
						<Link
							href="/contact"
							className="inline-flex items-center justify-center rounded-xl border border-white/40 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
						>
							Contact Team
						</Link>
					</div>
				</section>
			</article>
		</main>
	);
}
