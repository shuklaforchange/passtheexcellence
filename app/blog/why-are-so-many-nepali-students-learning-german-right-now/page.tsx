import type { Metadata } from "next";
import Link from "next/link";

const pageUrl =
	"https://www.passtheexcellence.com/blog/why-are-so-many-nepali-students-learning-german-right-now";
const pageTitle =
	"Why Are So Many Nepali Students Learning German Right Now?";
const pageDescription =
	"Discover why Nepali students are choosing German in 2026 for affordable education in Germany, Ausbildung pathways, better career options, and long-term migration opportunities.";

export const metadata: Metadata = {
	title: `${pageTitle} | Pass The Excellence Blog`,
	description: pageDescription,
	alternates: {
		canonical:
			"/blog/why-are-so-many-nepali-students-learning-german-right-now",
	},
	keywords: [
		"Nepali students learning German",
		"German language classes in Nepal",
		"study in Germany from Nepal",
		"Ausbildung from Nepal",
		"German language course Nepal",
		"online German classes Nepal",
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

export default function WhyNepaliStudentsLearnGermanPage() {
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
						Germany Guide for Nepali Students
					</p>
					<h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-slate-900 dark:text-slate-100">
						Why Are So Many Nepali Students Learning German Right Now?
					</h1>
					<p className="mt-4 text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
						A practical breakdown of why German is becoming one of the smartest
						choices for students in Nepal looking for education, career growth,
						and long-term opportunity in Europe.
					</p>

					<div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
						<span className="rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1 text-slate-700 dark:text-slate-200">
							Published: April 15, 2026
						</span>
						<span className="rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1 text-slate-700 dark:text-slate-200">
							Read time: 6 to 8 min
						</span>
					</div>
				</header>

				<section className="mt-8 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm">
					<h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
						Quick Summary
					</h2>
					<ul className="mt-3 space-y-2 text-slate-700 dark:text-slate-300 leading-relaxed list-disc pl-5">
						<li>
							Germany offers low-cost, high-quality higher education compared to
							many English-speaking destinations.
						</li>
						<li>
							Job pathways after graduation are stronger for students who can
							communicate in German.
						</li>
						<li>
							Ausbildung creates an accessible earn-while-you-learn route for
							many Nepali students.
						</li>
						<li>
							German skills also create value inside Nepal, especially in
							tourism and service sectors.
						</li>
					</ul>
				</section>

				<section className="mt-8 prose prose-slate dark:prose-invert max-w-none prose-headings:font-bold prose-a:text-[#5227FF]">
					<h2>A Dream That Feels More Achievable</h2>
					<p>
						For many Nepali students, studying abroad has always been a dream,
						but often a very expensive one. Countries like the UK, USA, and
						Australia offer quality education, yet tuition and living costs can
						quickly become a barrier.
					</p>
					<p>
						Germany changes that equation. Many public universities offer
						globally respected programs with little to no tuition fees. For
						families in Nepal, this makes international education feel realistic
						rather than impossible.
					</p>

					<h2>Students Are Thinking Beyond Just a Degree</h2>
					<p>
						The biggest mindset shift in 2026 is this: students are no longer
						asking only where they can study, but where they can build a stable
						future after study.
					</p>
					<p>
						Germany remains one of the strongest options because it provides a
						post-study job search window and a growing demand for skilled
						workers. In practical terms, this supports a clear path: study,
						secure experience, and grow a long-term career.
					</p>

					<h2>Why Language Becomes the Real Difference</h2>
					<p>
						In competitive markets, language is not an extra skill, it is a
						career multiplier. Students with German proficiency generally adapt
						faster, communicate better in class and at work, and access more
						opportunities than students who rely only on English.
					</p>
					<p>
						German is also useful beyond Germany, with strong relevance across
						parts of Europe including Austria and Switzerland.
					</p>

					<h2>Ausbildung Is a Major Driver for Nepali Students</h2>
					<p>
						Ausbildung, Germany&apos;s dual vocational model, is one of the biggest
						reasons for rising demand. It combines classroom learning with
						practical company training and often includes monthly stipends.
					</p>
					<p>
						For many students, this pathway feels practical and financially
						manageable. But entry and success are both highly dependent on solid
						German communication skills.
					</p>

					<h2>German Skills Also Create Opportunity in Nepal</h2>
					<p>
						This trend is not only about going abroad. Inside Nepal, tourism,
						hospitality, and international service roles can reward German
						speakers with stronger income potential and better client-facing
						roles.
					</p>
					<p>
						In other words, learning German can improve both global and local
						options.
					</p>

					<h2>Final Thought</h2>
					<p>
						Nepali students are choosing German because it aligns with a
						long-term plan: affordable education, better employability, and a
						practical migration path. It is not just a language trend. It is a
						strategic decision.
					</p>
				</section>

				<section className="mt-10 rounded-3xl bg-linear-to-r from-[#5227FF] to-[#7A55FF] p-6 sm:p-8 text-white shadow-lg">
					<h2 className="text-2xl font-bold">Ready to Start Learning German?</h2>
					<p className="mt-2 text-white/90">
						Join structured online classes with experienced instructors and a
						practical roadmap for study, Ausbildung, and career goals.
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
							Talk to an Advisor
						</Link>
					</div>
				</section>
			</article>
		</main>
	);
}
