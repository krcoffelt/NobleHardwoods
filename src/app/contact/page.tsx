import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { getAbsoluteUrl } from "@/data/launch";
import { business, faqs } from "@/data/site";

export const metadata: Metadata = {
  title: { absolute: "Kansas City Hardwood Flooring Quote | Noble Hardwoods" },
  description:
    "Contact Noble Hardwoods for hardwood floor refinishing, installation, repair, stairs, railings, and custom hardwood floors in Kansas City and surrounding areas.",
  alternates: {
    canonical: "/contact"
  }
};

const contactFaqs = [
  {
    question: "How soon will I hear back?",
    answer:
      "The Noble Hardwoods team will follow up as soon as possible to learn more about your project and next steps."
  },
  {
    question: "Do you provide in-home estimates?",
    answer:
      "Yes. Most projects need an in-home consultation so the team can review the floors, measurements, repairs, and finish goals."
  },
  {
    question: "Can I upload photos or video of my floors?",
    answer:
      "Yes. Photos and one short video are optional, but they can help the team understand wear, damage, room layout, and possible repair needs."
  },
  ...faqs.slice(2, 4)
];

export default function ContactPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Request a Noble Hardwoods quote",
    url: getAbsoluteUrl("/contact"),
    mainEntity: {
      "@id": business.schemaId,
      "@type": "HomeAndConstructionBusiness",
      name: business.name,
      telephone: business.phone,
      email: business.email,
      url: business.siteUrl
    }
  };

  const details: [string, string, string][] = [
    ["Phone", business.phone, business.phoneHref],
    ["Email", business.email, business.emailHref],
    ["Hours", business.openingHours.display, ""],
    ["Service area", "Kansas City and surrounding areas", ""]
  ];

  return (
    <>
      <JsonLd data={schema} />
      <section className="bg-noble-night px-3 pb-3 text-white">
        <div className="mx-auto grid max-w-[96rem] gap-10 px-2 pb-8 pt-10 sm:px-8 sm:pt-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-11 lg:pb-14">
          <div className="hero-enter-copy min-w-0">
            <p className="text-sm font-medium text-white/60">Kansas City hardwood quote</p>
            <h1 className="mt-4 max-w-xl text-[2.4rem] font-medium leading-[1.1] tracking-[-0.03em] sm:text-[3.25rem] lg:text-[3.5rem]">
              Get a Hardwood Flooring Quote in Kansas City
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-[1.55] text-white/70">
              Leave your name and number and we&rsquo;ll call to set up a free in-home estimate. Add notes, photos, or a short video if you like.
            </p>
            <dl className="mt-10 grid border-t border-white/10 text-[0.95rem]">
              {details.map(([label, value, href]) => (
                <div key={label} className="flex justify-between gap-6 border-b border-white/10 py-3.5">
                  <dt className="font-medium">{label}</dt>
                  <dd className="text-right text-white/72">
                    {href ? (
                      <a href={href} className="hover:text-white">
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-sm text-white/50">{business.ownershipLabel}</p>
          </div>

          <div className="hero-enter-media min-w-0 lg:pt-2">
            <QuoteForm />
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-[80rem] gap-10 px-5 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14 lg:px-8">
          <div>
            <p className="text-sm font-semibold text-noble-orange">Contact FAQs</p>
            <h2 className="mt-3 text-4xl font-medium leading-[1.1] tracking-[-0.03em] sm:text-5xl">
              What happens after you reach out?
            </h2>
          </div>
          <div className="grid gap-2.5">
            {contactFaqs.map((faq) => (
              <details key={faq.question} className="group rounded-[10px] border border-noble-ink/8 bg-noble-mist">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-[1.1rem] text-[1.05rem] font-medium text-noble-ink">
                  {faq.question}
                  <span className="text-2xl font-light leading-none transition group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="px-5 pb-5 text-[0.95rem] leading-7 text-noble-slate">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
