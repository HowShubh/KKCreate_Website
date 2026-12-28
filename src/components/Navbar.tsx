"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV_ITEMS, type NavLink, type NavMenu } from "@/lib/content";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";

const PAGES = NAV_ITEMS.filter((i): i is NavLink => "href" in i);
const MENUS = NAV_ITEMS.filter((i): i is NavMenu => "links" in i);

function isActive(pathname: string, href: string) {
  return href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="enter-nav sticky top-0 z-50 border-b border-hairline bg-canvas/85 backdrop-blur-md">
      <nav className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="shrink-0" onClick={() => setOpen(false)}>
          <Logo priority />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7">
            {PAGES.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`whitespace-nowrap text-sm font-medium transition-colors hover:text-saffron ${
                    isActive(pathname, link.href)
                      ? "text-saffron"
                      : "text-content-soft"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <ThemeToggle />
          <Link
            href="/catalog"
            className="cta-shine rounded-full bg-saffron px-5 py-2 text-sm font-semibold text-paper transition-colors hover:bg-saffron-dark"
          >
            Explore Courses
          </Link>
          {MENUS.map((menu) => (
            <DesktopMenu key={menu.label} menu={menu} pathname={pathname} />
          ))}
        </div>

        {/* The CTA rides in the bar itself so it stays reachable without
            opening the menu; the theme toggle moves inside the menu. */}
        <div className="flex items-center gap-2 md:hidden">
          <Link
            href="/catalog"
            onClick={() => setOpen(false)}
            className="cta-shine shrink-0 rounded-full bg-saffron px-4 py-2 text-xs font-semibold text-paper transition-colors hover:bg-saffron-dark"
          >
            Explore Courses
          </Link>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="group flex h-10 w-10 items-center justify-center rounded-lg text-content"
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-hairline bg-canvas md:hidden">
          <ul className="container-page flex flex-col py-3">
            {PAGES.map((link) => (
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
            {MENUS.map((menu) => (
              <li key={menu.label} className="-mx-3 py-2">
                <MenuLinks
                  menu={menu}
                  pathname={pathname}
                  onNavigate={() => setOpen(false)}
                />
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

/** Opens on hover with a mouse, and on click for touch and keyboard. */
function DesktopMenu({ menu, pathname }: { menu: NavMenu; pathname: string }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const hovering = useRef(false);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (rootRef.current?.contains(document.activeElement)) {
        buttonRef.current?.focus();
      }
      setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const active = menu.links.some((link) => isActive(pathname, link.href));

  return (
    <div
      ref={rootRef}
      className="relative"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        hovering.current = true;
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        hovering.current = false;
        setOpen(false);
      }}
      onBlur={(e) => {
        if (!hovering.current && !e.currentTarget.contains(e.relatedTarget)) {
          setOpen(false);
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-label={`${menu.label} menu`}
        aria-expanded={open}
        // Hover has already opened it, so a mouse click must not shut it again.
        onClick={() => setOpen((v) => hovering.current || !v)}
        className={`group flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:text-saffron ${
          active || open ? "text-saffron" : "text-content"
        }`}
      >
        <MenuIcon open={open} />
      </button>

      {open && (
        // Padding, not margin, so the pointer never leaves the menu on its way down.
        <div className="absolute right-0 top-full pt-3">
          <div className="w-[22rem] rounded-2xl border border-hairline bg-card p-2 shadow-xl shadow-ink/15">
            <MenuLinks
              menu={menu}
              pathname={pathname}
              onNavigate={() => setOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}

/** The rows inside the three-line menu, shared by desktop and phone. */
function MenuLinks({
  menu,
  pathname,
  onNavigate,
}: {
  menu: NavMenu;
  pathname: string;
  onNavigate: () => void;
}) {
  return (
    <ul>
      {menu.links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            onClick={onNavigate}
            className="group/row block rounded-xl px-3 py-3 transition-colors hover:bg-content/5"
          >
            <span className="flex items-center justify-between gap-3">
              <span
                className={`text-base font-semibold transition-colors group-hover/row:text-saffron ${
                  isActive(pathname, link.href) ? "text-saffron" : "text-content"
                }`}
              >
                {link.label}
              </span>
              {link.comingSoon && (
                <span className="shrink-0 rounded-full border border-saffron/40 px-2 py-0.5 text-[11px] font-medium text-saffron">
                  Coming soon
                </span>
              )}
            </span>
            {link.description && (
              <span className="mt-0.5 block text-[13px] text-content-soft">
                {link.description}
              </span>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/**
 * Three lines of uneven length, the middle one ending in a record dot. Hover
 * evens the lines out; opening crosses the outer two into a close mark.
 */
function MenuIcon({ open }: { open: boolean }) {
  const line =
    "absolute left-0 h-0.5 rounded-full bg-current transition-all duration-300 ease-out motion-reduce:transition-none";
  return (
    <span aria-hidden className="relative block h-[18px] w-6">
      <span
        className={`${line} top-0 w-6 ${open ? "translate-y-2 rotate-45" : ""}`}
      />
      <span
        className={`${line} top-2 ${open ? "w-0 opacity-0" : "w-3.5"}`}
      />
      <span
        className={`absolute right-0 top-1.5 h-1.5 w-1.5 rounded-full bg-saffron transition-transform duration-300 motion-reduce:transition-none ${
          open ? "scale-0" : "group-hover:scale-125"
        }`}
      />
      <span
        className={`${line} top-4 ${
          open ? "w-6 -translate-y-2 -rotate-45" : "w-[18px] group-hover:w-6"
        }`}
      />
    </span>
  );
}
