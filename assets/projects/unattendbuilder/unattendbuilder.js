/* Selected controls mirror the desktop workflow; never execute Windows actions. */
(() => {
  "use strict";
  const root = document.documentElement;
  const $ = id => document.getElementById(id);
  const pair = (en, ar) => ({en, ar});
  const text = value => typeof value === "object" ? value[root.lang === "ar" ? "ar" : "en"] : value;
  const t = key => window.PAGE_I18N[root.lang === "ar" ? "ar" : "en"][key] || key;
  const escape = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  const choice = (value, en, ar) => ({value, label:pair(en,ar)});
  const defaults = {
    os:"11", language:"en-US", keyboard:"0409:00000409", location:"67",
    tpm:false, secureBoot:false, ram:false, cpu:false, storage:false, defender:false,
    edition:"auto", nameMode:"default", computerName:"", timezone:"Egypt Standard Time",
    username:"Admin", group:"Administrators", extensions:true, hidden:true, thisPc:true,
    endTask:false, widgets:false, leftAlign:false, bing:false,
    updates:false, uac:false, smartscreen:false, mouse:false,
    effects:"default", pcIcon:true, filesIcon:false, networkIcon:false, recycleIcon:true, controlIcon:false,
    privacy:"disable_all", sticky:"default", copilot:false, recall:false, xbox:false, clipchamp:false, onedrive:false
  };
  let state = {...defaults};
  let active = 0;
  let dialogKind = "";
  let copyText = "";
  let query = "";
  const sectionsEn = [...document.querySelectorAll("#ub-section-list li")].map(li => [
    li.querySelector("h3").textContent, li.querySelector("p").textContent
  ]);
  const sections = () => root.lang === "ar" ? window.UB_SECTIONS_AR : sectionsEn;
  const select = (id, en, ar, options, note) => ({id,type:"select",label:pair(en,ar),options,note});
  const check = (id, en, ar, note, win11=false, sensitive=false) => ({id,type:"checkbox",label:pair(en,ar),note,win11,sensitive});
  const input = (id, en, ar, note, maxLength) => ({id,type:"text",label:pair(en,ar),note,maxLength});
  const standard = choice("default","Windows default","إعداد ويندوز الافتراضي");
  const fields = [
    [
      select("language","Windows UI language","لغة واجهة ويندوز",[
        choice("en-US","English (United States)","الإنجليزية (الولايات المتحدة)"),
        choice("en-GB","English (United Kingdom)","الإنجليزية (المملكة المتحدة)"),
        choice("ar-EG","Arabic (Egypt)","العربية (مصر)"),
        choice("ar-SA","Arabic (Saudi Arabia)","العربية (السعودية)"),
        choice("fr-FR","French (France)","الفرنسية (فرنسا)"),
        choice("de-DE","German (Germany)","الألمانية (ألمانيا)")
      ],pair("The display language in the example. This does not change the website language.","لغة العرض في المثال، ولا تغيّر لغة الموقع.")),
      select("keyboard","Primary keyboard layout","تخطيط لوحة المفاتيح الرئيسي",[
        choice("0409:00000409","English (US)","الإنجليزية (أمريكا)"),
        choice("0401:00000401","Arabic (101)","العربية (101)"),
        choice("040c:0000040c","French (AZERTY)","الفرنسية (AZERTY)")
      ],pair("The full application supports ordered input layouts.","يدعم البرنامج الكامل ترتيب عدة لوحات مفاتيح.")),
      select("location","Home location","المنطقة",[
        choice("67","Egypt","مصر"),choice("244","United States","الولايات المتحدة"),choice("205","Saudi Arabia","السعودية")
      ])
    ],
    [],
    [
      check("tpm","Bypass TPM check","تجاوز فحص TPM",null,true,true),
      check("secureBoot","Bypass Secure Boot check","تجاوز فحص Secure Boot",null,true,true),
      check("ram","Bypass RAM check","تجاوز فحص الذاكرة",null,true,true),
      check("cpu","Bypass CPU check","تجاوز فحص المعالج",null,true,true),
      check("storage","Bypass storage check","تجاوز فحص مساحة التخزين",null,true,true)
    ],
    [check("defender","Disable Windows Defender","تعطيل ويندوز ديفيندر",pair("Off by default. Disabling antivirus protection increases security risk.","غير مفعّل افتراضياً. تعطيل مضاد الفيروسات يزيد المخاطر الأمنية."),false,true)],
    [select("edition","Edition selection","اختيار النسخة",[
      choice("auto","Firmware key / prompt","مفتاح الجهاز / السؤال أثناء التثبيت"),
      choice("home","Windows Home","Windows Home"),choice("pro","Windows Pro","Windows Pro"),
      choice("education","Windows Education","Windows Education"),choice("enterprise","Windows Enterprise","Windows Enterprise")
    ])],
    [
      select("nameMode","Computer name mode","طريقة تسمية الكمبيوتر",[
        standard,choice("random","Random name (*)","اسم عشوائي (*)"),choice("custom","Custom name","اسم مخصص")
      ]),
      input("computerName","Custom computer name","اسم الكمبيوتر المخصص",pair("1–15 letters, numbers, or hyphens. Must not be entirely numeric.","من 1 إلى 15 حرفاً إنجليزياً أو رقماً أو شرطة، وليس أرقاماً فقط."),15)
    ],
    [select("timezone","Windows time zone","المنطقة الزمنية لويندوز",[
      choice("Egypt Standard Time","Cairo — Egypt Standard Time","القاهرة — Egypt Standard Time"),
      choice("Arab Standard Time","Riyadh — Arab Standard Time","الرياض — Arab Standard Time"),
      choice("GMT Standard Time","London — GMT Standard Time","لندن — GMT Standard Time"),
      choice("Eastern Standard Time","New York — Eastern Standard Time","نيويورك — Eastern Standard Time"),
      choice("UTC","UTC","UTC")
    ])],
    [
      input("username","Local account name","اسم الحساب المحلي",pair("A demo account name only. No password is requested or saved.","اسم حساب توضيحي فقط. لا نطلب كلمة مرور أو نحفظها."),20),
      select("group","Account group","مجموعة الحساب",[
        choice("Administrators","Administrators","المسؤولون"),choice("Users","Users","المستخدمون")
      ])
    ],
    [
      check("extensions","Show file extensions","إظهار امتدادات الملفات"),
      check("hidden","Show hidden files","إظهار الملفات المخفية"),
      check("thisPc","Open File Explorer to This PC","فتح مستكشف الملفات على «هذا الكمبيوتر»"),
      check("endTask","Show taskbar End task","إظهار «إنهاء المهمة» في شريط المهام",pair("Windows 11 only.","لويندوز 11 فقط."),true)
    ],
    [
      check("widgets","Disable Widgets / News","تعطيل الودجت / الأخبار"),
      check("leftAlign","Left-align taskbar","محاذاة شريط المهام لليسار",pair("Windows 11 only.","لويندوز 11 فقط."),true),
      check("bing","Disable Bing web search in Start","تعطيل بحث Bing في قائمة ابدأ")
    ],
    [
      check("updates","Disable Windows Update","تعطيل تحديثات ويندوز",pair("May leave the system without security fixes.","قد يترك النظام بدون إصلاحات أمنية."),false,true),
      check("uac","Disable User Account Control","تعطيل التحكم في حساب المستخدم UAC",pair("Removes an important elevation prompt.","يلغي تنبيهاً مهماً عند طلب صلاحيات مرتفعة."),false,true),
      check("smartscreen","Disable SmartScreen","تعطيل SmartScreen",pair("Reduces protection from untrusted downloads.","يقلل الحماية من التنزيلات غير الموثوقة."),false,true),
      check("mouse","Disable mouse acceleration","تعطيل تسارع الماوس")
    ],
    [select("effects","Visual effects preset","إعداد المؤثرات البصرية",[
      standard,choice("best_appearance","Best appearance","أفضل مظهر"),choice("best_performance","Best performance","أفضل أداء")
    ],pair("The desktop application also offers custom control over 17 individual effects.","يوفّر البرنامج أيضاً التحكم المخصص في 17 مؤثراً بشكل فردي."))],
    [
      check("pcIcon","This PC","هذا الكمبيوتر"),check("filesIcon","User's Files","ملفات المستخدم"),
      check("networkIcon","Network","الشبكة"),check("recycleIcon","Recycle Bin","سلة المحذوفات"),
      check("controlIcon","Control Panel","لوحة التحكم")
    ],
    [select("privacy","Privacy preset","إعداد الخصوصية",[
      choice("disable_all","Disable tracking options","تعطيل خيارات التتبع"),standard
    ],pair("The desktop application also offers per-setting customization.","يوفّر البرنامج أيضاً تخصيص كل خيار على حدة."))],
    [select("sticky","Five-Shift popup","رسالة الضغط على Shift خمس مرات",[
      standard,choice("disable","Disable popup (Flags = 506)","تعطيل الرسالة (Flags = 506)")
    ],pair("The full application also accepts custom flags.","يقبل البرنامج الكامل أيضاً قيماً مخصصة لـ Flags."))],
    [
      check("copilot","Remove Copilot","إزالة Copilot",null,true),
      check("recall","Remove Recall","إزالة Recall",null,true),
      check("xbox","Remove Xbox apps","إزالة تطبيقات Xbox"),
      check("clipchamp","Remove Clipchamp","إزالة Clipchamp",null,true),
      check("onedrive","Remove OneDrive","إزالة OneDrive",pair("Consider cloud-synced files before removing OneDrive in the real application.","راجع الملفات المتزامنة سحابياً قبل إزالة OneDrive في البرنامج الفعلي."))
    ]
  ];
  function visibleIndices() {
    const q = query.trim().toLocaleLowerCase();
    return sections().map((s,i) => ({s,i})).filter(({s}) => !q || s.join(" ").toLocaleLowerCase().includes(q)).map(({i}) => i);
  }
  function renderTabs() {
    const visible = visibleIndices();
    $("ub-tabs").innerHTML = sections().map((s,i) =>
      `<button type="button" class="ub-tab" id="ub-tab-${i}" role="tab" aria-controls="ub-panel" aria-selected="${i===active}" tabindex="${i===active?0:-1}" ${visible.includes(i)?"":"hidden"} data-section="${i}"><span aria-hidden="true">${String(i+1).padStart(2,"0")}</span><span>${escape(s[0])}</span></button>`
    ).join("");
    $("ub-empty").hidden = visible.length !== 0;
    // A filtered list must still have a reachable tab even if the active one is hidden.
    if (!visible.includes(active) && visible.length) $(`ub-tab-${visible[0]}`).tabIndex = 0;
    $("ub-tabs").setAttribute("aria-label", t("sectionsLabel"));
  }
  function fieldMarkup(f) {
    const disabled = (f.win11 && state.os==="10") || (f.id==="computerName" && state.nameMode!=="custom");
    const attr = `id="ub-field-${f.id}" data-field="${f.id}" ${disabled?"disabled":""}`;
    const desc = f.note ? `<small id="ub-help-${f.id}">${escape(text(f.note))}</small>` : "";
    const described = f.note ? `aria-describedby="ub-help-${f.id}"` : "";
    if (f.type==="checkbox") return `<label class="ub-option" for="ub-field-${f.id}"><input type="checkbox" ${attr} ${state[f.id]?"checked":""} ${described}><span><strong>${escape(text(f.label))}</strong>${desc}</span></label>`;
    const control = f.type==="select" ?
      `<select ${attr} ${described}>${f.options.map(o => `<option value="${escape(o.value)}" ${state[f.id]===o.value?"selected":""}>${escape(text(o.label))}</option>`).join("")}</select>` :
      `<input type="text" ${attr} ${described} dir="ltr" value="${escape(state[f.id])}" maxlength="${f.maxLength}" autocomplete="off" spellcheck="false" aria-invalid="${validation(f.id)?"true":"false"}">`;
    return `<div class="ub-field"><label for="ub-field-${f.id}">${escape(text(f.label))}</label>${desc}${control}</div>`;
  }
  function renderPanel() {
    const section = sections()[active];
    const notices = [];
    if (active===1) notices.push(t("manual"));
    if (active===4) notices.push(t("activation"));
    if (active===7) notices.push(t("noCredentials"));
    if (state.os==="10" && fields[active].some(f => f.win11)) notices.push(t("win10Note"));
    $("ub-panel").setAttribute("aria-labelledby", `ub-tab-${active}`);
    $("ub-panel").innerHTML = `<h3>${escape(section[0])}</h3><p class="ub-panel-lead">${escape(section[1])}</p>${notices.map(n=>`<p class="ub-warning">${escape(n)}</p>`).join("")}<div class="ub-fields">${fields[active].map(fieldMarkup).join("")}</div><p class="ub-warning" id="ub-warning" role="status" hidden></p>`;
    $("ub-section-count").textContent = `${t("sectionWord")} ${active+1} ${t("of")} 16`;
    const visible = visibleIndices();
    const pos = visible.indexOf(active);
    $("ub-prev").disabled = pos<=0;
    $("ub-next").disabled = pos<0 || pos>=visible.length-1;
    updateStatus();
  }
  function validation(id) {
    if (id==="computerName" && state.nameMode==="custom") {
      if (!state.computerName.trim()) return t("required");
      if (!/^(?![0-9]+$)[a-z0-9](?:[a-z0-9-]{0,13}[a-z0-9])?$/i.test(state.computerName)) return t("invalidName");
    }
    if (id==="username") {
      const name = state.username;
      if (!name.trim()) return t("required");
      if (name.length>20 || /[\x00-\x1f"\/\\[\]:;|=,+*?<>@]/.test(name) || /^[.\s]|[.\s]$/.test(name) ||
        /^(administrator|guest|defaultaccount|wdagutilityaccount|system|local service|network service|con|prn|aux|nul|com[1-9]|lpt[1-9])$/i.test(name)) return t("invalidUser");
    }
    return "";
  }
  function updateStatus() {
    const errors = ["computerName","username"].map(validation).filter(Boolean);
    $("ub-status").textContent = errors[0] || t("valid");
    $("ub-status").classList.toggle("is-error", Boolean(errors.length));
    $("ub-preview").disabled = Boolean(errors.length);
    for (const id of ["computerName","username"]) {
      const control = $(`ub-field-${id}`);
      if (control) {
        control.setAttribute("aria-invalid", String(Boolean(validation(id))));
        control.setAttribute("aria-describedby", `ub-help-${id} ub-status`);
      }
    }
    const warning = $("ub-warning");
    if (warning) {
      // Keep warnings local to the active section, as in the desktop application.
      warning.hidden = !fields[active].some(f => f.sensitive && state[f.id]);
      warning.textContent = t("warning");
    }
  }
  function chooseSection(index, focus=false) {
    active = index;
    renderTabs();
    renderPanel();
    if (focus) $(`ub-tab-${active}`).focus();
  }
  function xmlExample() {
    const name = state.nameMode==="custom" ? state.computerName : state.nameMode==="random" ? "*" : null;
    return `<?xml version="1.0" encoding="utf-8"?>
<!-- Illustrative excerpt only. Not a complete installation answer file. -->
<!-- Only language, computer name, and time zone are reflected here. -->
<unattend xmlns="urn:schemas-microsoft-com:unattend">
  <settings pass="specialize">
    <component name="Microsoft-Windows-Shell-Setup" processorArchitecture="amd64" publicKeyToken="31bf3856ad364e35" language="neutral" versionScope="nonSxS">
${name ? `      <ComputerName>${escape(name)}</ComputerName>\n` : ""}      <TimeZone>${escape(state.timezone)}</TimeZone>
    </component>
  </settings>
  <settings pass="oobeSystem">
    <component name="Microsoft-Windows-International-Core" processorArchitecture="amd64" publicKeyToken="31bf3856ad364e35" language="neutral" versionScope="nonSxS">
      <UILanguage>${escape(state.language)}</UILanguage>
    </component>
  </settings>
</unattend>`;
  }
  function summary() {
    const rows = [`Windows: ${state.os}`];
    fields.flat().forEach(f => {
      if (f.win11 && state.os==="10") return;
      if (f.id==="computerName" && state.nameMode!=="custom") return;
      const value = f.type==="checkbox" ? t(state[f.id]?"enabled":"disabled") :
        f.type==="select" ? text(f.options.find(o=>o.value===state[f.id]).label) : state[f.id];
      rows.push(`${text(f.label)}: ${value}`);
    });
    return rows.join("\n");
  }
  function buildDialog() {
    $("ub-copy-status").textContent = "";
    $("ub-copy").hidden = dialogKind==="reset";
    $("ub-close").textContent = t(dialogKind==="reset" ? "cancel" : "close");
    if (dialogKind==="xml") {
      $("ub-dialog-title").textContent = t("exampleTitle");
      $("ub-dialog-note").textContent = t("exampleNote");
      copyText = xmlExample();
      $("ub-dialog-body").innerHTML = `<pre dir="ltr" tabindex="0">${escape(copyText)}</pre><h3>${escape(t("selectionSummary"))}</h3><pre dir="auto">${escape(summary())}</pre>`;
    } else if (dialogKind==="ventoy") {
      $("ub-dialog-title").textContent = t("guideTitle");
      $("ub-dialog-note").textContent = t("guideNote");
      copyText = JSON.stringify({auto_install:[{image:`/Windows${state.os}.iso`,template:"/ventoy/autounattend.xml"}]},null,2);
      $("ub-dialog-body").innerHTML = `<ol>${["guide1","guide2","guide3","guide4"].map(k=>`<li>${escape(t(k))}</li>`).join("")}</ol><h3>${escape(t("examplePath"))}</h3><pre dir="ltr" tabindex="0">${escape(copyText)}</pre>`;
    } else {
      $("ub-dialog-title").textContent = t("resetTitle");
      $("ub-dialog-note").textContent = t("resetNote");
      $("ub-dialog-body").innerHTML = `<button class="dt-button" type="button" id="ub-confirm-reset">${escape(t("confirmReset"))}</button>`;
      $("ub-confirm-reset").addEventListener("click", () => {
        state = {...defaults}; query = ""; active = 0;
        $("ub-os").value = state.os; $("ub-search").value = "";
        renderTabs(); renderPanel(); $("ub-dialog").close();
        $("ub-status").textContent = t("resetDone");
      });
    }
  }
  function openDialog(kind) {
    if (kind==="xml" && (validation("computerName") || validation("username"))) return;
    dialogKind = kind;
    buildDialog();
    $("ub-dialog").showModal();
  }
  function syncLanguage() {
    $("ub-search").placeholder = t("search");
    document.querySelectorAll("#ub-section-list li").forEach((li,i) => {
      li.querySelector("h3").textContent = sections()[i][0];
      li.querySelector("p").textContent = sections()[i][1];
    });
    renderTabs(); renderPanel();
    if ($("ub-dialog").open) buildDialog();
  }
  $("ub-tabs").addEventListener("click", event => {
    const button = event.target.closest("[data-section]");
    if (button) chooseSection(Number(button.dataset.section), true);
  });
  $("ub-tabs").addEventListener("keydown", event => {
    const visible = visibleIndices();
    if (!visible.length || !["ArrowDown","ArrowUp","Home","End"].includes(event.key)) return;
    event.preventDefault();
    const pos = Math.max(0, visible.indexOf(Number(event.target.closest("[data-section]")?.dataset.section)));
    const index = event.key==="Home" ? 0 : event.key==="End" ? visible.length-1 :
      (pos+(event.key==="ArrowDown"?1:-1)+visible.length)%visible.length;
    chooseSection(visible[index],true);
  });
  $("ub-search").addEventListener("input", event => {
    query = event.target.value; renderTabs();
    const visible = visibleIndices();
    if (visible.length && !visible.includes(active)) { active=visible[0]; renderTabs(); }
    renderPanel();
  });
  $("ub-os").addEventListener("change", event => {
    state.os = event.target.value;
    if (state.os==="10") fields.flat().filter(f=>f.win11).forEach(f=>{state[f.id]=false;});
    renderPanel();
  });
  function updateField(event) {
    const control = event.target.closest("[data-field]");
    if (!control) return;
    const field = control.dataset.field;
    state[field] = control.type==="checkbox" ? control.checked : control.value;
    if (field==="nameMode") renderPanel();
    else updateStatus();
  }
  $("ub-panel").addEventListener("input",updateField);
  $("ub-prev").addEventListener("click",()=> {
    const list=visibleIndices(), pos=list.indexOf(active);
    if (pos>0) chooseSection(list[pos-1],true);
  });
  $("ub-next").addEventListener("click",()=> {
    const list=visibleIndices(), pos=list.indexOf(active);
    if (pos>=0 && pos<list.length-1) chooseSection(list[pos+1],true);
  });
  $("ub-preview").addEventListener("click",()=>openDialog("xml"));
  $("ub-ventoy").addEventListener("click",()=>openDialog("ventoy"));
  $("ub-reset").addEventListener("click",()=>openDialog("reset"));
  $("ub-close").addEventListener("click",()=>$("ub-dialog").close());
  $("ub-copy").addEventListener("click",async()=> {
    try {
      if (!navigator.clipboard || !window.isSecureContext) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(copyText);
      $("ub-copy-status").textContent=t("copied");
    } catch (_) { $("ub-copy-status").textContent=t("copyFailed"); }
  });
  // The shared engine owns persistence and language changes. Observe, don't duplicate it.
  new MutationObserver(syncLanguage).observe(root,{attributes:true,attributeFilter:["lang"]});
  new MutationObserver(()=> {
    $("ub-demo").dataset.theme=root.dataset.theme;
    document.querySelector('meta[name="theme-color"]').content=getComputedStyle(root).getPropertyValue("--paper").trim();
  }).observe(root,{attributes:true,attributeFilter:["data-theme"]});
  $("ub-demo").hidden=false;
  syncLanguage();
})();
