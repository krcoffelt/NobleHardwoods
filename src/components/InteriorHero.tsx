import Image from "next/image";
import { ButtonLink } from "./ButtonLink";
import { business } from "@/data/site";

type InteriorHeroProps = {
  eyebrow: string;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  ctaHref?: string;
  ctaLabel?: string;
  proof?: {
    value: string;
    label: string;
    note?: string;
  };
};

export function InteriorHero({
  eyebrow,
  title,
  text,
  image,
  imageAlt,
  ctaHref = "/contact",
  ctaLabel = "Get a free estimate",
  proof
}: InteriorHeroProps) {
  return (
    <section data-placement="hero" className="bg-noble-night px-3 pb-3 text-white">
      <div className="mx-auto grid max-w-[96rem] gap-6 lg:min-h-[36rem] lg:grid-cols-[0.92fr_1fr]">
        <div className="hero-enter-copy flex min-w-0 flex-col justify-center px-2 pb-6 pt-10 sm:px-8 sm:pt-14 lg:py-16 lg:pl-11">
          <p className="max-w-full text-sm font-medium text-white/60">{eyebrow}</p>
          <h1 className="mt-4 max-w-3xl text-[2.4rem] font-medium leading-[1.1] tracking-[-0.03em] min-[390px]:text-[2.65rem] sm:text-[3.25rem] lg:text-[3.5rem]">
            {title}
          </h1>
          <p className="mt-5 max-w-xl text-[1.05rem] leading-[1.6] text-white/70 sm:text-lg">{text}</p>
          {proof ? (
            <dl className="mt-7 flex max-w-md items-center gap-4 border-y border-white/12 py-4">
              <div className="shrink-0 border-r border-white/12 pr-4">
                <dt className="sr-only">Completed project count</dt>
                <dd className="text-3xl font-medium tabular-nums tracking-[-0.04em] text-noble-tiger sm:text-4xl">
                  {proof.value}
                </dd>
              </div>
              <div>
                <dt className="sr-only">Local experience</dt>
                <dd className="max-w-[15rem] text-sm font-medium leading-5 text-white/80">{proof.label}</dd>
                {proof.note ? (
                  <dd className="mt-1 text-xs leading-4 text-white/55">{proof.note}</dd>
                ) : null}
              </div>
            </dl>
          ) : null}
          <div className="mt-8 flex max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:items-center">
            <ButtonLink href={ctaHref} className="w-full sm:w-auto">
              {ctaLabel}
            </ButtonLink>
            <ButtonLink href={business.phoneHref} variant="light" className="hidden sm:inline-flex">
              Call {business.phone}
            </ButtonLink>
          </div>
        </div>

        <div className="hero-enter-media relative min-h-[18rem] overflow-hidden rounded-[14px] bg-noble-night-2 sm:min-h-[24rem] lg:min-h-0">
          <Image
            src={image}
            alt={imageAlt}
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 50vw, 100vw"
            priority
          />
        </div>
      </div>
    </section>
  );
}
