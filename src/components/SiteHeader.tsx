import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "#mission", label: "Mission" },
  { href: "#plan", label: "The Plan" },
  { href: "#help", label: "Ways to Help" },
  { href: "#join", label: "Join" },
];

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-5 md:px-10">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/brand/logo.jpg"
            alt="LIGHTBRIDGE"
            width={48}
            height={48}
            className="h-12 w-12 rounded-full object-cover ring-1 ring-white/40"
            priority
          />
          <div className="leading-tight">
            <div className="text-[0.72rem] font-semibold tracking-[0.28em] text-[var(--teal)]">
              LIGHTBRIDGE
            </div>
            <div className="text-[0.68rem] tracking-[0.18em] text-[var(--gold)]">
              CHARITY FOUNDATION
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium tracking-wide text-[var(--teal)]/80 transition hover:text-[var(--teal)]"
            >
              {link.label}
            </a>
          ))}
          <a href="#join" className="btn btn-primary text-xs">
            Join us
          </a>
        </nav>

        <a href="#join" className="btn btn-primary text-xs md:hidden">
          Join
        </a>
      </div>
    </header>
  );
}
