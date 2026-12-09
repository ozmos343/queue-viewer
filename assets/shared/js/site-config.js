/* site-config.js — one shared site config for this site.
   a fork changes the three values below and nothing else is
   site-specific:
     themeKey — the localStorage key the theme toggle + the head
                bootstrap use (was hardcoded "casuconsulto-theme").
     hubUrl   — the projects hub this site belongs to
                (https://casuconsulto.click). this repo has no hub
                link in its pages; the value is kept so the config
                shape matches the other explorer/reader sites.
     siteUrl  — this site's own canonical url.
                default https://queue.casuconsulto.click.
   pages may set window.SITE_CONFIG before loading this file to
   override any value; otherwise the defaults below apply. */
(function () {
  var defaults = {
    themeKey: "casuconsulto-theme",
    hubUrl: "https://casuconsulto.click",
    siteUrl: "https://queue.casuconsulto.click"
  };
  var cfg = window.SITE_CONFIG || {};
  window.SITE_CONFIG = {
    themeKey: cfg.themeKey || defaults.themeKey,
    hubUrl: cfg.hubUrl || defaults.hubUrl,
    siteUrl: cfg.siteUrl || defaults.siteUrl
  };
})();
