/* Keep the existing AutoDeploy engine intact and add the shared presentation. */
(() => {
  "use strict";
  const scriptUrl = document.currentScript.src;
  const favicon = document.querySelector('link[rel="icon"]');
  if (favicon) favicon.href = new URL("./icon.svg", scriptUrl).href;
  const version = "v1.1";
  const labels = ["الخدمات","أدوات ويندوز","تحليل البيانات","الملف المهني"];
  const config = window.SITE_CONFIG || {};
  if (Array.isArray(config.sitesGraph)) config.sitesGraph.forEach((site,i) => { if (labels[i]) site.labelAr = labels[i]; });
  // The original pre-rendered page used an incorrect release label.
  document.querySelectorAll("#nav-ver-badge,#meta-version,#changelog-tag,.ds-release-tag").forEach(el => { el.textContent = version; });
  if (window.PAGE_I18N) {
    for (const lang of ["en","ar"]) {
      const dictionary = window.PAGE_I18N[lang];
      if (dictionary && typeof dictionary.changelogTag === "string") dictionary.changelogTag = dictionary.changelogTag.replace(/v1\.2\.0/g, version);
    }
  }
  try {
    document.documentElement.dataset.theme = localStorage.getItem("esam_ds_theme_v1") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  } catch (_) {}
  const core = document.createElement("script");
  core.src = new URL("./autodeploy-core.js", scriptUrl).href;
  core.addEventListener("load", () => {
    const presentation = document.createElement("script");
    presentation.src = new URL("../../desktop.js", scriptUrl).href;
    document.head.append(presentation);
  }, {once:true});
  document.head.append(core);
})();
