import { createFileRoute, Link } from "@tanstack/react-router";
import { gsap } from "gsap";
import {
	ArrowLeft,
	BrainCircuit,
	HeartHandshake,
	RotateCcw,
	Shield,
} from "lucide-react";
import { useEffect, useRef } from "react";
import NeonPieChart from "../components/NeonPieChart";
import { roleMeta, roleOrder } from "../lib/constants/roles";
import {
	decodeResultSearch,
	getRoleResult,
	hasAnyResult,
} from "../lib/utils/role-test";

function parseScore(value: unknown) {
	const numeric = Number(value);

	if (!Number.isFinite(numeric)) {
		return 0;
	}

	return Math.max(0, Math.round(numeric));
}

export const Route = createFileRoute("/result")({
	validateSearch: (search: Record<string, unknown>) => ({
		defender: parseScore(search.defender),
		support: parseScore(search.support),
		strategist: parseScore(search.strategist),
	}),
	head: () => ({
		meta: [
			{
				title: "Role Test Result | Neon Persona Protocol",
			},
		],
	}),
	component: ResultPage,
});

const roleIcons = {
	"The Defender": Shield,
	"The Support": HeartHandshake,
	"The Strategist": BrainCircuit,
} as const;

function ResultPage() {
	const search = Route.useSearch();
	const pageRef = useRef<HTMLElement | null>(null);

	const scores = decodeResultSearch(search);
	const hasResult = hasAnyResult(scores);
	const result = getRoleResult(scores);

	useEffect(() => {
		if (!pageRef.current || !hasResult) {
			return;
		}

		const media = window.matchMedia("(prefers-reduced-motion: reduce)");

		if (media.matches) {
			return;
		}

		const context = gsap.context(() => {
			gsap.fromTo(
				'[data-animate="result-hero"], [data-animate="result-card"]',
				{ autoAlpha: 0, y: 28 },
				{
					autoAlpha: 1,
					y: 0,
					duration: 0.82,
					ease: "power3.out",
					stagger: 0.1,
				},
			);

			gsap.fromTo(
				'[data-animate="pie-shell"]',
				{ autoAlpha: 0, scale: 0.82, rotate: -24 },
				{
					autoAlpha: 1,
					scale: 1,
					rotate: 0,
					duration: 1,
					delay: 0.18,
					ease: "power4.out",
				},
			);

			gsap.fromTo(
				'[data-animate="bar-fill"]',
				{ scaleX: 0 },
				{
					scaleX: 1,
					duration: 0.72,
					delay: 0.28,
					stagger: 0.1,
					ease: "power3.out",
					transformOrigin: "left center",
				},
			);
		}, pageRef);

		return () => context.revert();
	}, [hasResult]);

	if (!hasResult) {
		return (
			<main id="main-content" className="page-shell pb-20 pt-10">
				<section className="neon-panel relative overflow-hidden rounded-[2rem] p-8 text-center sm:p-12">
					<p className="section-eyebrow mb-3">Result Offline</p>
					<h1 className="display-heading text-3xl text-[var(--text-primary)] sm:text-[3rem]">
						Belum ada pembacaan.
					</h1>
					<p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[var(--text-muted)]">
						Sistem belum menerima 15 jawaban lengkap. Jalankan tes dari awal
						agar pie chart dan ranking role bisa dihitung dengan akurat.
					</p>
					<Link
						to="/"
						className="neon-button mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-[0.18em] uppercase"
					>
						<ArrowLeft size={16} />
						Kembali ke tes
					</Link>
				</section>
			</main>
		);
	}

	return (
		<main id="main-content" ref={pageRef} className="page-shell pb-20 pt-10">
			<section
				className="neon-panel relative overflow-hidden rounded-[2rem] px-6 py-8 sm:px-8 sm:py-10"
				data-animate="result-hero"
			>
				<div className="absolute inset-y-0 right-0 hidden w-[36%] bg-[radial-gradient(circle_at_top,rgba(95,251,241,0.18),transparent_58%)] lg:block" />
				<div className="absolute -left-14 top-8 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(255,79,216,0.4),transparent_72%)] blur-xl" />
				<p className="section-eyebrow mb-4">Persona Scan Completed</p>
				<div className="max-w-3xl">
					<h1 className="display-heading text-3xl text-[var(--text-primary)] sm:text-[3.4rem]">
						{roleMeta[result.primaryRole].codename}
					</h1>
					<p className="mt-4 text-base leading-8 text-[var(--text-muted)] sm:text-lg">
						Energi utamamu terbaca sebagai <strong>{result.primaryRole}</strong>{" "}
						dengan cadangan terkuat dari <strong>{result.secondaryRole}</strong>
						. Kombinasi ini menunjukkan gaya bergerak yang khas, baik saat
						menjaga stabilitas tim maupun saat mengambil keputusan di momen
						krusial.
					</p>
				</div>
			</section>

			<section className="mt-8 grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
				<article
					className="neon-panel rounded-[1.8rem] px-6 py-7 sm:px-8"
					data-animate="result-card"
				>
					<div className="flex flex-wrap items-center justify-between gap-3">
						<div>
							<p className="section-eyebrow mb-2">Role Spectrum</p>
							<h2 className="text-2xl font-semibold text-[var(--text-primary)]">
								Distribusi energi
							</h2>
						</div>
						<div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-[var(--text-muted)]">
							3 archetypes
						</div>
					</div>

					<div className="mt-8">
						<NeonPieChart
							breakdown={result.breakdown}
							totalScore={result.totalScore}
						/>
					</div>

					<div className="mt-8 grid gap-3">
						{roleOrder.map((role) => {
							const item = result.breakdown.find(
								(entry) => entry.role === role,
							);

							if (!item) {
								return null;
							}

							const Icon = roleIcons[role];
							const isPrimary = role === result.primaryRole;
							const isSecondary = role === result.secondaryRole;

							return (
								<div
									key={role}
									className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-4"
								>
									<div className="flex flex-wrap items-center justify-between gap-3">
										<div className="flex items-center gap-3">
											<span
												className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10"
												style={{
													backgroundColor: roleMeta[role].accentSoft,
													color: roleMeta[role].accent,
												}}
											>
												<Icon size={20} />
											</span>
											<div>
												<h3 className="text-base font-semibold text-[var(--text-primary)]">
													{role}
												</h3>
												<p className="mt-1 text-sm text-[var(--text-soft)]">
													{roleMeta[role].codename}
												</p>
											</div>
										</div>
										<div className="flex flex-wrap items-center justify-end gap-2">
											{isPrimary ? (
												<span className="rank-pill">Primary</span>
											) : null}
											{isSecondary ? (
												<span className="rank-pill secondary">Secondary</span>
											) : null}
										</div>
									</div>

									<div className="mt-4 h-2.5 overflow-hidden rounded-full bg-white/[0.06]">
										<span
											className="block h-full rounded-full"
											data-animate="bar-fill"
											style={{
												width: `${item.potentialPercent}%`,
												background: `linear-gradient(90deg, ${roleMeta[role].accent}, color-mix(in oklab, ${roleMeta[role].accent} 52%, white))`,
											}}
										/>
									</div>

									<div className="mt-3 flex items-center justify-between text-sm text-[var(--text-muted)]">
										<span>
											{item.score} / {item.maxScore} score
										</span>
										<span>{item.sharePercent}% dari total</span>
									</div>
								</div>
							);
						})}
					</div>
				</article>

				<article
					className="neon-panel rounded-[1.8rem] px-6 py-7 sm:px-8"
					data-animate="result-card"
				>
					<p className="section-eyebrow mb-2">Narrative Output</p>
					<h2 className="text-2xl font-semibold text-[var(--text-primary)]">
						Cara kamu muncul di dalam tim
					</h2>

					<div className="mt-6 space-y-4 text-base leading-8 text-[var(--text-muted)]">
						<p>
							<strong>{result.primaryRole}</strong> menjadi peran dominanmu. Itu
							berarti pola paling kuatmu muncul saat kamu sedang diminta menjaga
							arah, ritme, atau keselamatan tim dalam tekanan.
						</p>
						<p>
							Sementara itu <strong>{result.secondaryRole}</strong> memberi
							lapisan tambahan pada gayamu. Kombinasi dua peran ini membuat
							keputusanmu terasa lebih konsisten dan membentuk cara unikmu saat
							berkolaborasi.
						</p>
						<p>{roleMeta[result.primaryRole].summary}</p>
						<p>{roleMeta[result.secondaryRole].signature}</p>
					</div>

					<div className="mt-8 grid gap-4 sm:grid-cols-2">
						<div className="rounded-[1.45rem] border border-white/8 bg-white/[0.03] p-5">
							<p className="section-eyebrow mb-3">Primary</p>
							<h3 className="text-xl font-semibold text-[var(--text-primary)]">
								{result.primaryRole}
							</h3>
							<p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
								{roleMeta[result.primaryRole].summary}
							</p>
						</div>
						<div className="rounded-[1.45rem] border border-white/8 bg-white/[0.03] p-5">
							<p className="section-eyebrow mb-3">Secondary</p>
							<h3 className="text-xl font-semibold text-[var(--text-primary)]">
								{result.secondaryRole}
							</h3>
							<p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
								{roleMeta[result.secondaryRole].summary}
							</p>
						</div>
					</div>

					<div className="mt-8 flex flex-wrap gap-3">
						<Link
							to="/"
							className="neon-button inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-[0.18em] uppercase"
						>
							<RotateCcw size={16} />
							Ulangi tes
						</Link>
						<Link
							to="/"
							hash="questionnaire"
							className="secondary-button inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-[0.18em] uppercase"
						>
							<ArrowLeft size={16} />
							Lihat pertanyaan
						</Link>
					</div>
				</article>
			</section>
		</main>
	);
}
