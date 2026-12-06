"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export type ServiceAccordionItem = {
  title: string;
  href: string;
  icon: string;
  image: string;
  imageAlt: string;
  text: string;
  extraLink?: { label: string; href: string };
};

export function ServiceAccordion({ items }: { items: ServiceAccordionItem[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="mt-12 grid gap-8 lg:mt-14 lg:grid-cols-2 lg:gap-14">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-cream-200 lg:aspect-auto lg:min-h-[32rem]">
        {items.map((item, index) => (
          <Image
            key={item.href}
            src={item.image}
            alt={index === active ? item.imageAlt : ""}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className={`object-cover transition-opacity duration-500 ${index === active ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>

      <ul className="divide-y divide-noble-ink/10 border-b border-noble-ink/10 self-start">
        {items.map((item, index) => {
          const isOpen = index === active;
          return (
            <li key={item.href}>
              <h3>
                <button
                  type="button"
                  className="flex w-full items-center gap-4 py-5 text-left text-xl font-medium tracking-[-0.015em] text-noble-ink"
                  aria-expanded={isOpen}
                  aria-controls={`service-panel-${index}`}
                  onClick={() => setActive(index)}
                >
                  <Image src={item.icon} alt="" width={40} height={40} className="size-10 shrink-0 rounded-md" />
                  {item.title}
                  <span
                    className={`ml-auto text-2xl font-light leading-none transition ${isOpen ? "rotate-45" : ""}`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>
              </h3>
              <div id={`service-panel-${index}`} hidden={!isOpen} className="pb-6 pl-14 pr-8">
                <p className="text-[1.05rem] leading-[1.6] text-noble-slate">{item.text}</p>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] font-semibold">
                  <Link href={item.href} className="border-b border-current pb-0.5 text-noble-ink hover:text-noble-orange">
                    {item.title} in Kansas City
                  </Link>
                  {item.extraLink ? (
                    <Link
                      href={item.extraLink.href}
                      className="border-b border-current pb-0.5 text-noble-ink hover:text-noble-orange"
                    >
                      {item.extraLink.label}
                    </Link>
                  ) : null}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
