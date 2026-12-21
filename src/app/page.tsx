import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowMark } from "@/components/ArrowMark";
import { ButtonLink } from "@/components/ButtonLink";
import { FAQSection } from "@/components/FAQSection";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { ServiceAccordion, type ServiceAccordionItem } from "@/components/home/ServiceAccordion";
import {
  business,
  blogPosts,
  faqs,
  featuredProjects,
  processSteps,
  reviews,
  socialShareImage
} from "@/data/site";
import { getBusinessSchema, getReviewSchema } from "@/data/launch";
import { serviceAreaPages } from "@/data/serviceAreaPages";
import { durasealStains, getDurasealStainImage } from "@/data/stains";

export const metadata: Metadata = {
  title: { absolute: "Kansas City Hardwood Refinishing & Installation | Noble" },
  description:
    "Noble Hardwoods refinishes, installs, and repairs hardwood floors in Kansas City, Overland Park, Leawood, and nearby communities. Request a free quote.",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "Kansas City Hardwood Refinishing & Installation | Noble",
    description:
      "Hardwood floor refinishing, installation, repair, stairs, railings, and custom wood floor patterns across the Kansas City metro.",
    url: "/",
    images: [socialShareImage]
  },
  twitter: {
    card: "summary_large_image",
    title: "Kansas City Hardwood Refinishing & Installation | Noble",
    description:
      "Hardwood floor refinishing, installation, repair, stairs, railings, and custom wood floor patterns across the Kansas City metro.",
    images: [socialShareImage]
  }
};

const zeraServicePreview = [
  {
    title: "Interior painting",
    text: "Painting and related finish work for homes across the Kansas City metro."
  },
  {
    title: "Drywall",
    text: "Installation, repair, patching, and preparation for a clean finished surface."
  },
  {
    title: "General contracting",
    text: "Practical home projects that extend beyond Noble Hardwoods’ flooring specialty."
  }
];

const homepageServiceAreaSlugs = [
  "hardwood-flooring-kansas-city-mo",
  "hardwood-flooring-overland-park-ks",
  "hardwood-flooring-lees-summit-mo",
  "hardwood-flooring-prairie-village-ks",
  "hardwood-flooring-leawood-ks",
  "hardwood-flooring-shawnee-ks",
  "hardwood-flooring-olathe-ks",
  "hardwood-flooring-roeland-park-ks",
  "hardwood-flooring-mission-ks",
  "hardwood-flooring-westwood-ks",
  "hardwood-flooring-lenexa-ks",
  "hardwood-flooring-lawrence-ks"
];

const homepageServiceAreas = homepageServiceAreaSlugs.flatMap((slug) => {
  const area = serviceAreaPages.find((item) => item.slug === slug);
  return area ? [area] : [];
});

const serviceItems: ServiceAccordionItem[] = [
  {
    title: "Floor refinishing",
    href: "/hardwood-floor-refinishing-kansas-city",
    icon: "/images/brand/icon-refinish.png",
    image: "/images/project-flooring/guillen-home-kitchen-hardwood-floor-3.webp",
    imageAlt: "Refinished red oak floors running through a bright, open Kansas City kitchen",
    text: "We sand to bare wood, make repairs, then apply your stain and a durable finish. Most older Kansas City homes have oak worth saving, and dustless sanding is available.",
    extraLink: { label: "Dustless sanding", href: "/dustless-hardwood-floor-refinishing-kansas-city" }
  },
  {
    title: "Floor installation",
    href: "/hardwood-floor-installation-kansas-city",
    icon: "/images/brand/icon-install.png",
    image: "/images/project-flooring/apartment-kitchen-hardwood-floor-1.webp",
    imageAlt: "Newly installed natural hardwood floor in a modern apartment kitchen",
    text: "Solid or engineered, prefinished or finished on site. We lay new hardwood to run cleanly through your rooms, including herringbone, chevron, and wide plank.",
    extraLink: { label: "Custom hardwood floors", href: "/custom-hardwood-floors-kansas-city" }
  },
  {
    title: "Floor repair",
    href: "/hardwood-floor-repair-kansas-city",
    icon: "/images/brand/icon-flooring.png",
    image: "/images/project-flooring/robinson-home-galley-kitchen-hardwood-floor.webp",
    imageAlt: "Repaired and restored hardwood running through a remodeled galley kitchen",
    text: "Water damage, pet stains, and loose or cupped boards. We lace in new boards, match species where we can, and blend old and new so the repair disappears.",
    extraLink: { label: "Floor matching and lace-ins", href: "/hardwood-floor-matching-lace-in-kansas-city" }
  },
  {
    title: "Stairs & railings",
    href: "/hardwood-stairs-railings-kansas-city",
    icon: "/images/brand/icon-stairs.png",
    image: "/images/projects/hardwood-stairs.jpg",
    imageAlt: "White oak stair treads and square balusters",
    text: "Treads, risers, newel posts, balusters, and metal spindles, built and finished to match the floors they connect."
  }
];

