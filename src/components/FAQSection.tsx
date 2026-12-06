import { JsonLd } from "./JsonLd";
import { ButtonLink } from "./ButtonLink";
import type { FAQ } from "@/data/launch";

type FAQSectionProps = {
  eyebrow?: string;
  title?: string;
  faqs: FAQ[];
  className?: string;
};

export function FAQSection({
  eyebrow = "FAQs",
  title = "Hardwood flooring questions",
  faqs,
  className = "bg-white"
}: FAQSectionProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };

  return (
    <section className={`${className} py-16 sm:py-24`}>
      <JsonLd data={schema} />
      <div className="mx-auto grid max-w-[80rem] gap-10 px-5 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14 lg:px-8">
        <div>
          <p className="text-sm font-semibold text-noble-orange">{eyebrow}</p>
          <h2 className="mt-3 max-w-md text-4xl font-medium leading-[1.1] tracking-[-0.03em] text-noble-ink sm:text-5xl">
            {title}
          </h2>
          <p className="mt-4 max-w-sm text-base leading-7 text-noble-slate">
            Got another question? Ask it when you request your estimate.
          </p>
          <ButtonLink href="/contact" variant="secondary" className="mt-7 pl-6 pr-1.5">
            Get in touch
            <span className="ml-2 grid size-9 place-items-center rounded-full bg-noble-night text-white" aria-hidden="true">
              <svg viewBox="0 0 16 16" className="size-3.5"><path d="M4 12L12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
            </span>
          </ButtonLink>
        </div>
        <div className="grid gap-2.5">
          {faqs.map((faq) => (
            <details key={faq.question} className="group rounded-[10px] border border-noble-ink/8 bg-noble-mist">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-[1.1rem] text-[1.05rem] font-medium text-noble-ink">
                {faq.question}
                <span className="text-2xl font-light leading-none text-noble-ink transition group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-[0.95rem] leading-7 text-noble-slate">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
