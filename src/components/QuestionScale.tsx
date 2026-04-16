import type { CSSProperties } from "react";
import type { RoleQuestion } from "../lib/constants/questions";
import { roleMeta } from "../lib/constants/roles";

const scaleLabels = [
	"Tidak setuju",
	"Kurang setuju",
	"Netral",
	"Setuju",
	"Sangat setuju",
] as const;

type QuestionScaleProps = {
	index: number;
	question: RoleQuestion;
	value: number;
	onChange: (
		index: number,
		nextValue: number,
		target: HTMLElement | null,
	) => void;
};

export default function QuestionScale({
	index,
	question,
	value,
	onChange,
}: QuestionScaleProps) {
	const meta = roleMeta[question.category];
	const groupName = `question-${index + 1}`;

	return (
		<fieldset
			id={groupName}
			className="question-card neon-panel relative rounded-[1.6rem] p-5 sm:p-6"
			data-animate="question-card"
		>
			<legend className="sr-only">{question.name}</legend>

			<div className="mb-5 flex flex-wrap items-start justify-between gap-3">
				<div className="max-w-3xl">
					<p className="section-eyebrow mb-3">
						Q-{String(index + 1).padStart(2, "0")}
					</p>
					<p className="text-lg leading-7 font-semibold text-[var(--text-primary)] sm:text-[1.2rem]">
						{question.name}
					</p>
				</div>
			</div>

			<div className="mb-3 flex items-center justify-between gap-2 text-[0.72rem] font-medium tracking-[0.18em] text-[var(--text-soft)] uppercase">
				<span>Tidak setuju</span>
				<span>Setuju</span>
			</div>

			<div className="grid grid-cols-5 gap-2 sm:gap-3">
				{scaleLabels.map((label, optionIndex) => {
					const optionValue = optionIndex + 1;
					const checked = value === optionValue;

					return (
						<label
							key={label}
							className="scale-chip relative cursor-pointer rounded-[1.15rem] border border-[var(--line)]"
							data-active={checked ? "true" : "false"}
							data-scale-chip
							style={
								{
									"--chip-accent": meta.accent,
									"--chip-surface": meta.accentSoft,
								} as CSSProperties
							}
						>
							<input
								type="radio"
								name={groupName}
								value={optionValue}
								checked={checked}
								onChange={(event) =>
									onChange(
										index,
										optionValue,
										event.currentTarget.closest("[data-scale-chip]"),
									)
								}
								className="peer sr-only"
							/>
							<span className="flex min-h-24 flex-col justify-between rounded-[1.05rem] px-3 py-3 text-left transition duration-200 peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--chip-accent)] peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-[var(--bg-base)] sm:min-h-28 sm:px-4">
								<span className="text-[1.35rem] font-semibold text-[var(--text-primary)] sm:text-[1.55rem]">
									{optionValue}
								</span>
								<span className="text-xs leading-4 font-medium text-[var(--text-muted)] sm:text-[0.82rem]">
									{label}
								</span>
							</span>
						</label>
					);
				})}
			</div>
		</fieldset>
	);
}
