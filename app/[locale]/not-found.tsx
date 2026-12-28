import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-6 text-center">
      <p className="text-[11px] uppercase tracking-[0.35em] text-[#c89b3c]">
        404
      </p>
      <h1 className="mt-6 font-[family-name:var(--font-display)] text-5xl font-bold text-white">
        Page not found
      </h1>
      <p className="mt-4 text-base text-[#a3a19a]">
        That link doesn&apos;t exist, but the studio is open.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex items-center rounded-sm bg-[#c89b3c] px-6 py-3 text-xs font-bold uppercase tracking-widest text-black hover:bg-[#f5a623]"
      >
        Back to home
      </Link>
    </section>
  );
}