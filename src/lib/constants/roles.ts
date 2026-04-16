export const roleOrder = [
	"The Defender",
	"The Support",
	"The Strategist",
] as const;

export type RoleName = (typeof roleOrder)[number];
export type RoleScores = Record<RoleName, number>;

type RoleMeta = {
	searchKey: "defender" | "support" | "strategist";
	codename: string;
	accent: string;
	accentSoft: string;
	summary: string;
	signature: string;
};

export const roleMeta = {
	"The Defender": {
		searchKey: "defender",
		codename: "Aegis Vanguard",
		accent: "#ff4fd8",
		accentSoft: "rgba(255, 79, 216, 0.2)",
		summary:
			"Garda depan yang bergerak cepat, melindungi tim, dan berani masuk duluan saat situasi memanas.",
		signature: "Insting protektif, aksi tegas, dan keberanian menahan tekanan.",
	},
	"The Support": {
		searchKey: "support",
		codename: "Pulse Harmonist",
		accent: "#5ffbf1",
		accentSoft: "rgba(95, 251, 241, 0.2)",
		summary:
			"Penghubung energi tim yang menjaga ritme kolaborasi, memperkuat rekan, dan membuat ide lebih mudah diterima.",
		signature: "Empati tinggi, komunikasi halus, dan stabilitas emosional tim.",
	},
	"The Strategist": {
		searchKey: "strategist",
		accent: "#ffe66d",
		accentSoft: "rgba(255, 230, 109, 0.2)",
		codename: "Signal Architect",
		summary:
			"Pengolah pola dan arah tempur yang membaca risiko, merancang langkah panjang, dan menjaga keputusan tetap logis.",
		signature: "Analisis tajam, visi jangka panjang, dan kontrol situasional.",
	},
} satisfies Record<RoleName, RoleMeta>;
