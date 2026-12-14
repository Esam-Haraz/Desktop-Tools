function syncShots(){
  const ar=document.documentElement.lang==="ar";
  for(const img of document.images){
    const file=img.getAttribute("src")||"";
    if(!/(autodeploy|unattendbuilder)(-ar)?\.jpg$/.test(file))continue;
    const target=file.replace(/(-ar)?\.jpg$/,ar?"-ar.jpg":".jpg");
    if(target!==file)img.src=target;
    const link=img.closest(".capture");
    if(link)link.href=target;
  }
}
new MutationObserver(syncShots).observe(document.documentElement,{attributes:true,attributeFilter:["lang","src"],childList:true,subtree:true});
syncShots();
const choices=document.querySelectorAll(".picker button");
choices.forEach((choice,index)=>choice.onclick=()=>choices.forEach((item,i)=>{
  item.setAttribute("aria-pressed",i===index);
  document.querySelector("#show"+i).hidden=i!==index;
}));
// Resolve sibling sites when previewing the four folders together.
if(location.protocol==="file:" || ["localhost","127.0.0.1"].includes(location.hostname)){
  const home=new URL("../../",document.currentScript.src);
  const localize=()=>{
    for(const link of document.querySelectorAll('a[href^="https://esam-haraz.github.io/"]')){
      const path=link.href.slice("https://esam-haraz.github.io/".length);
      if(!/^(hub|portfolio|Desktop-Tools|Data-Analysis)\//.test(path))continue;
      const url=new URL(path,home);
      if(location.protocol==="file:" && url.pathname.endsWith("/"))url.pathname+="index.html";
      link.href=url.href;
    }
  };
  localize();
  new MutationObserver(localize).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["href"]});
}


// Match browser chrome to the current page palette.
function syncChrome(){
  const root=document.documentElement;
  let meta=document.querySelector('meta[name="theme-color"]');
  if(!meta){meta=document.createElement("meta");meta.name="theme-color";document.head.append(meta);}
  meta.content=getComputedStyle(root).getPropertyValue("--paper").trim();
}
syncChrome();
new MutationObserver(syncChrome).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
