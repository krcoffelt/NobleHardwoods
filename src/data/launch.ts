import {
  business,
  faqs,
  featuredProjects,
  processSteps,
  reviews,
  serviceAreas,
  services
} from "./site";
import { floorMatchingPage } from "./floorMatchingPage";
import { blogPosts } from "./blogPosts";
import { serviceAreaPages } from "./serviceAreaPages";
import { servicePlanning } from "./servicePlanning";

export type FAQ = {
  question: string;
  answer: string;
};

export type ServicePage = {
  slug: string;
  href: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  image: string;
  imageAlt: string;
  includes: string[];
  estimateGuide?: {
    heading: string;
    text: string;
    links: { label: string; href: string }[];
  };
  problems: string[];
  detailHeading?: string;
  detailEyebrow?: string;
  detailTitle?: string;
  detailSections?: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  detailLayout?: "reading";
  projectSlugs?: string[];
  reviewNames?: string[];
  comparison?: {
    title: string;
    intro: string;
    rows: { option: string; fit: string; tradeoff: string }[];
  };
  sources?: { label: string; href: string; description: string }[];
  process: string[];
  faqs: FAQ[];
  relatedServices: string[];
  guideLinks?: { label: string; href: string; description: string }[];
};

const sharedProcess = processSteps;

export const servicePages: ServicePage[] = [
  floorMatchingPage,
  {
    slug: "hardwood-floor-refinishing-kansas-city",
    href: "/hardwood-floor-refinishing-kansas-city",
    title: "Hardwood Floor Refinishing",
    seoTitle: "Hardwood Floor Refinishing Kansas City",
    metaDescription:
      "Restore worn hardwood floors with Noble Hardwoods in Kansas City. Explore sanding, staining, repairs, and finish options, then request a free refinishing quote.",
    eyebrow: "Sanding & Refinishing",
    h1: "Hardwood Floor Refinishing in Kansas City",
    intro:
      "Show us the worn paths, scratches or stains in your floor. We’ll check whether a fresh coat will do or whether the wood needs sanding, repairs or a new color.",
    estimateGuide: {
      heading: "Does your floor need sanding?",
      text: "If the finish is intact but dull, a screen and recoat may be enough. Bare patches or a change in color usually call for sanding. For one homeowner, we refinished the original red oak and kept the look natural. Repairs, stairs and the number of connected rooms all affect the estimate.",
      links: [
        { label: "What affects refinishing costs in Kansas City?", href: "/blog/hardwood-floor-refinishing-cost-kansas-city" },
        { label: "Compare stain colors on red and white oak", href: "/stain-gallery" }
      ]
    },
    image: "/images/project-flooring/guillen-home-dining-room-hardwood-floor.webp",
    imageAlt: "Refinished hardwood floors in the bright Guillen home dining room",
    includes: [
      "Full sanding and refinishing",
      "Screen and recoat guidance",
      "Stain color planning",
      "Durable finish systems",
      "Dust-conscious prep and cleanup",
      "Minor repair review before finishing"
    ],
    problems: [
      "Scratches, dull finish, and worn traffic paths",
      "Pet wear, water marks, and discoloration",
      "Old finishes that no longer protect the wood",
      "Floors that need a new color or more consistent sheen"
    ],
    detailSections: [
      {
        heading: "What a full hardwood floor refinish changes",
        paragraphs: [
          "A full refinish removes the existing coating and, when present, stain so the condition of the wood can be addressed directly. The field, edges, corners, closets, thresholds, and other detailed areas require a planned sanding sequence rather than one quick pass. The goal is a consistent surface ready for repair, optional color, and a new protective finish system.",
          "Refinishing can reduce broad surface scratches, worn traffic lanes, uneven sheen, and many signs of everyday use. It can also create the opportunity to repair damaged boards or change the floor's color. It cannot solve an active leak, structural movement, or every deep stain without additional repair. Noble evaluates those conditions before promising a cosmetic result.",
          "Kansas City homes often contain connected rooms built or remodeled at different times. When the hardwood flows without natural breaks, sanding and finishing the connected field together can create a more consistent result than stopping in the middle of a sightline. Doorways, cabinets, stairs, vents, appliances, base details, and rooms that must remain accessible all belong in the scope conversation."
        ]
      },
      {
        heading: "Screen and recoat or sand to bare wood?",
        paragraphs: [
          "A professional maintenance coat is intended for a sound, compatible finish that has become lightly scratched or dull but has not worn through. The existing surface is thoroughly cleaned and prepared so a fresh coat can bond. It is the less invasive option when the floor qualifies, but it does not remove deep scratches, change stain color, or correct damage below the coating.",
          "Full refinishing is appropriate when finish is missing, wear is widespread, a color change is requested, repairs need to be blended, or the existing coating cannot support a maintenance coat. Previous wax, oil, polish, silicone, or unknown cleaning products can also change the preparation plan because coating adhesion depends on a clean, compatible surface.",
          "The useful decision is based on floor condition, not the lower initial price. Choosing a recoat for a floor that needs sanding can leave the underlying problems visible. Sanding a floor that only needs maintenance removes more material and creates more disruption than necessary."
        ],
        bullets: [
          "Recoat: intact compatible finish with light wear",
          "Refinish: exposed wood, broad wear, deep scratches, or color change",
          "Repair first: damaged boards, moisture, movement, or missing material",
          "Test compatibility when maintenance products or floor history are unknown"
        ]
      },
      {
        heading: "Stain, finish, and return-to-use planning",
        paragraphs: [
          "Stain should be sampled on the actual floor whenever possible. Red oak, white oak, old boards, new repairs, previous sanding, and natural variation can all change the color. Review samples in daylight and evening light beside cabinets, trim, stone, and other fixed materials. A stain name or printed chip is only a starting direction.",
          "The finish system affects application, sheen, drying, cure, maintenance, and the schedule for people, pets, furniture, rugs, and cleaning. There is no safe universal promise for every product. Noble provides project-specific care and return-to-use guidance so the final days are planned around the system actually installed.",
          "Work backward from the date the rooms must be fully usable. Include furniture removal, active workdays, repair discovery, sample approval, dry time between applications, protected cure time, and the later return of rugs or heavy pieces. A floor can be dry enough for careful access before it is cured for normal household use."
        ]
      }
    ],
    process: sharedProcess,
    faqs: [
      faqs[0],
      faqs[1],
      faqs[2],
      {
        question: "Can you change the color of my hardwood floors?",
        answer:
          "Yes. Most sandable hardwood floors can be stained a new color after sanding, though the final look depends on species, age, and existing floor condition."
      },
      {
        question: "How long before rugs can go back?",
        answer:
          "Rug timing depends on the finish system and cure schedule. Noble Hardwoods will give care instructions before the final walkthrough."
      }
    ],
    relatedServices: [
      "/dustless-hardwood-floor-refinishing-kansas-city",
      "/hardwood-floor-repair-kansas-city",
      "/hardwood-floor-installation-kansas-city"
    ],
    guideLinks: [
      {
        label: "How long does hardwood floor refinishing take?",
        href: "/blog/how-long-does-hardwood-floor-refinishing-take",
        description:
          "Plan sanding, stain, finish, cure time, furniture, rugs, pets, and a fall or holiday deadline."
      }
    ]
  },
  {
    ...servicePlanning.installation,
    guideLinks: [
      ...(servicePlanning.installation.guideLinks ?? []),
      { label: "Plan hardwood floor matching and lace-in repairs", href: "/hardwood-floor-matching-lace-in-kansas-city", description: "Compare matching limits, connected-room refinishing, and deliberate transitions before a remodel." },
      {
        label: "Replacing carpet with hardwood and matching existing floors",
        href: "/blog/replacing-carpet-with-hardwood",
        description: "Compare hidden-floor restoration, lace-in connections, transitions, and the scope to include in your quote."
      }
    ],
    slug: "hardwood-floor-installation-kansas-city",
    href: "/hardwood-floor-installation-kansas-city",
    title: "Hardwood Floor Installation",
    seoTitle: "Hardwood Floor Installation Kansas City",
    metaDescription:
      "Noble Hardwoods installs solid, engineered, unfinished, and prefinished hardwood floors in Kansas City and nearby communities. Get a free installation quote.",
    eyebrow: "Installation",
    h1: "Hardwood Floor Installation in Kansas City",
    intro:
      "Whether you’re replacing carpet or extending hardwood into the next room, we’ll help you choose boards, plan the layout and decide where new flooring meets old.",
    estimateGuide: {
      heading: "Where will the new boards meet the old?",
      text: "In an Overland Park home, we installed hardwood in several living areas and refinished the adjoining floors. We chose the stain and sheen together at the transitions. For your estimate, a photo across the doorway helps us see the board width, direction and change in height.",
      links: [
        { label: "See the Overland Park installation", href: "/projects/floor-installation-and-refinishing-in-overland-park-ks" },
        { label: "Explore floor matching and lace-in options", href: "/hardwood-floor-matching-lace-in-kansas-city" },
        { label: "Plan your installation budget", href: "/blog/hardwood-floor-installation-cost-kansas-city" }
      ]
    },
    image: "/images/project-flooring/apartment-kitchen-hardwood-floor-1.webp",
    imageAlt: "New hardwood flooring installed in a modern apartment kitchen",
    includes: [
      "Unfinished hardwood installation",
      "Prefinished hardwood installation",
      "Solid and engineered hardwood guidance",
      "White oak, red oak, walnut, and maple options",
      "Subfloor review and prep",
      "Stain and finish coordination"
    ],
    problems: [
      "Carpet or dated flooring ready for replacement",
      "Rooms that need hardwood tied into existing floors",
      "Layout transitions that need careful trim and threshold work",
      "Homes that need a cleaner, more timeless floor plan"
    ],
    process: sharedProcess,
    faqs: [
      {
        question: "Should I choose solid or engineered hardwood?",
        answer:
          "The right choice depends on the room, subfloor, moisture conditions, desired look, and long-term refinishing goals."
      },
      {
        question: "Can you match new hardwood to existing floors?",
        answer:
          "Yes. Noble Hardwoods can lace in new boards, match species where possible, and sand or finish floors to help old and new areas blend."
      },
      {
        question: "Do you install unfinished hardwood?",
        answer:
          "Yes. Unfinished hardwood can be installed, sanded, stained, and finished on site for a custom result."
      },
      {
        question: "Do you install white oak hardwood floors?",
        answer:
          "Yes. White oak is a popular option for Kansas City homeowners who want a durable floor with a warm, timeless look."
      }
    ],
    relatedServices: [
      "/custom-hardwood-floors-kansas-city",
      "/hardwood-floor-refinishing-kansas-city",
      "/hardwood-stairs-railings-kansas-city"
    ]
  },
  {
    ...servicePlanning.repair,
    guideLinks: [
      ...(servicePlanning.repair.guideLinks ?? []),
      { label: "Plan hardwood floor matching and lace-in repairs", href: "/hardwood-floor-matching-lace-in-kansas-city", description: "Compare matching limits, connected-room refinishing, and deliberate transitions before a remodel." }
    ],
    slug: "hardwood-floor-repair-kansas-city",
    href: "/hardwood-floor-repair-kansas-city",
    title: "Hardwood Floor Repair",
    seoTitle: "Hardwood Floor Repair Kansas City",
    metaDescription:
      "Need hardwood floor repair in Kansas City? Noble Hardwoods repairs damaged boards, water damage, pet stains, and loose planks. Request a free project quote.",
    eyebrow: "Repairs",
    h1: "Hardwood Floor Repair in Kansas City",
    intro:
      "We repair damaged boards, fill gaps left by a remodel and assess pet stains and water marks. Send a photo so we can see where the damage stops and the sound boards begin.",
    estimateGuide: {
      heading: "Can you replace just a few boards?",
      text: "A split plank may need replacement even when the surrounding floor is sound. In Briarcliff, we laced new boards into the existing hardwood and refinished the connecting area. For an estimate, include a close-up of the damage and a wider photo showing the nearest doorway.",
      links: [
        { label: "See the Briarcliff repair", href: "/projects/installation-repair-and-refinish-in-briarcliff-mo" },
        { label: "Add photos to a repair estimate request", href: "/contact#quote-request-form" }
      ]
    },
    image: "/images/project-flooring/robinson-home-galley-kitchen-hardwood-floor.webp",
    imageAlt: "Restored hardwood flooring through a remodeled galley kitchen",
    includes: [
      "Board replacement",
      "Water damage review",
      "Pet stain repair planning",
      "Loose or squeaky board repair",
      "Lace-in repairs",
      "Repair versus refinish guidance"
    ],
    problems: [
      "Water-damaged boards",
      "Pet stains and dark spots",
      "Loose, cupped, cracked, or missing boards",
      "New hardwood areas that need to match old flooring"
    ],
    process: sharedProcess,
    faqs: [
      faqs[3],
      faqs[4],
      {
        question: "Can damaged hardwood boards be replaced?",
        answer:
          "Yes. Damaged boards can often be removed and replaced, then blended through sanding, stain, and finish work."
      },
      {
        question: "Is repair better than replacing the whole floor?",
        answer:
          "Often, yes. The right answer depends on the extent of damage, wood thickness, species availability, and the final look you want."
      }
    ],
    relatedServices: [
      "/hardwood-floor-refinishing-kansas-city",
      "/hardwood-floor-installation-kansas-city",
      "/dustless-hardwood-floor-refinishing-kansas-city"
    ]
  },
  {
    ...servicePlanning.dustless,
    slug: "dustless-hardwood-floor-refinishing-kansas-city",
    href: "/dustless-hardwood-floor-refinishing-kansas-city",
    title: "Dustless Sanding Available",
    seoTitle: "Dustless Hardwood Sanding Kansas City",
    metaDescription:
      "Dustless sanding is available for hardwood floor refinishing projects across Kansas City and surrounding areas.",
    eyebrow: "Dustless Sanding Available",
    h1: "Dustless Sanding Available in Kansas City",
    intro:
      "Dustless sanding is available for a cleaner process that helps protect the home while worn hardwood floors are prepared for stain, finish, and renewed everyday use.",
    image: "/images/project-flooring/apartment-office-hardwood-floor.webp",
    imageAlt: "Clean natural hardwood floors in a bright apartment office",
    includes: [
      "Professional sanding equipment",
      "Cleaner worksite planning",
      "Prep and containment guidance",
      "Refinishing coordination",
      "Stain and finish planning",
      "Final care instructions"
    ],
    problems: [
      "Homeowners worried about sanding dust",
      "High-traffic rooms that need a cleaner refinishing plan",
      "Occupied homes where careful prep matters",
      "Floors ready for sanding, staining, and finish renewal"
    ],
    process: sharedProcess,
    faqs: [
      faqs[2],
      {
        question: "Is dustless sanding available, and is it completely dust-free?",
        answer:
          "Dustless sanding is available, but no sanding process is completely dust-free. Professional dustless equipment can greatly reduce airborne dust compared with traditional sanding."
      },
      faqs[1],
      {
        question: "Is dustless sanding available before changing floor color?",
        answer:
          "Yes. Dustless sanding is available to prepare suitable hardwood floors for stain and finish changes."
      }
    ],
    relatedServices: [
      "/hardwood-floor-refinishing-kansas-city",
      "/hardwood-floor-repair-kansas-city",
      "/hardwood-floor-installation-kansas-city"
    ]
  },
  {
    ...servicePlanning.stairs,
    slug: "hardwood-stairs-railings-kansas-city",
    href: "/hardwood-stairs-railings-kansas-city",
    title: "Stairs & Railings",
    seoTitle: "Hardwood Stairs and Railings Kansas City",
    metaDescription:
      "Noble Hardwoods installs and refinishes hardwood stairs, stair treads, railings, newel posts, balusters, and metal spindles in Kansas City homes.",
    eyebrow: "Stairs & Railings",
    h1: "Hardwood Stairs and Railings in Kansas City",
    intro:
      "Bring the same level of hardwood craftsmanship to stairs, railings, treads, risers, newel posts, balusters, and transitions.",
    image: "/images/projects/hardwood-stairs.jpg",
    imageAlt: "Hardwood stairs with black railings in a Kansas City home",
    includes: [
      "Hardwood stair treads",
      "Risers and landings",
      "Railing updates",
      "Newel posts and balusters",
      "Metal spindle coordination",
      "Stair refinishing and repair"
    ],
    problems: [
      "Worn or dated stair treads",
      "Stairs that do not match updated hardwood floors",
      "Loose, damaged, or mismatched rail components",
      "Homes that need a more finished entry or main staircase"
    ],
    process: sharedProcess,
    faqs: [
      faqs[5],
      {
        question: "Can stairs be refinished to match the floors?",
        answer:
          "Yes. Stairs can often be sanded, stained, and finished to coordinate with surrounding hardwood floors."
      },
      {
        question: "Do you install metal spindles?",
        answer:
          "Yes. Noble Hardwoods can help with stair updates that include wood rail components and metal spindle details."
      },
      {
        question: "Can stair treads be replaced?",
        answer:
          "Yes. Stair tread replacement depends on the existing construction, desired wood, railing details, and finish plan."
      }
    ],
    relatedServices: [
      "/hardwood-floor-installation-kansas-city",
      "/hardwood-floor-refinishing-kansas-city",
      "/custom-hardwood-floors-kansas-city"
    ]
  },
  {
    ...servicePlanning.custom,
    slug: "custom-hardwood-floors-kansas-city",
    href: "/custom-hardwood-floors-kansas-city",
    title: "Custom Hardwood Floors",
    seoTitle: "Custom Hardwood Floors Kansas City",
    metaDescription:
      "Noble Hardwoods creates custom hardwood floors in Kansas City, including herringbone, chevron, wide plank, and distinctive wood floor patterns.",
    eyebrow: "Custom Floors",
    h1: "Custom Hardwood Floors in Kansas City",
    intro:
      "For homes that need something distinctive, Noble Hardwoods plans and installs custom hardwood patterns with careful layout, proportion, and finish detail.",
    image: "/images/project-flooring/apartment-kitchen-hardwood-floor-2.webp",
    imageAlt: "Custom hardwood floors in a modern apartment kitchen",
    includes: [
      "Herringbone hardwood floors",
      "Chevron hardwood floors",
      "Wide plank planning",
      "Feature rooms and transitions",
      "Pattern layout guidance",
      "Custom stain and finish coordination"
    ],
    problems: [
      "Homes that need a more distinctive hardwood detail",
      "Formal rooms, entries, or kitchens needing stronger visual impact",
      "New flooring that should feel designed, not generic",
      "Pattern work that needs precise layout and finish planning"
    ],
    process: sharedProcess,
    faqs: [
      {
        question: "Do you install herringbone hardwood floors?",
        answer:
          "Yes. Herringbone floors require careful planning and layout, and Noble Hardwoods can help determine the right pattern scale for the room."
      },
      {
        question: "What is the difference between herringbone and chevron?",
        answer:
          "Herringbone uses rectangular boards in a broken zigzag pattern. Chevron boards are cut at an angle so the points meet cleanly."
      },
      {
        question: "Can custom floors be stained on site?",
        answer:
          "Yes. Many custom hardwood floors can be sanded, stained, and finished on site for a tailored look."
      },
      {
        question: "Are custom patterns more expensive?",
        answer:
          "Custom patterns usually require more labor, layout time, and material planning than standard straight-laid flooring."
      }
    ],
    relatedServices: [
      "/hardwood-floor-installation-kansas-city",
      "/hardwood-stairs-railings-kansas-city",
      "/hardwood-floor-refinishing-kansas-city"
    ]
  }
];

