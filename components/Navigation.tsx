"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

export default function Navigation() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <nav aria-label="Main navigation" className="w-full bg-background">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-4 py-4 sm:gap-6 sm:px-6 lg:px-8">
        {/* Logo (links home) and banner */}
        <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
          <Link href="/" className="shrink-0">
            <Image
              src="/images/purslanequeenlogo.png"
              alt="Purslane Queen home"
              width={450}
              height={299}
              priority
              unoptimized
              className="h-auto w-24 sm:w-32 lg:w-40"
            />
          </Link>
          <Image
            src="/images/purslanequeenbanner.jpg"
            alt=""
            width={1200}
            height={450}
            priority
            unoptimized
            className="h-auto w-full min-w-0 max-w-[480px] rounded"
          />
        </div>

        {/* Desktop Links */}
        <div className="hidden shrink-0 items-center gap-5 md:flex lg:gap-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`font-montserrat text-sm font-medium tracking-wide transition-all duration-200 ${
                isActive(item.href)
                  ? "text-accent underline decoration-accent decoration-[1px]"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-[5px] md:hidden"
        >
          <span
            className={`block h-[2px] w-6 bg-foreground transition-all duration-200 ${
              mobileOpen ? "translate-y-[5px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-[2px] w-6 bg-foreground transition-all duration-200 ${
              mobileOpen ? "-translate-y-[5px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Slide-Down Panel */}
      <div
        className={`overflow-hidden transition-all duration-200 md:hidden ${
          mobileOpen ? "max-h-[300px]" : "max-h-0"
        }`}
      >
        <div className="flex flex-col gap-1 border-t border-border px-6 pb-5 pt-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`font-montserrat text-sm font-medium tracking-wide py-2 transition-colors duration-200 ${
                isActive(item.href)
                  ? "text-accent"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
