// Distributed with each static site. The initial HTML is the last verified release.
(() => {
  const versions = new Map();
  const apps = ["AutoDeploy","UnattendBuilder"].filter(app =>
    document.querySelector('[data-release="'+app+'"]') || document.querySelector("#pf-cases-stack"));
  let checked = 0;
  async function load(app) {
    const key = "eh.release." + app;
    const valid = tag => /^v?\d+(\.\d+){1,3}$/i.test(tag);
    function display(tag) {
      if (!valid(tag)) return;
      const version = tag.replace(/^v/i,"");
      if (versions.get(app) === version) return;
      versions.set(app,version);
      document.querySelectorAll('[data-release="'+app+'"]').forEach(node => {
        node.textContent = "v"+version;
      });
      window.dispatchEvent(new CustomEvent("eh-version",{detail:{app,version}}));
    }
    try { display(localStorage.getItem(key)); } catch {}
    const controller = new AbortController();
    const timeout = setTimeout(()=>controller.abort(),9000);
    try {
      const url = "https://api.github.com/repos/Esam-Haraz/"+app+"/releases/latest";
      const response = await fetch(url,{cache:"no-cache",signal:controller.signal});
      if(!response.ok) return;
      const data = await response.json();
      if(data.draft || data.prerelease || !valid(data.tag_name)) return;
      const exe = data.assets?.find(asset=>asset.name===app+".exe");
      if(!exe) return;
      display(data.tag_name);
      try { localStorage.setItem(key,data.tag_name); } catch {}
      const origin="https://github.com/Esam-Haraz/"+app+"/releases/download/";
      if(exe.browser_download_url?.startsWith(origin)) {
        document.querySelectorAll(".download-pair a").forEach(link=>{
          if(link.href.includes("/"+app+"/releases/"))link.href=exe.browser_download_url;
        });
      }
      window.dispatchEvent(new CustomEvent("eh-release",{detail:{app,data}}));
      return data;
    } catch { /* Offline or rate limited. Keep the last known release. */ }
    finally {clearTimeout(timeout);}
  }
  window.ehReleases = new Map();
  function refresh(){
    if(document.hidden || Date.now()-checked<60000) return;
    checked=Date.now();
    for(const app of apps)window.ehReleases.set(app,load(app));
  }
  refresh();
  document.addEventListener("visibilitychange",refresh);
  window.addEventListener("online",()=>{checked=0;refresh()});
  setInterval(refresh,15*60*1000);
})();
