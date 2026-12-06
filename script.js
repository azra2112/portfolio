/* ============ REPLACE IMAGES HERE ============
   Put a file path ("assets/images/hero.jpg") or a full image URL for each slot.
   Leave "" to keep the designed placeholder. Images load only if the URL works. */
const IMAGES = {
  hero: "",          // aircraft wing / clouds, monochrome
  airline: "",       // runway or aircraft
  solar: "",         // stadium or solar roof
  manufacturing: "", // production line
  analytics: "",     // data interface
  portrait: "",      // YOUR portrait
  architecture: "",  // architecture detail
  books: "",         // books / culture
  materials: "", it: "", econ: "", ergo: ""
};

document.querySelectorAll("[data-slot]").forEach(el => {
  const url = IMAGES[el.dataset.slot];
  if (!url) return;
  const test = new Image();
  test.onload = () => { el.style.backgroundImage = `url("${url}")`; el.classList.add("loaded"); };
  test.src = url; // on error, the designed fallback stays
});

/* Project filters */
const filterBtns = document.querySelectorAll(".filters button");
filterBtns.forEach(b => b.addEventListener("click", () => {
  filterBtns.forEach(x => x.classList.toggle("on", x === b));
  document.querySelectorAll(".proj").forEach(p =>
    p.classList.toggle("hide", b.dataset.f !== "all" && p.dataset.status !== b.dataset.f));
}));

/* Project detail toggle */
document.querySelectorAll(".more").forEach(b => b.addEventListener("click", () => {
  const open = b.closest(".proj").classList.toggle("open");
  b.setAttribute("aria-expanded", open);
}));

/* Scroll reveal */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll(".proj,.polaroid,.groups>div,.process li,.sec-head,details").forEach(el => { el.classList.add("rv"); io.observe(el); });

/* Gentle hero parallax */
const heroImg = document.querySelector(".hero-img");
if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
  addEventListener("scroll", () => { if (scrollY < innerHeight) heroImg.style.backgroundPositionY = `calc(50% + ${scrollY * .08}px)`; }, { passive: true });

/* Bottleneck lab — illustrative data. Edit fixed capacities here. */
const caps = { s1: 80, s3: 90 };
const slider = document.getElementById("cap2");
function update() {
  const c2 = +slider.value;
  const list = [["Station 1", caps.s1, "s1"], ["Station 2", c2, "s2"], ["Station 3", caps.s3, "s3"]];
  const min = Math.min(...list.map(x => x[1]));
  const bns = list.filter(x => x[1] === min);
  document.getElementById("v2").textContent = c2;
  document.getElementById("thru").textContent = min;
  document.getElementById("bn").textContent = bns.map(x => x[0]).join(" & ");
  list.forEach(x => document.getElementById(x[2]).classList.toggle("bn", x[1] === min));
  const others = list.filter(x => x[1] !== min).map(x => x[0]).join(" and ");
  document.getElementById("msg").textContent = bns.length > 1
    ? "Two stations are tied at the lowest capacity, so improving only one of them will not raise throughput."
    : `${bns[0][0]} limits the whole line. ${others || "The others"} can run faster but are held back by it. Raising capacity elsewhere will not increase throughput.`;
}
slider.addEventListener("input", update);
update();
