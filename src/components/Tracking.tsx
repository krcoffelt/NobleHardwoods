"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { currentVisit, linkEvent } from "@/lib/attribution";

type TrackingWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  clarity?: (...args: unknown[]) => void;
};

const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-SMJ9LNP4RZ";
const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
const clarityId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID;

export function AnalyticsScripts() {
  return (
    <>
      {gtmId ? (
        <Script id="gtm-loader" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${gtmId}');
          `}
        </Script>
      ) : null}

      {!gtmId && (
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
      )}

      {clarityId ? (
        <Script id="clarity-loader" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "${clarityId}");
          `}
        </Script>
      ) : null}
    </>
  );
}

// Queue commands even when the Google script is still loading. If a GTM
// container is configured it owns delivery instead of firing a second tag.
let configured = false;
function googleTag() {
  const target = window as TrackingWindow;
  target.dataLayer ??= [];
  target.gtag ??= function () {
    // The Google command queue expects an Arguments object.
    // eslint-disable-next-line prefer-rest-params
    target.dataLayer!.push(arguments);
  };
  if (!configured) {
    const visit = currentVisit();
    const page = new URL(location.pathname, location.origin);
    const query = new URLSearchParams(location.search);
    for (const key of ["gclid", "gbraid", "wbraid"]) {
      const value = query.get(key);
      if (value && /^[a-z0-9_-]{1,256}$/i.test(value)) page.searchParams.set(key, value);
    }
    target.gtag("js", new Date());
    target.gtag("config", gaId, {
      page_location: page.href,
      page_referrer: document.referrer ? new URL(document.referrer).origin : "",
      campaign_source: visit.utmSource || undefined,
      campaign_medium: visit.utmMedium || undefined,
      campaign_name: visit.utmCampaign || undefined
    });
    configured = true;
  }
  return target.gtag;
}

export function TrackInteractions() {
  const pathname = usePathname();
  const lastPage = useRef<string | null>(null);
  useEffect(() => {
    currentVisit();
    if (gtmId) return;
    const tag = googleTag();
    if (lastPage.current && lastPage.current !== pathname) {
      // Refresh context without duplicating GA4's history-based page view.
      tag("config", gaId, {
        update: true,
        send_page_view: false,
        page_location: location.origin + pathname,
        page_referrer: location.origin + lastPage.current
      });
    }
    lastPage.current = pathname;
  }, [pathname]);

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const target = event.target instanceof Element ? event.target.closest("a") : null;
      if (!target) return;

      const href = target.getAttribute("href") || "";
      const eventName = target.dataset.track || linkEvent(href, new URL(location.href));
      if (!eventName) return;
      trackEvent(eventName, {
        placement: target.closest("[data-placement]")?.getAttribute("data-placement") ||
          target.closest("header, footer, nav")?.tagName.toLowerCase() || "content"
      });
    }

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  return null;
}

export function ThankYouTracking() {
  const viewed = useRef(false);
  useEffect(() => {
    if (viewed.current) return;
    viewed.current = true;
    trackEvent("lead_thank_you_view");
  }, []);

  return null;
}

export function trackEvent(eventName: string, params: Record<string, string | number> = {}, done?: () => void) {
  if (typeof window === "undefined") return;
  const target = window as TrackingWindow;
  const fields = {
    ...params,
    page_location: location.origin + location.pathname,
    page_path: location.pathname,
    landing_page: currentVisit().landingPage
  };
  try {
    if (gtmId) {
      (target.dataLayer ??= []).push({
        event: eventName, ...fields,
        ...(done && { eventCallback: done, eventTimeout: 700 })
      });
    } else {
      googleTag()("event", eventName, {
        ...fields, send_to: gaId,
        ...(done && { event_callback: done, event_timeout: 700 })
      });
    }
    target.clarity?.("event", eventName);
  } catch {
    // Blocked analytics must never interrupt the quote flow.
    done?.();
  }
}

export function trackQuoteSubmission(params: Record<string, string | number>) {
  return new Promise<void>((resolve) => {
    const timeout = window.setTimeout(resolve, 800);
    trackEvent("generate_lead", params, () => {
      window.clearTimeout(timeout);
      resolve();
    });
  });
}
