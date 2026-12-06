import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light" | "dark";
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = ""
}: ButtonLinkProps) {
  const variants = {
    primary:
      "bg-noble-tiger text-noble-ink hover:bg-noble-tiger-light focus-visible:outline-noble-tiger",
    secondary:
      "border border-noble-ink/10 bg-noble-mist text-noble-ink hover:bg-cream-200 focus-visible:outline-noble-ink",
    light:
      "border border-white/25 bg-white/5 text-white hover:border-white hover:bg-white hover:text-noble-ink focus-visible:outline-white",
    dark: "bg-noble-night text-white hover:bg-noble-night-2 focus-visible:outline-noble-night"
  };
  const trackingEvent = href.startsWith("tel:")
    ? "phone_click"
    : href.startsWith("mailto:")
      ? "email_click"
      : href === "/contact"
        ? "quote_cta_click"
        : undefined;

  return (
    <Link
      href={href}
      data-track={trackingEvent}
      className={`inline-flex min-h-[3.25rem] items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 text-[0.95rem] font-semibold transition duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
