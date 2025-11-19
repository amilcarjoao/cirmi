"use client";
import Link from "next/link";
import Image from "next/image";
import type { Route } from "next";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

// Navigation links. Temporarily hiding ACTUALITÉS and PUBLICATIONS until content is ready.
const links = [
  { href: "/le-cabinet", label: "LE CABINET", type: "route" as const },
  { href: "/equipe", label: "ÉQUIPE", type: "route" as const },
  // EXPERTISES: always navigate back to home with anchor
  { href: "/#expertises-details", label: "EXPERTISES", type: "route" as const },
  { href: "/formations", label: "FORMATIONS", type: "route" as const },
  // { href: "#actualites", label: "ACTUALITÉS", type: "hash" as const },
  // { href: "/publications", label: "PUBLICATIONS", type: "route" as const },
  { href: "/contact", label: "CONTACT", type: "route" as const },
] as const;

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [currentHash, setCurrentHash] = useState("");

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    // hash tracking for anchor links
    function onHashChange() {
      setCurrentHash(window.location.hash || "");
    }
    onHashChange();
    window.addEventListener("hashchange", onHashChange);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link href="/" className="brand" aria-label="Accueil CIRMI">
          <Image
            src="/images/cirmi_transparent.png"
            alt="CIRMI"
            width={140}
            height={48}
            priority
            sizes="(min-width: 768px) 140px, 120px"
            style={{ height: 48, width: "auto" }}
          />
        </Link>

        {/* Desktop nav */}
        <div className="navlinks desktop" role="navigation" aria-label="Navigation principale">
          {links.map((l) => {
            const isRoute = l.type === "route";
            const href = l.href;
            const isActive = isRoute
              ? (pathname === href || pathname === (href as string).split("#")[0])
              : (pathname === "/" && currentHash === href);

            return isRoute ? (
              <Link key={href} href={href as Route} className={isActive ? "active" : ""}>
                {l.label}
              </Link>
            ) : (
              <a key={href} href={href} className={isActive ? "active" : ""}>{l.label}</a>
            );
          })}
        </div>

        {/* Burger button (mobile-first) */}
        <button
          type="button"
          className="burger"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`burger-bar ${open ? "open" : ""}`}></span>
          <span className={`burger-bar ${open ? "open" : ""}`}></span>
          <span className={`burger-bar ${open ? "open" : ""}`}></span>
        </button>
      </div>

      {/* Mobile overlay menu */}
      <div
        className={`nav-backdrop ${open ? "open" : ""}`}
        aria-hidden={!open}
        onClick={() => setOpen(false)}
      />
      <div id="mobile-menu" className={`mobile-nav ${open ? "open" : ""}`} aria-hidden={!open}>
        <div className="mobile-nav-inner" role="navigation" aria-label="Navigation principale mobile">
          {links.map((l) => (
            l.type === "route" ? (
              <Link
                key={l.href}
                href={l.href as Route}
                onClick={() => setOpen(false)}
                className={(pathname === l.href || pathname === (l.href as string).split("#")[0]) ? "active" : ""}
              >
                {l.label}
              </Link>
            ) : (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={pathname === "/" && currentHash === l.href ? "active" : ""}
              >
                {l.label}
              </a>
            )
          ))}
        </div>
      </div>
    </nav>
  );
}
