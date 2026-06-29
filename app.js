const mappings = [
  {
    name: "Scroll Reveal (漸進進場)",
    type: "scroll",
    tech: "vanilla",
    project: "collections/2026-06-27/01-prelaunch-web-comfort-practice-tabs",
    evidence: "assets/effects-lab.js (data-scroll-reveal)",
    reference: { label: "Motion - Scroll Image Reveal", url: "https://motion.dev/examples/react-scroll-image-reveal" },
    prompt: "做 scroll reveal：元素進入視窗 20% 時 opacity 0->1、translateY 24px->0，使用 rAF 節流。",
    seo: "內容文字先在 HTML 內輸出，不可等動畫後才插入；只動 transform/opacity，避免 CLS。"
  },
  {
    name: "Scroll 轉 Horizontal 敘事",
    type: "scroll",
    tech: "vanilla",
    project: "collections/2026-06-27/01-prelaunch-web-comfort-practice-tabs",
    evidence: "assets/effects-lab.js (initHorizontalStory)",
    reference: { label: "Motion - Scroll Horizontal", url: "https://motion.dev/examples/react-scroll-horizontal" },
    prompt: "桌機版把 vertical scroll 映射到 translateX 橫向位移，手機版降階為一般直向。",
    seo: "需保留正常直向 DOM 閱讀順序；小螢幕關閉橫移，避免可讀性與 LCP 下降。"
  },
  {
    name: "Velocity-linked Ticker（速度連動）",
    type: "scroll",
    tech: "vanilla",
    project: "collections/2026-06-27/01-prelaunch-web-comfort-practice-tabs",
    evidence: "assets/effects-lab.js (initVelocityTicker)",
    reference: { label: "Motion - Velocity Linked Offset", url: "https://motion.dev/examples/react-scroll-velocity-linked-offset" },
    prompt: "用 dy/dt 算捲動速度，ticker 位移跟速度連動，並用 lerp 平滑。",
    seo: "僅做裝飾資訊，核心文案不能放在 ticker；限制動畫範圍，避免長任務影響 INP。"
  },
  {
    name: "Spec Drawer（規格抽屜）",
    type: "overlay",
    tech: "vanilla",
    project: "collections/2026-06-27/01-prelaunch-web-comfort-practice-tabs",
    evidence: "effects-lab.html + assets/effects-lab.js (initSpecDrawers)",
    reference: { label: "GSAP Demos", url: "https://demos.gsap.com/explore/" },
    prompt: "點按鈕開 drawer，背景鎖滾，支援遮罩關閉與 ESC 關閉。",
    seo: "抽屜內容若是重要資訊要同頁可索引；避免只放在 click 後才 AJAX 載入。"
  },
  {
    name: "Card Tilt（滑鼠傾斜卡）",
    type: "micro",
    tech: "vanilla",
    project: "collections/2026-06-27/01-prelaunch-web-comfort-practice-tabs",
    evidence: "assets/effects-lab.js (initTiltCards)",
    reference: { label: "GSAP Showcase", url: "https://gsap.com/showcase/" },
    prompt: "pointermove 時根據游標座標做 rotateX/rotateY，pointerleave 回正。",
    seo: "桌機才啟用，手機關閉；卡片標題/連結維持靜態可讀，避免可點區錯位。"
  },
  {
    name: "Magnetic Button（磁吸按鈕）",
    type: "micro",
    tech: "vanilla",
    project: "collections/2026-06-27/01-prelaunch-web-comfort-practice-tabs",
    evidence: "assets/effects-lab.js (initMagneticButtons)",
    reference: { label: "FreeFrontend JS Buttons", url: "https://freefrontend.com/javascript-buttons/" },
    prompt: "按鈕在 hover 區域內做小幅 translate 跟手，離開後平滑回到原位。",
    seo: "位移幅度要小，保持按鈕可點與可聚焦；不可影響主 CTA 可見時間。"
  },
  {
    name: "Tabs（頁籤切換）",
    type: "nav",
    tech: "vanilla",
    project: "collections/2026-06-27/01-prelaunch-web-comfort-practice-tabs",
    evidence: "assets/index-tabs.js (bindTabs)",
    reference: { label: "Atlassian Design System", url: "https://atlassian.design/" },
    prompt: "做無障礙 tabs：切換 aria-selected、hidden、active class，僅顯示一個 panel。",
    seo: "tab 內容建議預先在 HTML 中；不要把完整內容延後注入，避免索引缺失。"
  },
  {
    name: "Sticky Header（滾動導覽狀態）",
    type: "nav",
    tech: "vanilla",
    project: "collections/2026-06-25/01-omegamino-peptide-lab-study",
    evidence: "assets/script.js (initStickyHeader)",
    reference: { label: "Topone", url: "https://www.topone-m.com/" },
    prompt: "scrollY 超過閾值時，header 加 is-scrolled class，變更背景與陰影。",
    seo: "只改樣式不改 DOM 結構，避免 layout shift；導覽連結保持可抓取。"
  },
  {
    name: "FAQ Accordion（單開手風琴）",
    type: "overlay",
    tech: "vanilla",
    project: "collections/2026-06-25/01-omegamino-peptide-lab-study",
    evidence: "assets/script.js (initFaqAccordion)",
    reference: { label: "IBM Carbon", url: "https://carbondesignsystem.com/" },
    prompt: "FAQ 採單開模式，點一個開啟時自動收合其他項。",
    seo: "FAQ 文字應直接存在 HTML，勿改成純圖片；結構化資料可再加 FAQ schema。"
  },
  {
    name: "Product Dot Sync（滑動同步導覽）",
    type: "nav",
    tech: "vanilla",
    project: "collections/2026-06-25/01-omegamino-peptide-lab-study",
    evidence: "assets/script.js (initProductTrackDots)",
    reference: { label: "Motion Docs", url: "https://motion.dev/docs" },
    prompt: "產品滑軌 scroll 時自動同步 active dot，dot click 可 smooth scroll 到項目。",
    seo: "smooth scroll 可用，但章節需有真實錨點與標題階層，讓搜尋引擎理解頁面結構。"
  },
  {
    name: "Intersection Reveal + KPI Countup",
    type: "data",
    tech: "vanilla",
    project: "three-builds/build-02-blueprint-stack",
    evidence: "static/js/main.js (.reveal + [data-kpi])",
    reference: { label: "GSAP Docs", url: "https://gsap.com/docs/v3/GSAP/" },
    prompt: "元素進入視窗後一次性 reveal，KPI 用 requestAnimationFrame 做 0 到目標值數字動畫。",
    seo: "KPI 初始值建議直接輸出可讀文字，再做動畫覆蓋；避免空值等待 JS。"
  },
  {
    name: "Sticky Product Guide（長頁導覽）",
    type: "scroll",
    tech: "vanilla",
    project: "three-builds/build-03-kinetic-modular",
    evidence: "src/render.js ([data-scroll-target] + IntersectionObserver)",
    reference: { label: "Pattern Catalog", url: "https://github.com/google-labs-code/design.md" },
    prompt: "產品長頁做 sticky 章節導覽，scroll 時同步 active 狀態，點導覽 smooth scroll 到章節。",
    seo: "這類長頁最有利 SEO，但要確保每章節有 H2/H3、內文與可索引連結。"
  },
  {
    name: "Smooth Scroll + GSAP ScrollTrigger",
    type: "scroll",
    tech: "gsap",
    project: "demo/Daily_Demos/2026-05-21/bearings-revox",
    evidence: "index.html (Lenis + GSAP + ScrollTrigger)",
    reference: { label: "GSAP + Lenis Pattern", url: "https://demos.gsap.com/demo/swipe-slider/" },
    prompt: "Lenis 處理平滑滾動，GSAP ScrollTrigger 控制段落進場與背景位移。",
    seo: "可用於品牌頁，但商務站要限制在輕量區塊；避免全頁 heavy animation 影響 CWV。"
  },
  {
    name: "Parallax Image（圖片視差）",
    type: "scroll",
    tech: "tooling",
    project: "demo/互動效果清單.md（規劃）",
    evidence: "Ukiyo.js 參考記錄",
    reference: { label: "Ukiyo.js", url: "https://ukiyo-js.dev/" },
    prompt: "overflow hidden 容器內圖片放大 20%，scroll 時 Y 軸位移 ±15%，加 lerp 平滑。",
    seo: "圖片先保留固定尺寸與 aspect-ratio，避免 LCP/CLS 受損；文字區勿被視差遮蓋。"
  },
  {
    name: "Cursor Tracking Preview（游標跟隨預覽）",
    type: "micro",
    tech: "gsap",
    project: "demo/互動效果清單.md（規劃）",
    evidence: "GSAP demo 參考條目",
    reference: { label: "GSAP Cursor Tracking", url: "https://demos.gsap.com/demo/cursor-tracking-image-preview/" },
    prompt: "游標移到列表項目時顯示對應預覽圖，預覽層使用 quickTo 平滑跟隨。",
    seo: "僅作裝飾，不要成為唯一資訊來源；手機版關閉並保留可讀替代內容。"
  }
];