export const sitemapRoutes = [
  "/",
  "/contact",
  "/services",
  "/projects",
  "/blog",
  "/stain-gallery",
  "/service-areas",
  "/about",
  "/privacy",
  ...featuredProjects.map((project) => project.href),
  ...blogPosts.map((post) => post.href),
  ...servicePages.map((service) => service.href)
];

export function getServicePage(slug: string) {
  return servicePages.find((service) => service.slug === slug);
}

export function getServiceByHref(href: string) {
  return services.find((service) => service.href === href);
}

export function getAbsoluteUrl(path = "/") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalizedPath, business.siteUrl).toString();
}

export function getFeaturedProjectSchema() {
  return featuredProjects.map((project) => ({
    "@type": "CreativeWork",
    name: project.title,
    url: getAbsoluteUrl(project.href),
    image: getAbsoluteUrl(project.image),
    about: "Hardwood flooring project"
  }));
}

export function getReviewSchema() {
  return reviews.map((review) => ({
    "@type": "Review",
    author: {
      "@type": "Person",
      name: review.name
    },
    reviewBody: review.quote,
    itemReviewed: {
      "@type": "HomeAndConstructionBusiness",
      "@id": business.schemaId,
      name: business.name
    }
  }));
}

export function getAreaSchema() {
  const currentCityNames = new Set(serviceAreaPages.map((area) => area.city));
  const plannedAreas = serviceAreas
    .filter((area) => !currentCityNames.has(area))
    .map((area) => ({ "@type": "City", name: area }));

  return [
    ...serviceAreaPages.map((area) => ({
      "@type": "City",
      name: `${area.city}, ${area.state}`
    })),
    ...plannedAreas
  ];
}

export function getBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": business.schemaId,
    name: business.name,
    url: business.siteUrl,
    telephone: business.phone,
    email: business.email,
    areaServed: getAreaSchema(),
    image: getAbsoluteUrl("/images/project-flooring/apartment-kitchen-hardwood-floor-2.webp"),
    logo: getAbsoluteUrl(business.logo),
    sameAs: business.socialProfiles,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: business.openingHours.days,
      opens: business.openingHours.opens,
      closes: business.openingHours.closes
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.geo.latitude,
      longitude: business.geo.longitude
    },
    priceRange: "$$",
    description:
      "Kansas City hardwood flooring company offering refinishing, installation, repair, stairs, railings, and custom hardwood floors, with dustless sanding available."
  };
}
