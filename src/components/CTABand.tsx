import { business } from "@/data/site";
import { ButtonLink } from "./ButtonLink";

type CTABandProps = {
  title?: string;
  text?: string;
};

export function CTABand({
  title = "Let's bring your vision to life.",
  text = "Send a few details about your project and the Noble Hardwoods team will follow up."
}: CTABandProps) {
  return (
    <section className="bg-white px-3 py-3">
      <div className="mx-auto grid max-w-[96rem] gap-8 rounded-[14px] bg-noble-night px-6 py-12 text-white sm:px-10 sm:py-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:px-14">
        <div className="max-w-2xl" data-reveal>
          <p className="text-sm font-medium text-white/60">Free in-home estimates</p>
          <h2 className="mt-4 text-[2.25rem] font-medium leading-[1.1] tracking-[-0.03em] sm:text-5xl">
            {title}
          </h2>
          <p className="mt-5 max-w-md text-base leading-7 text-white/70">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:justify-end" data-reveal>
          <ButtonLink href="/contact" className="w-full sm:w-auto">
            Get a free estimate
          </ButtonLink>
          <ButtonLink href={business.phoneHref} variant="light" className="w-full sm:w-auto">
            Call {business.phone}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
