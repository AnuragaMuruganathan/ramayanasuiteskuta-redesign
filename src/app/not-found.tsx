import Link from "next/link";

export default function NotFound() {
  return (
    <section className="frame-last flex min-h-[420px] flex-col items-center justify-center gap-6 bg-ivory px-[var(--gutter)] text-center">
      <span aria-hidden="true" className="size-24 rounded-full bg-gold" />
      <h1 className="h2 text-navy-deep">This page could not be found</h1>
      <Link href="/" className="btn btn-navy">
        Back to the resort
      </Link>
    </section>
  );
}