const references = [
  { label: "contentcore.xyz", url: "https://contentcore.xyz/" },
  { label: "curations.supply", url: "https://curations.supply/" },
  { label: "s5-style.com", url: "https://www.s5-style.com/" },
  { label: "muuuuu.org/zh", url: "https://muuuuu.org/zh/" },
  { label: "TemplateMonster", url: "https://www.templatemonster.com/" },
  { label: "Topone", url: "https://www.topone-m.com/" },
  { label: "Motion Examples", url: "https://motion.dev/examples" },
  { label: "GSAP", url: "https://gsap.com/" },
  { label: "Rive", url: "https://rive.app/" },
  { label: "Lottielab", url: "https://lottielab.com/" },
  { label: "Spline", url: "https://spline.design/" },
  { label: "anime.js", url: "https://animejs.com/" }
];

const body = document.getElementById("mappingBody");
const resultCount = document.getElementById("resultCount");
const searchInput = document.getElementById("searchInput");
const typeFilter = document.getElementById("typeFilter");
const techFilter = document.getElementById("techFilter");
const resetBtn = document.getElementById("resetBtn");
const refList = document.getElementById("refList");

function rowTemplate(item) {
  return `
    <tr>
      <td>
        <span class="tag">${item.type}</span><br />
        <strong>${item.name}</strong>
      </td>
      <td><code>${item.project}</code></td>
      <td><code>${item.evidence}</code></td>
      <td><a href="${item.reference.url}" target="_blank" rel="noreferrer">${item.reference.label}</a></td>
      <td>${item.prompt}</td>
      <td>${item.seo}</td>
    </tr>
  `;
}

function refTemplate(ref) {
  return `<li><a href="${ref.url}" target="_blank" rel="noreferrer">${ref.label}</a></li>`;
}

function filterMappings() {
  const q = searchInput.value.trim().toLowerCase();
  const type = typeFilter.value;
  const tech = techFilter.value;

  const filtered = mappings.filter((item) => {
    const matchesType = type === "all" || item.type === type;
    const matchesTech = tech === "all" || item.tech === tech;
    const haystack = [item.name, item.project, item.evidence, item.prompt, item.reference.label].join(" ").toLowerCase();
    const matchesSearch = !q || haystack.includes(q);
    return matchesType && matchesTech && matchesSearch;
  });

  body.innerHTML = filtered.map(rowTemplate).join("");
  resultCount.textContent = `共 ${filtered.length} 筆（總計 ${mappings.length} 筆）`;
}

searchInput.addEventListener("input", filterMappings);
typeFilter.addEventListener("change", filterMappings);
techFilter.addEventListener("change", filterMappings);
resetBtn.addEventListener("click", () => {
  searchInput.value = "";
  typeFilter.value = "all";
  techFilter.value = "all";
  filterMappings();
});

refList.innerHTML = references.map(refTemplate).join("");
filterMappings();
