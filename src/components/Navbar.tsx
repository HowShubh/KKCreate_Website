"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_LINKS } from "@/lib/content";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-canvas/85 backdrop-blur-md">
      <nav className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="shrink-0" onClick={() => setOpen(false)}>
          <Logo priority />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`text-sm font-medium transition-colors hover:text-saffron ${
                      active ? "text-saffron" : "text-content-soft"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <ThemeToggle />
          <Link
            href="/catalog"
            className="cta-shine rounded-none bg-action px-5 py-2 text-sm font-semibold text-on-action transition-colors hover:bg-action-hover"
          >
            Explore Courses
          </Link>
        </div>

        {/* The CTA rides in the bar itself so it stays reachable without
            opening the menu; the theme toggle moves inside the menu. */}
        <div className="flex items-center gap-2 md:hidden">
          <Link
            href="/catalog"
            onClick={() => setOpen(false)}
            className="cta-shine shrink-0 rounded-none bg-action px-4 py-2 text-xs font-semibold text-on-action transition-colors hover:bg-action-hover"
          >
            Explore Courses
          </Link>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-none text-content"
          >
            <div className="space-y-1.5">
              <span
                className={`block h-0.5 w-6 bg-content transition-transform ${
                  open ? "translate-y-2 rotate-45" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-6 bg-content transition-opacity ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-6 bg-content transition-transform ${
                  open ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-hairline bg-canvas md:hidden">
          <ul className="container-page flex flex-col py-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base font-medium text-content-soft"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            {/* Explore Courses lives in the bar now, so it isn't repeated here. */}
            <li className="mt-1 border-t border-hairline">
              <ThemeToggle withLabel />
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
