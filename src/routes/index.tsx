import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { gsap } from "gsap";
import {
	BrainCircuit,
	ChevronRight,
	HandHeart,
	Radar,
	Shield,
	Sparkles,
} from "lucide-react";
import {
	type FormEvent,
	startTransition,
	useEffect,
	useRef,
	useState,
} from "react";
import QuestionScale from "../components/QuestionScale";
import { questions } from "../lib/constants/questions";
import { roleMeta, roleOrder } from "../lib/constants/roles";
import {
	calculateRoleScores,
	createEmptyAnswers,
	encodeResultSearch,
	hasCompletedAnswers,
} from "../lib/utils/role-test";

export const Route = createFileRoute("/")({
	head: () => ({
		meta: [
			{
				title: "Neon Persona Protocol | Role Category Test",
			},
		],
	}),
	component: App,
});

function App() {
	const navigate = useNavigate({ from: Route.fullPath });
	const pageRef = useRef<HTMLElement | null>(null);
	const [answers, setAnswers] = useState(() => createEmptyAnswers());
	const [notice, setNotice] = useState("");

	const answeredCount = answers.filter((answer) => answer > 0).length;
	const isComplete = hasCompletedAnswers(answers);
	const progress = (answeredCount / questions.length) * 100;

	useEffect(() => {
		if (!pageRef.current) {
			return;
		}

		const media = window.matchMedia("(prefers-reduced-motion: reduce)");

		if (media.matches) {
			return;
		}

		const context = gsap.context(() => {
			gsap.fromTo(
				'[data-animate="hero-copy"], [data-animate="hero-card"], [data-animate="panel-card"]',
				{ autoAlpha: 0, y: 28 },
				{
					autoAlpha: 1,
					y: 0,
					duration: 0.82,
					ease: "power3.out",
					stagger: 0.08,
				},
			);

			gsap.fromTo(
				'[data-animate="question-card"]',
				{ autoAlpha: 0, y: 24 },
				{
					autoAlpha: 1,
					y: 0,
					duration: 0.7,
					ease: "power3.out",
					delay: 0.22,
					stagger: 0.04,
				},
			);
		}, pageRef);

		return () => context.revert();
	}, []);

	function handleAnswer(
		index: number,
		nextValue: number,
		target: HTMLElement | null,
	) {
		if (notice) {
			setNotice("");
		}

		setAnswers((current) => {
			if (current[index] === nextValue) {
				return current;
			}

			const next = [...current];
			next[index] = nextValue;
			return next;
		});

		if (target) {
			gsap.fromTo(
				target,
				{ scale: 0.92, y: 2 },
				{ scale: 1, y: 0, duration: 0.34, ease: "back.out(3.2)" },
			);
		}
	}

	function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();

		if (!isComplete) {
			const firstMissingIndex = answers.indexOf(0);
			const missingCount = questions.length - answeredCount;
			const nextNotice =
				missingCount === 1
					? "Lengkapi 1 pertanyaan lagi untuk membuka hasil."
					: `Lengkapi ${missingCount} pertanyaan lagi untuk membuka hasil.`;

			setNotice(nextNotice);

			if (firstMissingIndex >= 0) {
				const firstMissingInput = document.querySelector<HTMLInputElement>(
					`input[name="question-${firstMissingIndex + 1}"]`,
				);
				const reduceMotion = window.matchMedia(
					"(prefers-reduced-motion: reduce)",
				).matches;

				firstMissingInput?.focus();
				firstMissingInput?.scrollIntoView({
					behavior: reduceMotion ? "auto" : "smooth",
					block: "center",
				});
			}

			return;
		}

		const scores = calculateRoleScores(answers);

		startTransition(() => {
			void navigate({
				to: "/result",
				search: encodeResultSearch(scores),
			});
		});
	}

	return (
		<main id="main-content" ref={pageRef} className="page-shell pb-20 pt-10">
			<section className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
				<article
					className="neon-panel relative overflow-hidden rounded-[2rem] px-6 py-8 sm:px-8 sm:py-10"
					data-animate="hero-copy"
				>
					<div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(95,251,241,0.9),transparent)]" />
					<div className="absolute -left-12 top-4 h-32 w-32 rounded-full bg-[radial-gradient(circle,rgba(255,79,216,0.35),transparent_72%)] blur-xl" />
					<div className="absolute right-0 top-0 hidden h-full w-[34%] bg-[radial-gradient(circle_at_top,rgba(95,251,241,0.15),transparent_55%)] lg:block" />

					<p className="section-eyebrow mb-4">Neon Persona Protocol</p>
					<h1 className="display-heading max-w-4xl text-4xl text-[var(--text-primary)] sm:text-[4.2rem]">
						Role Category Test untuk membaca mode tempur sosialmu.
					</h1>
					<p className="mt-5 max-w-3xl text-base leading-8 text-[var(--text-muted)] sm:text-lg">
						Isi 15 pertanyaan dengan skala 1 sampai 5 dari{" "}
						<strong>tidak setuju</strong> sampai <strong>sangat setuju</strong>.
						Setelah itu sistem akan menghitung komposisi energi{" "}
						<strong>The Defender</strong>, <strong>The Support</strong>, dan{" "}
						<strong>The Strategist</strong> lalu mengirim hasilnya ke halaman
						analisis.
					</p>

					<div className="mt-8 flex flex-wrap gap-3">
						<a
							href="#questionnaire"
							className="neon-button inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-[0.18em] uppercase"
						>
							Mulai scan
							<ChevronRight size={16} />
						</a>
						<div className="secondary-button inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold tracking-[0.14em] uppercase text-[var(--text-muted)]">
							<Radar size={16} />
							15 pertanyaan aktif
						</div>
					</div>
				</article>

				{/* <div className="grid gap-4">
					{roleOrder.map((role) => {
						const meta = roleMeta[role];
						const Icon =
							role === "The Defender"
								? Shield
								: role === "The Support"
									? HandHeart
									: BrainCircuit;

						return (
							<article
								key={role}
								className="neon-panel rounded-[1.7rem] p-5"
								data-animate="hero-card"
							>
								<div className="flex items-start gap-4">
									<span
										className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10"
										style={{
											backgroundColor: meta.accentSoft,
											color: meta.accent,
										}}
									>
										<Icon size={22} />
									</span>
									<div>
										<p className="section-eyebrow mb-2">{meta.codename}</p>
										<h2 className="text-xl font-semibold text-[var(--text-primary)]">
											{role}
										</h2>
										<p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
											{meta.summary}
										</p>
									</div>
								</div>
							</article>
						);
					})}
				</div> */}
			</section>

			<section className="mt-8 grid gap-6 lg:grid-cols-[0.7fr_1.3fr]">
				<article
					className="neon-panel rounded-[1.8rem] p-6 sm:p-7"
					data-animate="panel-card"
				>
					<p className="section-eyebrow mb-3">Mission Feed</p>
					<div className="flex items-center justify-between gap-4">
						<div>
							<h2 className="text-2xl font-semibold text-[var(--text-primary)]">
								Sync progress
							</h2>
							<p className="mt-2 text-sm leading-7 text-[var(--text-muted)]">
								Jawab semua pertanyaan untuk membuka analisis lengkap.
							</p>
						</div>
						<div className="rounded-[1.2rem] border border-white/10 bg-white/[0.04] px-4 py-3 text-right">
							<span className="display-heading text-2xl text-[var(--accent-cyan)]">
								{answeredCount}
							</span>
							<p className="mt-1 text-xs tracking-[0.18em] text-[var(--text-soft)] uppercase">
								/ {questions.length} complete
							</p>
						</div>
					</div>

					<div className="mt-6 h-3 overflow-hidden rounded-full bg-white/[0.06]">
						<div
							className="progress-fill h-full rounded-full"
							style={{ width: `${progress}%` }}
						/>
					</div>

					<div className="mt-6 rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-4">
						<div className="flex items-center gap-3">
							<Sparkles size={18} className="text-[var(--accent-gold)]" />
							<p className="m-0 text-sm leading-7 text-[var(--text-muted)]">
								Nilai 1 berarti sangat jauh dari dirimu. Nilai 5 berarti sangat
								menggambarkan cara kamu bergerak di dalam tim.
							</p>
						</div>
					</div>
				</article>

				<article
					className="neon-panel rounded-[1.8rem] p-6 sm:p-7"
					data-animate="panel-card"
				>
					<p className="section-eyebrow mb-3">Scale Map</p>
					<div className="grid gap-3 sm:grid-cols-5">
						{[
							["1", "Tidak setuju"],
							["2", "Kurang setuju"],
							["3", "Netral"],
							["4", "Setuju"],
							["5", "Sangat setuju"],
						].map(([value, label]) => (
							<div
								key={value}
								className="rounded-[1.15rem] border border-white/8 bg-white/[0.03] px-4 py-4"
							>
								<p className="display-heading text-xl text-[var(--text-primary)]">
									{value}
								</p>
								<p className="mt-2 text-sm text-[var(--text-muted)]">{label}</p>
							</div>
						))}
					</div>
				</article>
			</section>

			<form id="questionnaire" onSubmit={handleSubmit} className="mt-8">
				<div className="mb-6 flex flex-wrap items-center justify-between gap-3">
					<div>
						<p className="section-eyebrow mb-2">Question Grid</p>
						<h2 className="text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
							Pilih respons paling dekat dengan instingmu
						</h2>
					</div>
					<button
						type="submit"
						className="neon-button inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-[0.18em] uppercase"
					>
						Lihat hasil
						<ChevronRight size={16} />
					</button>
				</div>

				<div
					aria-live="polite"
					className="mb-5 min-h-6 text-sm text-[var(--accent-gold)]"
				>
					{notice}
				</div>

				<div className="grid gap-4">
					{questions.map((question, index) => (
						<QuestionScale
							key={question.name}
							index={index}
							question={question}
							value={answers[index] ?? 0}
							onChange={handleAnswer}
						/>
					))}
				</div>

				<div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-[1.8rem] border border-white/10 bg-[rgba(11,16,37,0.78)] px-5 py-5 shadow-[0_20px_60px_rgba(2,6,18,0.35)] backdrop-blur-md sm:px-6">
					<p className="m-0 max-w-2xl text-sm leading-7 text-[var(--text-muted)]">
						Setelah semua jawaban lengkap, sistem akan menghitung komposisi role
						dan meneruskan skornya ke halaman hasil.
					</p>
					<button
						type="submit"
						className="neon-button inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-[0.18em] uppercase"
					>
						Analisis sekarang
						<ChevronRight size={16} />
					</button>
				</div>
			</form>
		</main>
	);
}
