// Client ki VERIFIED details yahan bharein. Khaali field website par nahi dikhegi.
const BUSINESS = { address: "", email: "", gst: "" };

for (const [key, value] of Object.entries(BUSINESS)) {
  if (!value) continue;
  document.querySelectorAll(`[data-biz="${key}"]`).forEach(el => {
    el.hidden = false;
    const slot = el.querySelector("span") || el;
    slot.textContent = value;
  });
}
const menu = document.querySelector(".menu"), nav = document.querySelector("nav");
menu.addEventListener("click", () => menu.setAttribute("aria-expanded", nav.classList.toggle("open")));
nav.addEventListener("click", e => { if (e.target.tagName === "A") nav.classList.remove("open"); });

const items = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: .12 });
  items.forEach(el => io.observe(el));
} else items.forEach(el => el.classList.add("in"));

const steps = document.querySelector(".steps");
if (steps) {
  const draw = () => {
    const r = steps.getBoundingClientRect();
    steps.style.setProperty("--p", Math.min(1, Math.max(0, (innerHeight * .75 - r.top) / r.height)));
  };
  addEventListener("scroll", draw, { passive: true }); draw();
}
// WhatsApp sirf user ke button dabane par khulta hai (koi auto-redirect nahi).
const form = document.querySelector("#enquiry-form");
if (form) form.addEventListener("submit", e => {
  e.preventDefault();
  const d = new FormData(form);
  const text = `Hello, my name is ${d.get("name")}.\nService: ${d.get("service")}\nCity: ${d.get("city") || "-"}\n${d.get("message") || ""}`;
  window.open("https://wa.me/918739885246?text=" + encodeURIComponent(text), "_blank", "noopener");
});

const header = document.querySelector("header");
const solid = () => header.classList.toggle("solid", scrollY > 40);
addEventListener("scroll", solid, { passive: true }); solid();

const bar = document.body.appendChild(Object.assign(document.createElement("div"), { className: "progress" }));
const progress = () => bar.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`;
addEventListener("scroll", progress, { passive: true }); progress();

document.querySelectorAll("[data-service]").forEach(a => a.addEventListener("click", () => {
  document.querySelector('select[name="service"]').value = a.dataset.service;
}));

const tabs = [...document.querySelectorAll('[role="tab"]')];
const pick = tab => tabs.forEach(t => {
  t.setAttribute("aria-selected", t === tab);
  document.getElementById(t.getAttribute("aria-controls")).hidden = t !== tab;
});
tabs.forEach(t => t.addEventListener("click", () => pick(t)));
if (tabs.length) pick(tabs[0]);
