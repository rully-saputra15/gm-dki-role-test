import { roleMeta } from "../lib/constants/roles";
import type { RoleBreakdown } from "../lib/utils/role-test";

type NeonPieChartProps = {
	breakdown: RoleBreakdown[];
	totalScore: number;
};

export default function NeonPieChart({
	breakdown,
	totalScore,
}: NeonPieChartProps) {
	let currentStop = 0;

	const gradient = `conic-gradient(${breakdown
		.map((item) => {
			const nextStop = currentStop + item.sharePercent * 3.6;
			const segment = `${roleMeta[item.role].accent} ${currentStop}deg ${nextStop}deg`;
			currentStop = nextStop;
			return segment;
		})
		.join(", ")})`;

	return (
		<div
			className="relative mx-auto w-full max-w-[22rem]"
			data-animate="pie-shell"
		>
			<div
				className="pie-chart relative aspect-square rounded-full p-4"
				style={{ background: gradient }}
			>
				<div className="pie-inner absolute inset-[18%] flex flex-col items-center justify-center rounded-full border border-white/10 bg-[rgba(4,8,20,0.86)] text-center shadow-[inset_0_0_28px_rgba(95,251,241,0.08)] backdrop-blur-md">
					<span className="section-eyebrow mb-2">Core Reading</span>
					<strong className="display-heading text-[1.6rem] text-[var(--text-primary)]">
						{totalScore}
					</strong>
					<span className="mt-1 text-sm text-[var(--text-muted)]">
						total resonance
					</span>
				</div>
			</div>
		</div>
	);
}
