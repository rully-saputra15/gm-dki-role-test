import { questions } from "../constants/questions";
import {
	type RoleName,
	type RoleScores,
	roleMeta,
	roleOrder,
} from "../constants/roles";

export type ResultSearch = {
	defender: number;
	support: number;
	strategist: number;
};

export type RoleBreakdown = {
	role: RoleName;
	score: number;
	maxScore: number;
	sharePercent: number;
	potentialPercent: number;
};

export const roleMaximums = roleOrder.reduce((accumulator, role) => {
	accumulator[role] =
		questions.filter((question) => question.category === role).length * 5;
	return accumulator;
}, {} as RoleScores);

export function createEmptyAnswers() {
	return questions.map(() => 0);
}

export function createEmptyScores(): RoleScores {
	return {
		"The Defender": 0,
		"The Support": 0,
		"The Strategist": 0,
	};
}

export function hasCompletedAnswers(answers: number[]) {
	return (
		answers.length === questions.length &&
		answers.every((answer) => answer >= 1 && answer <= 5)
	);
}

export function calculateRoleScores(answers: number[]) {
	return questions.reduce((scores, question, index) => {
		const value = clampScaleValue(answers[index] ?? 0);

		if (value > 0) {
			scores[question.category] += value;
		}

		return scores;
	}, createEmptyScores());
}

export function getRankedRoles(scores: RoleScores) {
	return [...roleOrder].sort(
		(left, right) =>
			scores[right] - scores[left] ||
			roleOrder.indexOf(left) - roleOrder.indexOf(right),
	);
}

export function getRoleBreakdown(scores: RoleScores): RoleBreakdown[] {
	const totalScore = getTotalScore(scores);

	return roleOrder.map((role) => {
		const score = scores[role];
		const maxScore = roleMaximums[role];

		return {
			role,
			score,
			maxScore,
			sharePercent:
				totalScore === 0 ? 0 : roundToOneDecimal((score / totalScore) * 100),
			potentialPercent:
				maxScore === 0 ? 0 : roundToOneDecimal((score / maxScore) * 100),
		};
	});
}

export function getRoleResult(scores: RoleScores) {
	const rankedRoles = getRankedRoles(scores);

	return {
		scores,
		rankedRoles,
		primaryRole: rankedRoles[0],
		secondaryRole: rankedRoles[1],
		totalScore: getTotalScore(scores),
		breakdown: getRoleBreakdown(scores),
	};
}

export function encodeResultSearch(scores: RoleScores): ResultSearch {
	return roleOrder.reduce(
		(search, role) => {
			search[roleMeta[role].searchKey] = scores[role];
			return search;
		},
		{
			defender: 0,
			support: 0,
			strategist: 0,
		} satisfies ResultSearch,
	);
}

export function decodeResultSearch(
	search: Partial<Record<keyof ResultSearch, unknown>>,
): RoleScores {
	return {
		"The Defender": parseSearchScore(
			search.defender,
			roleMaximums["The Defender"],
		),
		"The Support": parseSearchScore(
			search.support,
			roleMaximums["The Support"],
		),
		"The Strategist": parseSearchScore(
			search.strategist,
			roleMaximums["The Strategist"],
		),
	};
}

export function hasAnyResult(scores: RoleScores) {
	return getTotalScore(scores) > 0;
}

function clampScaleValue(value: number) {
	if (!Number.isFinite(value)) {
		return 0;
	}

	return Math.min(5, Math.max(0, Math.round(value)));
}

function parseSearchScore(value: unknown, maxScore: number) {
	const numeric = Number(value);

	if (!Number.isFinite(numeric)) {
		return 0;
	}

	return Math.min(maxScore, Math.max(0, Math.round(numeric)));
}

function getTotalScore(scores: RoleScores) {
	return roleOrder.reduce((total, role) => total + scores[role], 0);
}

function roundToOneDecimal(value: number) {
	return Math.round(value * 10) / 10;
}
