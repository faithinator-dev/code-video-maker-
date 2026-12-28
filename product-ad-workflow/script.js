const STORAGE_KEY = "frame-product-ad-workflow";
const fields = ["productName", "productWhat", "productPrice", "productBuyer", "benefit1", "benefit2", "benefit3", "wordsUse", "wordsAvoid"];
const defaults = { productName: "", productWhat: "", productPrice: "", productBuyer: "", benefit1: "", benefit2: "", benefit3: "", wordsUse: "premium, precise, timeless", wordsAvoid: "cheap, best ever, guaranteed" };
let saved = loadData();
const defaultStoryboard = "Scene 1 (0-3s): Extreme closeup, product slowly rotates\nScene 2 (3-6s): Full product reveal, headline enters\nScene 3 (6-10s): Exploded / layered view or feature callouts\nScene 4 (10-13s): Lifestyle angle, benefit text\nScene 5 (13-15s): Final hero shot + call to action";
saved.approvedStoryboard ||= defaultStoryboard;
let activeView = "overview";
let adTimer = null;
let elapsed = 0;
const sceneData = [
  { eyebrow: "THE ART OF DETAIL", headline: "MADE<br>TO LAST.", subhead: "BUILT WITH INTENTION" },
  { eyebrow: "INTRODUCING", headline: "FORM<br>MEETS FUNCTION.", subhead: "DESIGNED TO STAND APART" },
  { eyebrow: "CONSIDER EVERY DETAIL", headline: "PRECISION<br>IN EVERY LINE.", subhead: "CRAFTED WITHOUT COMPROMISE" },
  { eyebrow: "MADE FOR YOUR MOMENT", headline: "A CLASS<br>OF ITS OWN.", subhead: "DESIGNED AROUND YOU" },
  { eyebrow: "YOUR NEXT SIGNATURE", headline: "MAKE IT<br>YOURS.", subhead: "DISCOVER THE COLLECTION" }
];

