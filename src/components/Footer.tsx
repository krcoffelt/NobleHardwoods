import Link from "next/link";
import type { ReactNode } from "react";
import { business, navItems, serviceAreas, services } from "@/data/site";
import { serviceAreaPages } from "@/data/serviceAreaPages";
import { ButtonLink } from "./ButtonLink";
import { Logo } from "./Logo";

function AreaLinks() {
  return serviceAreas
    .map((city) => serviceAreaPages.find((page) => page.city === city))
    .filter((area) => area !== undefined)
    .slice(0, 8)
    .map((area) => (
      <Link key={area.href} href={area.href}>{area.city}</Link>
    ));
}

function CompanyLinks() {
  return (
    <>
      {navItems
        .filter((item) => ["Projects", "About", "Contact"].includes(item.label))
        .map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      <Link href="/service-areas">Service Areas</Link>
      <Link href="/stain-gallery">Stain Gallery</Link>
      <Link href="/blog">Blog</Link>
      <Link href="/privacy">Privacy Policy</Link>
      <Link href={business.instagram} target="_blank" rel="noreferrer">
        Instagram
      </Link>
      <Link href={business.googleBusinessProfile} target="_blank" rel="noreferrer">
        Google Business Profile
      </Link>
      <Link href={business.bbbProfile} target="_blank" rel="noreferrer">
        BBB Profile
      </Link>
    </>
  );
}

export function Footer() {
  return (
    <footer className="bg-white px-3 pb-28 pt-3 sm:pb-3">
      <div className="mx-auto max-w-[96rem] rounded-[14px] bg-noble-night px-5 pb-8 pt-10 text-white sm:px-10 sm:pt-14 lg:px-14">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_2fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-sm text-[0.95rem] leading-7 text-white/68">
              Noble Hardwoods installs, refinishes, repairs, and restores hardwood floors for
              homes across Kansas City and surrounding areas.
            </p>
            <p className="mt-4 text-sm text-white/55">{business.ownershipLabel}</p>
            <p className="mt-1 text-sm text-white/55">
              Service-area business serving the {business.area} · {business.openingHours.display}
            </p>
            <div className="mt-7 grid gap-3 sm:flex">
              <ButtonLink href="/contact">Get a free estimate</ButtonLink>
              <ButtonLink href={business.phoneHref} variant="light">
                {business.phone}
              </ButtonLink>
            </div>
          </div>

          <div className="grid divide-y divide-white/10 border-y border-white/10 sm:hidden">
            <FooterDetails title="Services">
              {services.map((service) => (
                <Link key={service.href} href={service.href}>
                  {service.title}
                </Link>
              ))}
            </FooterDetails>
            <FooterDetails title="Service Areas">
              <AreaLinks />
            </FooterDetails>
            <FooterDetails title="Company">
              <CompanyLinks />
            </FooterDetails>
          </div>

          <div className="hidden gap-10 sm:grid sm:grid-cols-3">
            <FooterGroup title="Services">
              {services.map((service) => (
                <Link key={service.href} href={service.href}>
                  {service.title}
                </Link>
              ))}
            </FooterGroup>
            <FooterGroup title="Service Areas">
              <AreaLinks />
            </FooterGroup>
            <FooterGroup title="Company">
              <CompanyLinks />
            </FooterGroup>
          </div>
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2">
          <Link
            href={business.emailHref}
            data-track="email_click"
            className="flex items-center justify-between gap-4 bg-noble-night px-5 py-5 transition hover:bg-noble-night-2"
          >
            <span className="text-sm text-white/55">Email</span>
            <span className="break-all text-[0.95rem] font-medium">{business.email}</span>
          </Link>
          <Link
            href={business.phoneHref}
            data-track="phone_click"
            className="flex items-center justify-between gap-4 bg-noble-night px-5 py-5 transition hover:bg-noble-night-2"
          >
            <span className="text-sm text-white/55">Phone</span>
            <span className="text-[0.95rem] font-medium">{business.phone}</span>
          </Link>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/52 sm:flex-row sm:justify-between">
          <p>Copyright {new Date().getFullYear()} Noble Hardwoods. All rights reserved.</p>
          <p>
            Website created by{" "}
            <a
              href="https://hometownkc.agency/case-studies/noble-hardwoods"
              target="_blank"
              rel="noopener"
              className="font-semibold text-white transition hover:text-noble-tiger"
            >
              Hometown Marketing Agency
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterDetails({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="group py-1">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between text-base font-medium text-white">
        {title}
        <span className="text-xl font-normal text-noble-tiger transition group-open:rotate-45" aria-hidden="true">
          +
        </span>
      </summary>
      <div className="grid gap-3 pb-5 text-sm text-white/68 [&_a]:py-1 [&_a]:transition [&_a:hover]:text-white">
        {children}
      </div>
    </details>
  );
}

function FooterGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-base font-medium text-white">{title}</h2>
      <div className="mt-4 grid gap-2.5 text-sm text-white/62 [&_a]:transition [&_a:hover]:text-white">
        {children}
      </div>
    </div>
  );
}
