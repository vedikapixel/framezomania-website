import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
const logo = "/foundation-logo.webp";

const links = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Get Involved", href: "#get-involved" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border/60"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-4 sm:flex sm:justify-between">
        <a href="#home" className="flex min-w-0 items-center gap-3">
          <img
            src={logo}
            alt="Framezomania Foundation logo"
            width={1920}
            height={839}
            className="h-9 w-auto sm:h-10"
          />

        </a>

        <nav className="hidden items-center gap-9 sm:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={"rounded-sm text-sm tracking-wide text-foreground/80 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#donate"
            className="rounded-full bg-accent px-5 py-2 text-sm font-medium text-accent-foreground transition-transform duration-300 hover:-translate-y-0.5 hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Donate
          </a>
        </nav>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className={"shrink-0 rounded-md p-2 text-foreground sm:hidden"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-border/60 bg-background/95 backdrop-blur-md sm:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-5 py-2">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-sm text-foreground/80"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="py-3">
              <a
                href="#donate"
                onClick={() => setOpen(false)}
                className="inline-block rounded-full bg-accent px-5 py-2 text-sm font-medium text-accent-foreground"
              >
                Donate
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
