// Email links (address is set in config.js)
document.querySelectorAll("[data-email]").forEach((a) => {
  a.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(EMAIL_SUBJECT)}`;
  if ("emailText" in a.dataset) a.textContent = CONTACT_EMAIL;
});
document.getElementById("year").textContent = new Date().getFullYear();

// Statement: split into words that darken as they scroll up the screen
const statement = document.getElementById("statement");
statement.innerHTML = statement.textContent.split(" ").map((w) => `<span>${w}</span>`).join(" ");
const words = [...statement.children];

const nav = document.getElementById("nav");
const onScroll = () => {
  nav.classList.toggle("scrolled", scrollY > 60);
  const progress = (innerHeight * 0.9 - statement.getBoundingClientRect().top) / (innerHeight * 0.5);
  words.forEach((w, i) => w.classList.toggle("dim", i / words.length >= progress));
};
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", onScroll);
onScroll();

// Product carousel: arrows and progress bar
const rail = document.getElementById("rail");
const prev = document.getElementById("prev");
const next = document.getElementById("next");
const bar = document.getElementById("bar");
const railNav = document.querySelector(".rail-nav");
const updateRail = () => {
  const max = rail.scrollWidth - rail.clientWidth;
  railNav.hidden = max < 2;
  prev.disabled = rail.scrollLeft < 2;
  next.disabled = rail.scrollLeft > max - 2;
  bar.style.width = `${((rail.scrollLeft + rail.clientWidth) / rail.scrollWidth) * 100}%`;
};
const step = (dir) => {
  const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  rail.scrollBy({ left: dir * (rail.children[0].offsetWidth + 16), behavior: smooth ? "smooth" : "auto" });
};
prev.addEventListener("click", () => step(-1));
next.addEventListener("click", () => step(1));
rail.addEventListener("scroll", updateRail, { passive: true });
addEventListener("resize", updateRail);
updateRail();
