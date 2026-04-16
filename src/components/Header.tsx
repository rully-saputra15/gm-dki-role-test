import { Link } from "@tanstack/react-router";
import { BrainCircuit, Shield, Sparkles } from "lucide-react";

export default function Header() {
	return (
		<header className="sticky top-0 z-50 border-b border-white/8 bg-[rgba(5,8,18,0.72)] px-4 backdrop-blur-xl">
			<nav className="page-shell flex flex-wrap items-center gap-3 py-4">
				<h2 className="m-0 flex-shrink-0 text-base font-semibold tracking-tight">
					<Link
						to="/"
						className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 text-sm text-[var(--text-primary)] shadow-[0_12px_40px_rgba(2,6,18,0.25)]"
					>
						<span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[radial-gradient(circle,rgba(95,251,241,0.2),rgba(123,140,255,0.12))] text-[var(--accent-cyan)]">
							<Sparkles size={16} />
						</span>
						<span>
							<span className="display-heading block text-[0.78rem] leading-none text-[var(--accent-cyan)]">
								GM DKI
							</span>
							<span className="mt-1 block text-sm font-semibold text-[var(--text-primary)]">
								Role Category Test
							</span>
						</span>
					</Link>
				</h2>

				<div className="ml-auto hidden items-center gap-2 lg:flex">
					<span className="status-chip">
						<Shield size={15} />
						Defender
					</span>
					<span className="status-chip">
						<BrainCircuit size={15} />
						Strategist
					</span>
				</div>

				<div className="order-3 flex w-full flex-wrap items-center gap-x-4 gap-y-2 pb-1 text-sm font-semibold sm:order-2 sm:w-auto sm:flex-nowrap sm:pb-0">
					<Link
						to="/"
						className="nav-link"
						activeProps={{ className: "nav-link is-active" }}
					>
						Test
					</Link>
					<Link to="/" hash="questionnaire" className="nav-link">
						Questions
					</Link>
					<Link
						to="/"
						hash="questionnaire"
						className="neon-button ml-auto rounded-full px-4 py-2 text-xs tracking-[0.18em] uppercase sm:ml-0"
					>
						Start Scan
					</Link>
				</div>
			</nav>
		</header>
	);
}
