import assert from "node:assert/strict";
import test from "node:test";
import { linkEvent, visitFor } from "../src/lib/attribution.ts";

const home = new URL("https://www.noblehardwoods.co/");
const contact = new URL("/contact?stain=aged-barrel", home);

test("quote actions cover both form anchors, the gallery and ordinary contact links", () => {
  for (const [href, page] of [
    ["#quote", home], ["/#quote", contact], ["#quote-request-form", contact],
    ["/contact", home], ["/contact?stain=aged-barrel#quote-request-form", home]
  ]) {
    assert.equal(linkEvent(href, page), "quote_cta_click");
  }
  assert.equal(linkEvent("tel:+18163129131", home), "phone_click");
  assert.equal(linkEvent("mailto:info@noblehardwoods.co", home), "email_click");
  assert.equal(linkEvent("https://example.org/contact", home), undefined);
  assert.equal(linkEvent("#faq", contact), undefined);
  assert.equal(linkEvent("/projects", home), undefined);
});

test("a visit keeps the first landing path and campaign across internal navigation", () => {
  const start = new URL("/stain-gallery?utm_source=google&utm_medium=organic&utm_campaign=kc&email=person@example.org", home);
  const original = visitFor(start, 0);
  const visit = visitFor(contact, 60000, JSON.stringify(original));
  assert.deepEqual(visit, {
    landingPage: "/stain-gallery", utmSource: "google", utmMedium: "organic",
    utmCampaign: "kc", lastSeen: 60000
  });
  assert.equal(visitFor(contact, 1800000, JSON.stringify(original)).landingPage, "/contact");
  assert.equal(visitFor(contact, 1000, "bad data").landingPage, "/contact");
});

test("reject contact information and arbitrary URLs as campaign values", () => {
  const visit = visitFor(new URL("/?utm_medium=person@example.org&utm_source=8163129131&utm_campaign=https://example.org", home), 0);
  assert.equal(visit.utmMedium + visit.utmSource + visit.utmCampaign, "");
});
