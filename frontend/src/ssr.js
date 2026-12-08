// Pre-rendering entry (scripts/prerender.mjs): the public addresses and their texts.
import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "./App";
import { SUPPORTED_LANGUAGES } from "./i18n/LanguageContext";
import { landingCopy, LANDING_LANGUAGES } from "./i18n/landingCopy";
import { siteConfig } from "./config/siteConfig";

const SITE = "https://wishio.site";
export const site = { url: SITE, name: "Wishio", image: `${SITE}/wishio-social.jpg`, appStoreId: siteConfig.iosAppStoreUrl.match(/id(\d+)/)[1] };
const ogLocales = { en: "en_US", es: "es_ES", pt: "pt_BR", fr: "fr_FR", de: "de_DE", it: "it_IT", zh: "zh_CN", ja: "ja_JP", ko: "ko_KR", ar: "ar_AR", hi: "hi_IN", ru: "ru_RU", tr: "tr_TR", nl: "nl_NL", pl: "pl_PL", id: "id_ID" };
const hreflang = code => (code === "zh" ? "zh-Hans" : code);
// The landing page exists in the languages with localized screenshots; the privacy policy and terms in every app language.
const routes = [["landing", "/", LANDING_LANGUAGES], ["privacy", "/privacy/", SUPPORTED_LANGUAGES], ["terms", "/terms-and-conditions/", SUPPORTED_LANGUAGES]];

export const pages = routes.flatMap(([group, route, languages]) => [
  { group, route, path: route, language: "en", hreflang: "x-default", ogLocale: "en_US" },
  ...languages.map(language => ({ group, route, path: `/${language}${route}`, language, hreflang: hreflang(language), ogLocale: ogLocales[language], prefixed: true })),
]);

const plain = s => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();

export const render = page => {
  const html = renderToString(<App language={page.language} router={<StaticRouter location={page.path} basename={page.prefixed ? `/${page.language}` : undefined} />} />);
  if (page.group === "landing") {
    const c = landingCopy[page.language] || landingCopy.en;
    return {
      html, title: `Wishio — ${c.title} ${c.highlight}`, description: c.intro,
      jsonLd: { "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Wishio", url: `${SITE}/`, description: c.intro, inLanguage: page.language, applicationCategory: "LifestyleApplication", operatingSystem: "iOS, iPadOS, macOS", downloadUrl: siteConfig.iosAppStoreUrl, installUrl: siteConfig.iosAppStoreUrl, image: site.image, publisher: { "@type": "Organization", name: "Interware", url: "https://interware.dev/" } },
    };
  }
  // Legal pages: their own heading and first paragraph.
  const h1 = plain(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] || "");
  const intro = plain([...html.matchAll(/<p[^>]*>([^<]*)<\/p>/g)].map(m => m[1]).find(p => plain(p).length > 60) || h1);
  return { html, title: `Wishio — ${h1}`, description: intro.slice(0, 200) };
};