function loadData() {
  try { return { ...defaults, ...(JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}) }; }
  catch { return { ...defaults }; }
}
function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  document.querySelector(".save-state").innerHTML = "<i></i> Saved locally";
  updateOverview();
}
function notify(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(notify.timeout);
  notify.timeout = setTimeout(() => toast.classList.remove("show"), 2300);
}
function openView(name) {
  activeView = name;
  document.querySelectorAll(".view").forEach(view => view.classList.toggle("active", view.id === `view-${name}`));
  document.querySelectorAll(".nav-link").forEach(link => link.classList.toggle("active", link.dataset.view === name));
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function briefText() {
  const value = id => saved[id]?.trim() || "[not provided]";
  return `Product: ${value("productName")}\nWhat it is: ${value("productWhat")}\nPrice: ${value("productPrice")}\nTarget buyer: ${value("productBuyer")}\nMain benefit 1: ${value("benefit1")}\nMain benefit 2: ${value("benefit2")}\nMain benefit 3: ${value("benefit3")}\nWords to use: ${value("wordsUse")}\nWords to avoid: ${value("wordsAvoid")}`;
}
const brandText = "Colors: black #050505, gold #D4AF37, white #FFFFFF\nFont: bold condensed for headlines, clean sans for small text\nMood: luxury, dark, cinematic\nAspect ratio: 9:16, 1080x1920\nDuration: 15 seconds";
function promptPlanner() {
  return `You are my creative planner for a 15-second luxury product ad, 9:16.\n\nProduct:\n${briefText()}\n\nBrand:\n${brandText}\n\nCreate:\n1. A scene-by-scene storyboard with exact timing that totals 15 seconds\n2. Headline text for each scene, maximum 3 words per scene\n3. Camera movement for each scene\n4. Lighting and background for each scene\n5. What could go wrong visually and how to avoid it\n\nDo not write code or invent product claims, product details, or text that is not supported by the brief. Be specific; no generic advice. I will approve or revise the storyboard before it is built.`;
}
function promptBuilder() {
  return `You are my animation builder. Build a 15-second 9:16 product ad in ONE index.html file using HTML, CSS and JavaScript only. No external libraries.\n\nUse my context below. Do not invent new text.\n\n${briefText()}\n\n${brandText}\n\nApproved storyboard:\n${saved.approvedStoryboard}\n\nRequirements:\n- Canvas size 1080x1920, scaled to fit screen\n- Product image: 01-assets/product-front.png\n- Scene timing exactly as storyboard\n- Smooth ease-in-out movement, slow zoom, fade and slide text\n- Gold particles in background, subtle\n- Add Play and Restart button\n- Comment each scene in code\n\nGive me complete code, then tell me exactly where to save it and how to open it.`;
}
async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    notify(`${label} copied to clipboard.`);
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.append(area);
    area.select();
    const copied = document.execCommand("copy");
    area.remove();
    notify(copied ? `${label} copied to clipboard.` : "Copy was blocked by the browser.");
  }
}
function updateOverview() {
  const name = saved.productName.trim();
  document.getElementById("overviewProduct").textContent = name ? `${name}, in the spotlight.` : "Your product, in the spotlight.";
  document.getElementById("overviewDescription").textContent = saved.productWhat.trim() || "Add a product name and a few key details to give your creative direction a strong foundation.";
}
function restoreFields() {
  fields.forEach(id => { document.getElementById(id).value = saved[id] ?? defaults[id]; });
  document.getElementById("approvedStoryboard").value = saved.approvedStoryboard;
  updateOverview();
}
function checkCount() {
  const qualityBoxes = [...document.querySelectorAll("#view-quality .quality-box")];
  const total = qualityBoxes.filter(box => box.checked).length;
  const smallChecks = [...document.querySelectorAll("#view-overview .quality-box")].filter(box => box.checked).length;
  document.getElementById("qualityCount").textContent = `${total}/6`;
  document.getElementById("checkCount").textContent = `${smallChecks}/4`;
  const approved = total === 6;
  document.getElementById("approveAd").disabled = !approved;
  document.getElementById("approvalMessage").textContent = approved ? "All checks complete. Your call, Director." : "Complete each check when you are satisfied.";
  try { localStorage.setItem(`${STORAGE_KEY}-checks`, JSON.stringify(qualityBoxes.map(box => box.checked))); } catch {}
}
function renderScene(time) {
  const index = time < 3 ? 0 : time < 6 ? 1 : time < 10 ? 2 : time < 13 ? 3 : 4;
  const scene = sceneData[index];
  document.getElementById("adEyebrow").textContent = scene.eyebrow;
  document.getElementById("adHeadline").innerHTML = scene.headline;
  document.getElementById("adSubhead").textContent = scene.subhead;
  document.getElementById("adSceneNum").textContent = `0${index + 1} / 05`;
  document.getElementById("previewTime").innerHTML = `00:${String(Math.floor(time)).padStart(2, "0")} <i>/</i> 00:15`;
  document.getElementById("timelineProgress").style.width = `${Math.min(100, time / 15 * 100)}%`;
  document.getElementById("adProduct").style.transform = `translateX(-50%) rotate(${[-8, 0, 5, -4, 0][index]}deg) scale(${[.94, 1, 1.12, .95, 1.06][index]})`;
}
function stopAd() {
  clearInterval(adTimer);
  adTimer = null;
  document.getElementById("adCanvas").classList.remove("playing");
  document.getElementById("playAd").textContent = "▶";
}
function startAd() {
  if (elapsed >= 15) elapsed = 0;
  document.getElementById("adCanvas").classList.add("playing");
  document.getElementById("playAd").textContent = "Ⅱ";
  renderScene(elapsed);
  adTimer = setInterval(() => {
    elapsed = Math.min(15, elapsed + .1);
    renderScene(elapsed);
    if (elapsed >= 15) stopAd();
  }, 100);
}
document.querySelectorAll("[data-view]").forEach(button => button.addEventListener("click", () => openView(button.dataset.view)));
fields.forEach(id => document.getElementById(id).addEventListener("input", event => {
  saved[id] = event.target.value;
  persist();
}));
document.getElementById("approvedStoryboard").addEventListener("input", event => {
  saved.approvedStoryboard = event.target.value;
  persist();
});
document.getElementById("saveBrief").addEventListener("click", () => { persist(); notify("Product brief saved in this browser."); });
document.getElementById("exportBrief").addEventListener("click", () => {
  const content = `# Product brief\n${briefText()}\n\n# Brand guidelines\n${brandText}\n\n# Creative direction\n${saved.approvedStoryboard}\n`;
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([content], { type: "text/markdown" }));
  link.download = "product-brief.md";
  link.click();
  URL.revokeObjectURL(link.href);
  notify("Brief downloaded as Markdown.");
});
document.getElementById("copyPlanner").addEventListener("click", () => copyText(promptPlanner(), "ChatGPT planner prompt"));
document.getElementById("copyPlannerBottom").addEventListener("click", () => copyText(promptPlanner(), "ChatGPT planner prompt"));
const imagePrompt = "Generate this exact product on a pure black background, studio lighting, gold rim light, centered, no text, no hands, no extra objects. Keep shape and logo exactly the same. Generate front, side and close-up views.";
document.getElementById("copyImagePrompt").addEventListener("click", () => copyText(imagePrompt, "Image generation prompt"));
document.getElementById("copyBuilder").addEventListener("click", () => copyText(promptBuilder(), "Builder prompt"));
document.getElementById("copyBuilderBottom").addEventListener("click", () => copyText(promptBuilder(), "Builder prompt"));
const reviewPrompt = "Review these frames like a luxury ad director. Check:\n1. Is the product centered and sharp?\n2. Does text overlap the product?\n3. Is spacing premium or crowded?\n4. Is any text misspelled or unreadable?\nGive fixes as a numbered list I can paste to a coder.";
document.getElementById("copyReviewPrompt").addEventListener("click", () => copyText(reviewPrompt, "Review prompt"));
document.getElementById("playAd").addEventListener("click", () => adTimer ? stopAd() : startAd());
document.getElementById("restartAd").addEventListener("click", () => { stopAd(); elapsed = 0; renderScene(elapsed); });
document.querySelectorAll("[data-asset]").forEach(input => input.addEventListener("change", () => {
  const file = input.files?.[0];
  if (!file) return;
  const tile = input.closest(".upload-tile");
  tile.querySelector(".upload-preview").style.backgroundImage = `url("${URL.createObjectURL(file)}")`;
  tile.querySelector(".asset-file").textContent = file.name;
  tile.classList.add("has-image");
  if (input.dataset.asset === "front") {
    const image = document.getElementById("adProductImage");
    image.src = URL.createObjectURL(file);
    image.hidden = false;
    document.getElementById("adProductPlaceholder").hidden = true;
  }
}));
document.querySelectorAll(".quality-box").forEach(box => box.addEventListener("change", checkCount));
document.getElementById("resetChecks").addEventListener("click", () => {
  document.querySelectorAll(".quality-box").forEach(box => { box.checked = false; });
  checkCount();
  notify("Approval checks have been reset.");
});
document.getElementById("approveAd").addEventListener("click", () => notify("Final ad approved by the Director."));
document.getElementById("copyImagePrompt").setAttribute("aria-label", "Copy product image-generation prompt");

restoreFields();
try {
  const checks = JSON.parse(localStorage.getItem(`${STORAGE_KEY}-checks`) || "[]");
  [...document.querySelectorAll(".quality-box")].forEach((box, index) => { box.checked = !!checks[index]; });
} catch {}
checkCount();
renderScene(0);
