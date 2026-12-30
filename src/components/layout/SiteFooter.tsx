
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="mt-auto bg-primary text-white">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-10 border-b border-white/20 pb-10 sm:grid-cols-2">
          <div className="max-w-md">
            <Link
              href="/"
              className="text-2xl font-bold tracking-tight"
            >
              dev<span className="text-[#F47A55]">journal.</span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-7 text-white/75">
              A space for learning, building, experimenting and
              sharing the journey through technology.
            </p>
          </div>

          <div className="sm:justify-self-end">
            <h2 className="text-sm font-bold uppercase tracking-widest text-white/60">
              Explore
            </h2>

            <nav
              aria-label="Footer navigation"
              className="mt-4 flex flex-col gap-3 text-sm"
            >
              <Link href="/blog" className="hover:text-[#F47A55]">
                Journal
              </Link>
              <Link href="/tags" className="hover:text-[#F47A55]">
                Topics
              </Link>
              <Link href="/about" className="hover:text-[#F47A55]">
                About
              </Link>
              <Link href="/contact" className="hover:text-[#F47A55]">
                Contact
              </Link>
            </nav>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-6 text-xs text-white/60 sm:flex-row">
          <p>
            © 2026 Dev Journal. All rights reserved.
          </p>
          <p>Designed with curiosity and built with Next.js.</p>
        </div>
      </div>
    </footer>
  );
}
