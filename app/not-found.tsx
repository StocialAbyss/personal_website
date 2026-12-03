import Link from "next/link";
import Arrow from "@/components/Arrow";

export const metadata = { title: "Page not found — Daryl Lai" };

export default function NotFound() {
  return (
    <main className="shell flex min-h-[70vh] flex-col justify-center pt-32 pb-20">
      <h1 className="section-title max-w-3xl">Nothing at this address.</h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed muted">
        The link may be old, or the page may have moved. Try one of these instead.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Link href="/#projects" className="inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3.5 font-bold text-canvas hover:opacity-85 transition-opacity">
          Projects <Arrow />
        </Link>
        <Link href="/lens#collections" className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 font-bold hover:bg-fg hover:text-canvas transition-colors">
          Photo collections <Arrow />
        </Link>
      </div>
    </main>
  );
}
