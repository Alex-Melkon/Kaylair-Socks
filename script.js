// Contact email and subject live in config.js

// Contact button → opens the visitor's email app
const emailBtn = document.getElementById("emailBtn");
if (emailBtn) {
  emailBtn.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(EMAIL_SUBJECT)}`;
}

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Nav background after scrolling
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 20);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Scroll-reveal, with a small stagger for siblings
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
);
document.querySelectorAll(".reveal").forEach((el) => {
  const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
  el.style.setProperty("--d", `${siblings.indexOf(el) * 0.08}s`);
  io.observe(el);
});

// Product: flip between the pomegranate side and the Ararat side
const frame = document.getElementById("productFrame");
const sideButtons = document.querySelectorAll(".side-toggle button");
let userPicked = false;
const showSide = (side) => {
  frame.dataset.side = side;
  sideButtons.forEach((b) => {
    const on = b.dataset.side === side;
    b.classList.toggle("active", on);
    b.setAttribute("aria-pressed", on);
  });
};
sideButtons.forEach((b) => b.addEventListener("click", () => { userPicked = true; showSide(b.dataset.side); }));
frame.addEventListener("click", () => {
  userPicked = true;
  showSide(frame.dataset.side === "pomegranate" ? "ararat" : "pomegranate");
});
// Gently auto-flip until the visitor picks a side themselves
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setInterval(() => {
    if (!userPicked) showSide(frame.dataset.side === "pomegranate" ? "ararat" : "pomegranate");
  }, 4500);
}

// Drop the entrance-animation class once it finishes so it doesn't lock transforms
document.querySelectorAll(".load").forEach((el) =>
  el.addEventListener("animationend", (e) => { if (e.target === el) el.classList.remove("load"); })
);

// Gentle parallax tilt on the hero sock (desktop pointer only)
const hero = document.querySelector(".hero-visual");
if (hero && matchMedia("(pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  hero.addEventListener("mousemove", (e) => {
    const r = hero.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    hero.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  });
  hero.addEventListener("mouseleave", () => (hero.style.transform = ""));
  hero.style.transition = "transform .6s cubic-bezier(.22,1,.36,1)";
}
