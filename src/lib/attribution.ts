// A visit belongs to one browser tab. Only keep campaign fields and paths,
// never the complete URL, form contents or contact details.
const visitKey = "noble.visit.v1";
const idleLimit = 30 * 60 * 1000;

function campaign(value: string | null) {
  return value && /^[\w .+~-]{1,100}$/.test(value) && !/\d{10}/.test(value) ? value : "";
}

export function visitFor(url: URL, now: number, previous?: string | null) {
  const visit = {
    landingPage: url.pathname,
    utmSource: campaign(url.searchParams.get("utm_source")),
    utmMedium: campaign(url.searchParams.get("utm_medium")),
    utmCampaign: campaign(url.searchParams.get("utm_campaign")),
    lastSeen: now
  };
  if (!previous) return visit;
  try {
    const prior = JSON.parse(previous);
    if (typeof prior.lastSeen !== "number" || now < prior.lastSeen ||
        now - prior.lastSeen >= idleLimit || typeof prior.landingPage !== "string" ||
        !/^\/[a-z0-9/-]*$/i.test(prior.landingPage)) return visit;
    return {
      landingPage: prior.landingPage,
      utmSource: campaign(prior.utmSource),
      utmMedium: campaign(prior.utmMedium),
      utmCampaign: campaign(prior.utmCampaign),
      lastSeen: now
    };
  } catch {
    return visit;
  }
}

export function currentVisit() {
  const url = new URL(window.location.href);
  const now = Date.now();
  try {
    const visit = visitFor(url, now, window.sessionStorage.getItem(visitKey));
    window.sessionStorage.setItem(visitKey, JSON.stringify(visit));
    return visit;
  } catch {
    // Storage can be disabled. Submissions must still work.
    return visitFor(url, now);
  }
}

export function linkEvent(href: string, page: URL) {
  if (/^tel:/i.test(href)) return "phone_click";
  if (/^mailto:/i.test(href)) return "email_click";
  if (!href || (href.startsWith("#") && href !== "#quote" && href !== "#quote-request-form")) return;
  let link: URL;
  try {
    link = new URL(href, page);
  } catch {
    return;
  }
  if (link.origin !== page.origin) return;
  if (link.pathname === "/contact" || link.pathname === "/contact/" ||
      (link.pathname === "/" && link.hash === "#quote")) return "quote_cta_click";
}
