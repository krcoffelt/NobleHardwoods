import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowMark } from "@/components/ArrowMark";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CTABand } from "@/components/CTABand";
import { FAQSection } from "@/components/FAQSection";
import { InteriorHero } from "@/components/InteriorHero";
import { JsonLd } from "@/components/JsonLd";
import { RelatedServices } from "@/components/RelatedServices";
import {
  getAbsoluteUrl,
  getAreaSchema,
  getFeaturedProjectSchema,
  getReviewSchema,
  getServicePage,
  servicePages
} from "@/data/launch";
import { business, featuredProjects, reviews, socialShareImage } from "@/data/site";

type ServicePageProps = {
  params: Promise<{ serviceSlug: string }>;
};

export function generateStaticParams() {
  return servicePages.map((service) => ({ serviceSlug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { serviceSlug } = await params;
  const page = getServicePage(serviceSlug);

  if (!page) return {};

  return {
    title: page.seoTitle,
    description: page.metaDescription,
    alternates: {
      canonical: page.href
    },
    openGraph: {
      title: `${page.seoTitle} | Noble Hardwoods`,
      description: page.metaDescription,
      url: page.href,
      images: [socialShareImage]
    },
    twitter: {
      card: "summary_large_image",
      title: `${page.seoTitle} | Noble Hardwoods`,
      description: page.metaDescription,
      images: [socialShareImage]
    }
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { serviceSlug } = await params;
  const page = getServicePage(serviceSlug);

  if (!page) notFound();

  const pageProjects = page.projectSlugs
    ? featuredProjects.filter((project) => page.projectSlugs?.includes(project.slug))
    : featuredProjects.slice(0, 3);
  const pageReviews = page.reviewNames
    ? reviews.filter((review) => page.reviewNames?.includes(review.name))
    : reviews.slice(0, 2);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.title,
    serviceType: page.title,
    description: page.metaDescription,
    url: getAbsoluteUrl(page.href),
    areaServed: getAreaSchema(),
    provider: {
      "@type": "HomeAndConstructionBusiness",
      "@id": business.schemaId,
      name: business.name,
      url: business.siteUrl,
      telephone: business.phone,
      email: business.email,
      image: getAbsoluteUrl("/images/noble-hardwoods-hero.jpg"),
      logo: getAbsoluteUrl(business.logo),
      priceRange: "$$"
    },
    review: getReviewSchema().filter((review) =>
      pageReviews.some((visibleReview) => visibleReview.name === review.author.name)
    )
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <Breadcrumbs items={[{ label: page.title, href: page.href }]} />
      <InteriorHero
        eyebrow={page.eyebrow}
        title={page.h1}
        text={page.intro}
        image={page.image}
        imageAlt={page.imageAlt}
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <h2 className="text-4xl font-black uppercase leading-[0.96] tracking-normal text-noble-ink sm:text-5xl">
              {page.estimateGuide?.heading ?? "Planning your hardwood project"}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-noble-ink/68">
              {page.estimateGuide?.text ?? "Every project starts with the floor condition, the rooms involved, and the result you want to live with for years."}
            </p>
            {page.estimateGuide && (
              <ul className="mt-5 grid gap-3 text-sm font-bold">
                {page.estimateGuide.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="inline-block py-1 underline decoration-noble-tiger underline-offset-4 hover:text-noble-orange">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="grid gap-px bg-noble-ink/12 sm:grid-cols-2">
            {page.includes.map((item, index) => (
              <div key={item} className="bg-white p-6">
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-noble-orange">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-3 text-sm font-extrabold text-noble-ink">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {page.comparison ? (
        <section className="bg-noble-mist py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <h2 className="max-w-3xl text-3xl font-bold uppercase leading-tight text-noble-ink sm:text-4xl">{page.comparison.title}</h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-noble-ink/70">{page.comparison.intro}</p>
            <div className="mt-8 divide-y divide-noble-ink/15 border-y border-noble-ink/15">
              {page.comparison.rows.map((row) => (
                <article key={row.option} className="grid gap-5 py-7 md:grid-cols-[0.8fr_1fr_1fr] md:gap-8">
                  <h3 className="text-xl font-bold text-noble-ink">{row.option}</h3>
                  <div><p className="text-xs font-bold uppercase tracking-wider text-noble-orange">Consider when</p><p className="mt-2 text-sm leading-7 text-noble-ink/70">{row.fit}</p></div>
                  <div><p className="text-xs font-bold uppercase tracking-wider text-noble-orange">Plan for</p><p className="mt-2 text-sm leading-7 text-noble-ink/70">{row.tradeoff}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {page.detailSections?.length ? (
        <section className="border-y border-noble-ink/10 bg-noble-mist py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-black uppercase tracking-[0.16em] text-noble-orange">
                {page.detailEyebrow ?? (page.detailHeading ? "Planning guide" : "Refinishing Guide")}
              </p>
              <h2 className="mt-5 text-4xl font-black uppercase leading-[0.96] text-noble-ink sm:text-5xl">
                {page.detailTitle ?? page.detailHeading ?? "Plan the floor, finish, and household schedule together."}
              </h2>
            </div>
            <div className={page.detailLayout === "reading" ? "mt-10 divide-y divide-noble-ink/15" : "mt-10 grid gap-6 lg:grid-cols-3"}>
              {page.detailSections.map((section, index) => (
                <article key={section.heading} className={page.detailLayout === "reading" ? "max-w-4xl py-8 first:pt-0" : "bg-white p-6 sm:p-8"}>
                  <p className="text-xs font-black tabular-nums text-noble-orange">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-4 text-2xl font-black uppercase leading-tight text-noble-ink">
                    {section.heading}
                  </h3>
                  <div className="mt-5 space-y-4">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="text-sm leading-7 text-noble-ink/70">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  {section.bullets?.length ? (
                    <ul className="mt-6 grid gap-3 border-t border-noble-ink/10 pt-5">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="grid grid-cols-[0.6rem_1fr] gap-3 text-sm leading-6 text-noble-ink/68">
                          <span className="mt-2 size-1.5 bg-noble-orange" aria-hidden="true" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-noble-mist py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="text-4xl font-black uppercase leading-[0.96] tracking-normal text-noble-ink">
              Built for real Kansas City homes.
            </h2>
            <div className="mt-8 grid gap-4">
              {page.problems.map((problem) => (
                <div key={problem} className="border-l-4 border-noble-orange bg-white p-5">
                  <p className="text-sm font-bold leading-7 text-noble-ink">{problem}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-4xl font-black uppercase leading-[0.96] tracking-normal text-noble-ink">
              Clear steps before work begins.
            </h2>
            <div className="mt-8 grid gap-5">
              {page.process.map((step, index) => (
                <div key={step} className="grid grid-cols-[auto_1fr] gap-4">
                  <span className="grid size-9 place-items-center bg-noble-ink text-xs font-extrabold text-white">
                    {index + 1}
                  </span>
                  <p className="text-sm leading-7 text-noble-ink/72">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <JsonLd data={{ "@context": "https://schema.org", "@graph": getFeaturedProjectSchema().filter((project) => pageProjects.some((visibleProject) => getAbsoluteUrl(visibleProject.href) === project.url)) }} />
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="max-w-xl text-4xl font-black uppercase leading-[0.96] tracking-normal text-noble-ink">
                Recent hardwood work across the Kansas City metro.
              </h2>
            </div>
            <Link
              href="/projects"
              data-track="projects_index_click"
              className="inline-flex items-center gap-3 text-sm font-extrabold uppercase text-noble-ink hover:text-noble-orange"
            >
              View projects <ArrowMark />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {pageProjects.map((project) => (
              <Link key={project.title} href={project.href} className="group" data-track="project_card_click">
                <div className="relative aspect-[1.18/1] overflow-hidden bg-noble-mist">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(min-width: 1024px) 33vw, 100vw"
                  />
                </div>
                <h3 className="mt-4 text-sm font-extrabold uppercase text-noble-ink">
                  {project.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-noble-mist py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div>
            <h2 className="text-4xl font-black uppercase leading-[0.96] tracking-normal text-noble-ink">
              Trusted by homeowners who care about the details.
            </h2>
          </div>
          <div className="grid gap-5">
            {pageReviews.map((review) => (
              <figure key={review.name} className="border-l-4 border-noble-orange bg-white p-6">
                <blockquote className="text-base leading-7 text-noble-ink">
                  {review.quote}
                </blockquote>
                <figcaption className="mt-4 text-sm font-extrabold uppercase text-noble-ink">
                  {review.name}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <FAQSection faqs={page.faqs} className="bg-white" title={`${page.title} questions`} />
      {page.guideLinks?.length ? (
        <section className="border-y border-noble-ink/10 bg-noble-mist py-12 sm:py-16">
          <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-6 lg:grid-cols-[0.58fr_1.42fr] lg:px-8">
            <div>
              <p className="carpenter-eyebrow">Planning resources</p>
              <h2 className="mt-4 text-3xl font-black uppercase leading-none text-noble-ink sm:text-4xl">
                Know what to expect.
              </h2>
            </div>
            <div className="grid gap-5">
              {page.guideLinks.map((guide) => (
                <Link
                  key={guide.href}
                  href={guide.href}
                  className="group border-l-4 border-noble-orange bg-white px-6 py-5 transition hover:-translate-y-0.5"
                >
                  <span className="flex items-center justify-between gap-5 text-base font-extrabold text-noble-ink group-hover:text-noble-orange">
                    {guide.label} <ArrowMark />
                  </span>
                  <span className="mt-2 block max-w-2xl text-sm leading-7 text-noble-ink/65">
                    {guide.description}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      {page.sources?.length ? (
        <section className="bg-cream-50 py-12">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold uppercase text-noble-ink">Further reading on matching and refinishing</h2>
            <ul className="mt-6 max-w-3xl space-y-5">
              {page.sources.map((source) => (
                <li key={source.href}>
                  <a href={source.href} className="font-bold underline underline-offset-4 hover:text-noble-orange">{source.label}</a>
                  <p className="mt-2 text-sm leading-7 text-noble-ink/70">{source.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
      <RelatedServices currentHref={page.href} hrefs={page.relatedServices} />
      <CTABand
        title="Ready to talk through your floors?"
        text="Send a few project details and Noble Hardwoods will follow up with a clear next step."
      />
    </>
  );
}
