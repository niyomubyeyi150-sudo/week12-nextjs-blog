
import Link from "next/link";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Journal", href: "/blog" },
  { label: "Topics", href: "/tags" },
  { label: "About", href: "/about" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-outline/70 bg-surface/95 backdrop-blur-md">
      <div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          aria-label="Dev Journal home"
          className="group flex shrink-0 items-center gap-2"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-sm font-bold tracking-tight text-white transition-transform group-hover:-rotate-6">
            DJ
          </span>

          <span className="text-lg font-bold tracking-tight text-primary sm:text-xl">
            dev<span className="text-secondary">journal.</span>
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="flex items-center gap-3 sm:gap-5 lg:gap-8"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs font-semibold text-foreground/75 transition-colors hover:text-secondary sm:text-sm"
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="/contact"
            className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-primary-container hover:shadow-md sm:inline-flex"
          >
           Let&apos;s talk <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
