"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { business } from "@/data/site";

export function MobileStickyCTA() {
  const pathname = usePathname();
  const [hasPassedHero, setHasPassedHero] = useState(false);
  const isZeraPage = pathname === business.zeraServicesHref;
  const isHomePage = pathname === "/";
  const isContactPage = pathname === "/contact";
  const quoteHref = isHomePage
    ? "#quote"
    : isContactPage
      ? "#quote-request-form"
      : "/contact";
  const quoteLabel = isContactPage ? "Start form" : "Free estimate";

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".page-shell > section");

    if (!hero) {
      setHasPassedHero(true);
      return;
    }

    const updateVisibility = (bottom: number) => {
      setHasPassedHero(bottom <= 0);
    };

    updateVisibility(hero.getBoundingClientRect().bottom);

    const observer = new IntersectionObserver(
      ([entry]) => updateVisibility(entry.boundingClientRect.bottom),
      { threshold: 0 }
    );

    observer.observe(hero);

    return () => observer.disconnect();
  }, [pathname]);

  return (
    <div
      data-placement="mobile_sticky"
      aria-hidden={!hasPassedHero}
      className={`fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-50 rounded-full bg-noble-night/95 p-1.5 shadow-[0_18px_40px_-12px_rgba(16,16,20,0.55)] backdrop-blur-xl transition duration-300 ease-out motion-reduce:transition-none sm:hidden ${
        hasPassedHero
          ? "visible translate-y-0 opacity-100"
          : "invisible translate-y-[140%] opacity-0"
      }`}
    >
      <div className="grid grid-cols-[1fr_1.3fr] gap-1.5">
        <a
          href={isZeraPage ? business.zeraPhoneHref : business.phoneHref}
          data-track="phone_click"
          tabIndex={hasPassedHero ? undefined : -1}
          className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/20 px-4 text-[0.95rem] font-semibold text-white"
        >
          {isZeraPage ? "Call Zera" : "Call now"}
        </a>
        <Link
          href={isZeraPage ? "/" : quoteHref}
          tabIndex={hasPassedHero ? undefined : -1}
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-noble-tiger px-4 text-[0.95rem] font-semibold text-noble-ink"
        >
          {isZeraPage ? "Noble Hardwoods" : quoteLabel}
        </Link>
      </div>
    </div>
  );
}
