/* Keep the existing AutoDeploy engine intact and add the shared presentation. */
(() => {
  "use strict";
  const scriptUrl = document.currentScript.src;
  const favicon = document.querySelector('link[rel="icon"]');
  if (favicon) favicon.href = new URL("../../work/autodeploy.png", scriptUrl).href;
  
  const labels = ["الخدمات","أدوات ويندوز","تحليل البيانات","الملف المهني"];
  const config = window.SITE_CONFIG || {};
  if (Array.isArray(config.sitesGraph)) config.sitesGraph.forEach((site,i) => { if (labels[i]) site.labelAr = labels[i]; });
  
try {
    document.documentElement.dataset.theme = localStorage.getItem("esam_ds_theme_v1") || "dark";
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