const stripImages = [
  {
    src: "/images/project-flooring/guillen-home-dining-room-hardwood-floor.webp",
    alt: "Natural hardwood flooring in the Guillen home dining room"
  },
  {
    src: "/images/projects/kitchen-hardwood-floors.jpg",
    alt: "Natural hardwood running the length of a white kitchen"
  },
  {
    src: "/images/projects/hardwood-stairs.jpg",
    alt: "Oak stair treads and balusters finished by Noble Hardwoods"
  },
  {
    src: "/images/project-flooring/robinson-home-dining-room-hardwood-floor.webp",
    alt: "Restored hardwood in the Robinson home dining room"
  }
];

function ArrowCircle({ dark = true }: { dark?: boolean }) {
  return (
    <span
      className={`grid size-9 place-items-center rounded-full ${dark ? "bg-noble-night text-white" : "bg-white text-noble-ink"}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 16 16" className="size-3.5">
        <path d="M4 12L12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    </span>
  );
}

function Stars({ className = "" }: { className?: string }) {
  return (
    <span className={`flex gap-0.5 text-noble-tiger ${className}`} aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, index) => (
        <svg key={index} viewBox="0 0 20 20" className="size-4" aria-hidden="true">
          <path
            fill="currentColor"
            d="M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6L10 15l-5.4 3 1.2-6L1.3 7.8l6.1-.7z"
          />
        </svg>
      ))}
    </span>
  );
}

export default function Home() {
  const totalProjects = serviceAreaPages.reduce((sum, area) => sum + area.projectCount, 0);
  const projectCards = featuredProjects.filter(
    (project) => !project.image.includes("noble-hardwoods-hero")
  ).slice(0, 3);
  const featuredStains = ["neutral", "golden-brown", "dark-walnut", "jacobean"]
    .map((slug) => durasealStains.find((stain) => stain.slug === slug))
    .filter((stain): stain is (typeof durasealStains)[number] => Boolean(stain));
  const resourceCards = blogPosts.slice(0, 3);
  const heroReview = reviews[0];
  const stats = [
    { value: String(totalProjects), title: "Projects completed", text: "Hardwood jobs finished across the Kansas City metro." },
    { value: "5.0", title: "Google rating", text: "From homeowners who live with our floors every day." },
    { value: "16", title: "Person team", text: "Estimating, scheduling, and field crews under one roof." },
    { value: String(serviceAreaPages.length), title: "Cities served", text: "From Kansas City and Overland Park to Lee’s Summit." }
  ];
  const jsonLd = {
    ...getBusinessSchema(),
    review: getReviewSchema()
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* Hero */}
      <section className="bg-noble-night px-3 pb-3 text-white">
        <div className="mx-auto grid max-w-[96rem] gap-6 lg:min-h-[calc(100svh-5.75rem)] lg:grid-cols-[0.88fr_1fr]">
          <div data-placement="hero" className="hero-enter-copy flex flex-col px-2 pb-4 pt-10 sm:px-8 sm:pt-16 lg:pl-11 lg:pt-0">
            <div className="my-auto">
              <h1 className="max-w-[12em] text-[2.5rem] font-medium leading-[1.12] tracking-[-0.03em] min-[390px]:text-[2.75rem] sm:text-[3.4rem] xl:text-[3.65rem]">
                Kansas City hardwood floor refinishing &amp; installation
              </h1>
              <p className="mt-6 max-w-[27em] text-lg leading-[1.55] tracking-[-0.01em] text-white/72 sm:text-[1.3rem]">
                Noble sands, stains, installs, and repairs hardwood floors across the metro, with dustless sanding available and a 16-person crew behind every job.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <ButtonLink href="#quote" className="pl-6 pr-1.5">
                  Get a free estimate
                  <span className="ml-2">
                    <ArrowCircle />
                  </span>
                </ButtonLink>
                <ButtonLink href={business.phoneHref} variant="light">
                  Call {business.phone}
                </ButtonLink>
              </div>
            </div>
            <dl className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-sm text-white/60 lg:mb-10">
              <div className="flex gap-2">
                <dt className="sr-only">Google rating</dt>
                <dd><span className="font-semibold text-white">5.0</span> Google rating</dd>
              </div>
              <div className="flex gap-2">
                <dt className="sr-only">Hours</dt>
                <dd>{business.openingHours.display}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="sr-only">Service area</dt>
                <dd>Kansas City metro, MO &amp; KS</dd>
              </div>
            </dl>
          </div>

          <div className="hero-enter-media relative min-h-[26rem] overflow-hidden rounded-[14px] bg-noble-night-2 sm:min-h-[32rem] lg:min-h-0">
            <Image
              src="/images/project-flooring/robinson-home-kitchen-hardwood-floor-2.webp"
              alt="Sunlit oak hardwood floor in a kitchen with light oak cabinets, finished by Noble Hardwoods"
              fill
              priority
              sizes="(min-width: 1024px) 52vw, 100vw"
              className="object-cover object-[40%_60%]"
            />
            {heroReview ? (
              <figure className="absolute bottom-4 right-4 w-[min(22rem,calc(100%-2rem))] rounded-xl bg-noble-night p-5 text-sm leading-6 sm:bottom-6 sm:right-6">
                <Stars />
                <blockquote className="mt-3 text-white/90">&ldquo;{heroReview.quote}&rdquo;</blockquote>
                <figcaption className="mt-3 text-xs text-white/55">{heroReview.name} · Google review</figcaption>
              </figure>
            ) : null}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-white pb-14 pt-20 sm:pt-28">
        <div className="carpenter-container grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div data-reveal>
            <h2 className="text-[2.25rem] font-medium leading-[1.1] tracking-[-0.03em] sm:text-5xl">
              hardwood floor specialists
            </h2>
            <Image
              src="/images/brand/noble-tiger.svg"
              alt="Noble Hardwoods tiger mascot"
              width={864}
              height={864}
              className="mt-8 h-auto w-32 sm:w-44"
            />
          </div>
          <div data-reveal>
            <p className="text-lg leading-[1.55] tracking-[-0.01em] text-noble-slate sm:text-[1.35rem]">
              Noble Hardwoods is a Kansas City flooring company focused on one thing: hardwood. We refinish original oak, install new solid and engineered floors, repair water and pet damage, and rebuild stairs and railings, all with our own crew. You get clear communication from the first estimate to the final walkthrough, and a floor you&rsquo;ll be proud to live on.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#quote">Get a free estimate</ButtonLink>
              <ButtonLink href="/about" variant="secondary">
                About Noble Hardwoods
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
      <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 lg:grid lg:grid-cols-4 lg:overflow-visible" aria-label="Recent Noble floors">
        {stripImages.map((image) => (
          <figure key={image.src} className="relative aspect-[3/4] w-[72vw] shrink-0 snap-start overflow-hidden rounded-md bg-noble-mist lg:w-auto">
            <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 25vw, 72vw" className="object-cover" />
          </figure>
        ))}
      </div>

      {/* Stats */}
      <section className="bg-white py-16 sm:py-24" aria-label="Noble Hardwoods by the numbers">
        <div className="carpenter-container grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.title} data-reveal>
              <p className="text-[2.75rem] font-normal leading-none tracking-[-0.04em] sm:text-6xl">{stat.value}</p>
              <h3 className="mt-4 text-base font-medium">{stat.title}</h3>
              <p className="mt-1 max-w-[16rem] text-sm leading-5 text-noble-slate">{stat.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-noble-mist py-20 sm:py-28">
        <div className="carpenter-container">
          <div className="mx-auto max-w-2xl text-center" data-reveal>
            <h2 className="text-[2.25rem] font-medium leading-[1.1] tracking-[-0.03em] sm:text-5xl">What we do</h2>
            <p className="mt-4 text-lg leading-[1.55] text-noble-slate">
              Refinishing, installation, repairs, and custom hardwood work handled with careful communication and jobsite respect. Explore{" "}
              <Link href="/hardwood-stairs-railings-kansas-city" className="font-semibold text-noble-ink underline underline-offset-4 hover:text-noble-orange">
                hardwood stairs and railings in Kansas City
              </Link>{" "}
              for treads, risers, and railing updates.
            </p>
          </div>
          <ServiceAccordion items={serviceItems} />
        </div>
      </section>

      {/* Process */}
      <section id="process" className="bg-white pt-20 sm:pt-28">
        <div className="carpenter-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div data-reveal>
            <h2 className="text-[2.25rem] font-medium leading-[1.1] tracking-[-0.03em] sm:text-5xl">
              From first call to final walkthrough
            </h2>
            <p className="mt-4 max-w-md text-lg leading-[1.55] text-noble-slate">
              A clear path, with a written estimate before any work is scheduled.
            </p>
          </div>
          <ol className="grid gap-2.5 sm:grid-cols-2" data-reveal>
            {processSteps.map((step, index) => (
              <li key={step} className="flex items-baseline gap-4 rounded-xl bg-noble-mist px-5 py-5">
                <span className="text-sm font-semibold tabular-nums text-noble-orange">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-[1.05rem] font-medium leading-snug">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="bg-white py-20 sm:py-28">
        <div className="carpenter-container">
          <div className="mx-auto max-w-2xl text-center" data-reveal>
            <h2 className="text-[2.25rem] font-medium leading-[1.1] tracking-[-0.03em] sm:text-5xl">Our recent projects</h2>
            <p className="mt-4 text-lg leading-[1.55] text-noble-slate">
              Real Noble jobs from around the metro, with what we did on each.
            </p>
          </div>
          <div className="mt-12 grid gap-6">
            {projectCards.map((project, index) => {
              const dark = index % 2 === 1;
              return (
                <Link
                  key={project.slug}
                  href={project.href}
                  className={`group grid gap-6 rounded-[14px] p-4 sm:p-5 md:sticky md:grid-cols-[minmax(0,20rem)_1fr] md:gap-10 ${
                    dark ? "bg-noble-night text-white" : "bg-cream-200 text-noble-ink"
                  }`}
                  style={{ top: `${6 + index * 1.25}rem` }}
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[10px] bg-noble-mist md:aspect-auto md:min-h-[18rem]">
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      sizes="(min-width: 768px) 20rem, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-col py-2 md:py-5 md:pr-6">
                    <h3 className="text-2xl font-medium leading-tight tracking-[-0.02em] sm:text-[2rem]">{project.title}</h3>
                    <p className={`mt-3 max-w-2xl text-[0.98rem] leading-7 ${dark ? "text-white/68" : "text-noble-slate"}`}>
                      {project.summary}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {[project.city, project.category, project.date].map((tag) => (
                        <span
                          key={tag}
                          className={`inline-flex h-7 items-center rounded-full px-3 text-xs font-medium ${dark ? "bg-white/10 text-white" : "bg-noble-night text-white"}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <ul className={`mt-6 grid gap-2 text-[0.95rem] md:mt-auto md:pt-6 ${dark ? "text-white/80" : "text-noble-ink/80"}`}>
                      {project.scope.map((item) => (
                        <li key={item} className="flex items-baseline gap-2.5">
                          <span className="size-1.5 shrink-0 -translate-y-0.5 rounded-full bg-noble-tiger" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="mt-10 text-center">
            <ButtonLink href="/projects" variant="secondary" className="pl-6 pr-1.5" >
              View all projects
              <span className="ml-2">
                <ArrowCircle />
              </span>
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white pb-20 sm:pb-28" aria-labelledby="reviews-heading">
        <div className="carpenter-container">
          <div className="mx-auto max-w-2xl text-center" data-reveal>
            <h2 id="reviews-heading" className="text-[2.25rem] font-medium leading-[1.1] tracking-[-0.03em] sm:text-5xl">
              What Kansas City homeowners say
            </h2>
            <p className="mt-4 text-lg leading-[1.55] text-noble-slate">Rated 5.0 on Google by homeowners across the metro.</p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {reviews.map((review, index) => (
              <figure
                key={review.name}
                className={`flex flex-col rounded-xl p-6 sm:p-7 ${index % 2 === 1 ? "bg-cream-200" : "bg-noble-mist"}`}
                data-reveal
              >
                <Stars />
                <blockquote className="mt-4 text-[1.02rem] leading-7 text-noble-slate">&ldquo;{review.quote}&rdquo;</blockquote>
                <figcaption className="mt-auto pt-6 text-sm">
                  <span className="block font-semibold text-noble-ink">{review.name}</span>
                  <span className="mt-0.5 block text-noble-muted">{review.detail}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="https://g.page/r/CVDjg6Cs_lh_EAE/review"
              target="_blank"
              rel="noreferrer"
              className="text-[0.95rem] font-semibold text-noble-ink underline underline-offset-4 hover:text-noble-orange"
            >
              Leave a Google review
            </Link>
          </div>
        </div>
      </section>

      {/* Estimate */}
      <section id="quote" className="bg-white px-3">
        <div className="mx-auto grid max-w-[96rem] gap-10 rounded-[14px] bg-noble-night px-5 py-10 text-white sm:px-10 sm:py-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-14 lg:py-16">
          <div data-reveal>
            <h2 className="text-[2.25rem] font-medium leading-[1.1] tracking-[-0.03em] sm:text-5xl">Get a free estimate</h2>
            <p className="mt-5 max-w-md text-lg leading-[1.55] text-white/70">
              Leave your name and number. We&rsquo;ll call to ask a few questions and set up your free in-home estimate.
            </p>
            <dl className="mt-10 grid border-t border-white/10 text-[0.95rem]">
              {[
                ["Phone", business.phone, business.phoneHref],
                ["Email", business.email, business.emailHref],
                ["Hours", business.openingHours.display, ""],
                ["Service area", "Kansas City metro, MO & KS", ""]
              ].map(([label, value, href]) => (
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
          </div>
          <div data-reveal>
            <QuoteForm />
          </div>
        </div>
      </section>

      {/* Stain gallery */}
      <section className="bg-white py-20 sm:py-28">
        <div className="carpenter-container">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end" data-reveal>
            <div>
              <h2 className="text-[2.25rem] font-medium leading-[1.1] tracking-[-0.03em] sm:text-5xl">
                Compare stains before your consultation
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-[1.55] text-noble-slate">
                Browse common DuraSeal colors for White Oak and Red Oak, then tell us if you already have a direction in mind.
              </p>
            </div>
            <ButtonLink href="/stain-gallery" variant="secondary">
              Open the stain gallery
            </ButtonLink>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {featuredStains.map((stain) => (
              <Link key={stain.slug} href="/stain-gallery" className="group" data-reveal>
                <div className="relative aspect-square overflow-hidden rounded-xl bg-noble-mist">
                  <Image
                    src={getDurasealStainImage(stain.slug, "White Oak")}
                    alt={`${stain.name} DuraSeal stain shown on White Oak`}
                    fill
                    sizes="(min-width: 1024px) 22vw, 45vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <p className="mt-3 text-base font-medium">{stain.name}</p>
                <p className="text-sm text-noble-muted">DuraSeal · White Oak</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="bg-noble-mist py-20 sm:py-28">
        <div className="carpenter-container">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end" data-reveal>
            <h2 className="max-w-2xl text-[2.25rem] font-medium leading-[1.1] tracking-[-0.03em] sm:text-5xl">
              Hardwood guides for Kansas City homeowners
            </h2>
            <ButtonLink href="/blog" variant="dark">
              View all articles
            </ButtonLink>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {resourceCards.map((post) => (
              <Link key={post.href} href={post.href} className="group overflow-hidden rounded-xl bg-white" data-reveal>
                <div className="relative aspect-[1.4/1] overflow-hidden bg-cream-200">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    sizes="(min-width: 768px) 30vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6">
                  <p className="text-sm font-semibold text-noble-orange">{post.category}</p>
                  <h3 className="mt-2 text-xl font-medium leading-snug tracking-[-0.015em]">{post.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-7 text-noble-slate">{post.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Service areas */}
      <section className="bg-white py-20 sm:py-28" aria-labelledby="areas-heading">
        <div className="carpenter-container">
          <div className="mx-auto max-w-2xl text-center" data-reveal>
            <h2 id="areas-heading" className="text-[2.25rem] font-medium leading-[1.1] tracking-[-0.03em] sm:text-5xl">
              Proudly serving the Kansas City metro
            </h2>
            <p className="mt-4 text-lg leading-[1.55] text-noble-slate">
              Explore Noble&rsquo;s verified project history and hardwood flooring services in communities across the metro.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
            {homepageServiceAreas.map((area) => (
              <Link
                key={area.slug}
                href={area.href}
                aria-label={`${area.city}, ${area.state}: ${area.projectCount}+ completed projects`}
                className="group flex items-center justify-between gap-3 rounded-xl border border-noble-ink/8 bg-noble-mist px-4 py-4 transition hover:border-noble-night hover:bg-noble-night hover:text-white sm:px-5"
              >
                <span className="text-[0.95rem] font-medium">
                  {area.city}, {area.state}
                </span>
                <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold tabular-nums text-noble-ink">
                  {area.projectCount}+
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/service-areas"
              className="inline-flex items-center gap-3 text-[0.95rem] font-semibold text-noble-ink hover:text-noble-orange"
            >
              View all service areas <ArrowMark />
            </Link>
          </div>
        </div>
      </section>

      {/* Zera */}
      <section aria-labelledby="zera-services-heading" className="bg-noble-mist py-16 sm:py-24">
        <div className="carpenter-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
          <div data-reveal>
            <h2 id="zera-services-heading" className="text-[2.25rem] font-medium leading-[1.1] tracking-[-0.03em] sm:text-5xl">
              The work beyond your hardwood floors
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-[1.55] text-noble-slate">
              Zera Services, LLC, the company behind Noble Hardwoods, helps Kansas City homeowners with painting, drywall, and other practical contracting projects.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={business.zeraServicesHref} variant="dark">
                Explore Zera
              </ButtonLink>
              <ButtonLink href={business.zeraPhoneHref} variant="secondary" className="bg-white">
                Call Zera
              </ButtonLink>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-3" data-reveal>
            {zeraServicePreview.map((service) => (
              <article key={service.title} className="rounded-xl bg-white p-6">
                <h3 className="text-lg font-medium">{service.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-7 text-noble-slate">{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FAQSection faqs={faqs.slice(0, 5)} />
    </>
  );
}
