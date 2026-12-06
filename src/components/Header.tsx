"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { business, navItems } from "@/data/site";
import { ButtonLink } from "./ButtonLink";
import { Logo } from "./Logo";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isZeraPage = pathname === business.zeraServicesHref;

  return (
    <header className="sticky top-0 z-50 bg-noble-night text-white">
      <div className="mx-auto flex h-[4.5rem] max-w-[80rem] items-center justify-between gap-6 px-5 sm:h-20 sm:px-6 lg:px-8">
        <Logo />

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={`text-[0.95rem] font-medium transition duration-200 hover:text-white ${
                pathname === item.href ? "text-white underline decoration-noble-tiger decoration-2 underline-offset-8" : "text-white/72"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 xl:flex">
          <a
            href={isZeraPage ? business.zeraPhoneHref : business.phoneHref}
            data-track="phone_click"
            className="whitespace-nowrap text-[0.95rem] font-medium text-white/72 transition hover:text-white"
          >
            {isZeraPage ? business.zeraPhone : business.phone}
          </a>
          <ButtonLink
            href={isZeraPage ? business.zeraPhoneHref : "/contact"}
            className="min-h-11 pl-5 pr-1.5"
          >
            {isZeraPage ? "Call Zera" : "Get a free estimate"}
            <span className="ml-2 grid size-8 place-items-center rounded-full bg-noble-night text-white" aria-hidden="true">
              <svg viewBox="0 0 16 16" className="size-3.5"><path d="M4 12L12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
            </span>
          </ButtonLink>
        </div>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white lg:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation"
          onClick={() => setIsOpen((value) => !value)}
        >
          <span aria-hidden="true" className="grid gap-1.5">
            <span className="block h-[1.5px] w-5 bg-white" />
            <span className="block h-[1.5px] w-5 bg-white" />
          </span>
        </button>
      </div>

      {isOpen ? (
        <div id="mobile-menu" className="border-t border-white/10 bg-noble-night lg:hidden">
          <nav className="mx-auto grid max-w-sm gap-1 px-5 py-5" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={`rounded-xl px-3 py-3 text-lg font-medium transition hover:bg-white/5 ${
                  pathname === item.href ? "bg-white/5 text-white" : "text-white/80"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-3">
              <ButtonLink
                href={isZeraPage ? business.zeraPhoneHref : business.phoneHref}
                variant="light"
              >
                {isZeraPage ? "Call Zera" : "Call now"}
              </ButtonLink>
              <ButtonLink href={isZeraPage ? "/" : "/contact"}>
                {isZeraPage ? "Noble home" : "Free estimate"}
              </ButtonLink>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
