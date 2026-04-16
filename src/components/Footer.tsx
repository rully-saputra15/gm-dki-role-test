export default function Footer() {
	const year = new Date().getFullYear();

	return (
		<footer className="mt-20 border-t border-white/8 px-4 pb-14 pt-10 text-[var(--text-muted)]">
			<div className="page-shell flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
				<p className="m-0 text-sm">&copy; {year} Role scan interface active.</p>
			</div>
		</footer>
	);
}
