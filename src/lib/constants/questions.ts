import type { RoleName } from "./roles";

export type RoleQuestion = {
	name: string;
	category: RoleName;
};

export const questions = [
	{
		name: "Saya lebih suka langsung bertindak daripada terlalu lama berdiskusi",
		category: "The Defender",
	},
	{
		name: "Saya merasa bertanggung jawab untuk melindungi tim dari kegagalan",
		category: "The Defender",
	},
	{
		name: "Saya tidak keberatan mencoba cara yang belum pasti berhasil",
		category: "The Defender",
	},

	{
		name: "Saya sering melihat pola atau risiko yang tidak disadari orang lain",
		category: "The Strategist",
	},
	{
		name: "Saya butuh data atau alasan yang logis sebelum mengambil keputusan",
		category: "The Strategist",
	},
	{
		name: "Saya lebih suka memetakan langkah jangka panjang daripada solusi instan",
		category: "The Strategist",
	},

	{
		name: "Saya senang membantu rekan tim agar ide mereka lebih mudah diterima",
		category: "The Support",
	},
	{
		name: "Menjaga keharmonisan tim lebih penting bagi saya daripada menang sendiri",
		category: "The Support",
	},
	{
		name: "Saya sering menjadi jembatan komunikasi saat tim sedang berselisih",
		category: "The Support",
	},

	{
		name: "Jika ada tugas sulit saya akan menjadi orang pertama yang mengajukan diri",
		category: "The Defender",
	},
	{
		name: "Saya merasa aman jika segala sesuatu sudah direncanakan secara terstruktur",
		category: "The Strategist",
	},
	{
		name: "Saya merasa puas ketika bisa membantu orang lain mengeluarkan potensi terbaiknya",
		category: "The Support",
	},

	{
		name: "Saya berani mengambil risiko besar selama itu demi keamanan anggota tim",
		category: "The Defender",
	},
	{
		name: "Saya cenderung menganalisis situasi dari berbagai sudut pandang sebelum bicara",
		category: "The Strategist",
	},
	{
		name: "Saya adalah orang yang menyatukan berbagai pendapat berbeda dalam tim",
		category: "The Support",
	},
] satisfies readonly RoleQuestion[];
