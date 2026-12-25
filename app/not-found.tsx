import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell py-20">
      <p className="kicker">404</p>
      <h1 className="display mt-3 text-4xl text-white">Page not found</h1>
      <p className="mt-4 text-[#a8b0ba]">That drop or page is not on the roster.</p>
      <Link href="/drops" className="btn btn-primary mt-6">
        Back to all drops
      </Link>
    </main>
  );
}
