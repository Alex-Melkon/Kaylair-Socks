// Client preview only: floating switch between the two designs.
// Remove this script from the page once a design has been chosen.
(() => {
  const isOriginal = /original(\.html)?$/.test(location.pathname);
  const style = document.createElement("style");
  style.textContent = `
    .pv-switch { position: fixed; left: 50%; bottom: 20px; transform: translateX(-50%); z-index: 1000;
      display: grid; grid-template-columns: 1fr 1fr; padding: 4px; border-radius: 999px; background: #161213;
      border: 1px solid rgba(255,255,255,.22); box-shadow: 0 12px 34px rgba(0,0,0,.35);
      font: 600 14px/1 system-ui, sans-serif; letter-spacing: 0; }
    .pv-switch::before { content: ""; position: absolute; top: 4px; bottom: 4px; left: 4px; width: calc(50% - 4px);
      border-radius: 999px; background: #fff; transition: transform .22s ease; }
    .pv-switch[data-on="new"]::before { transform: translateX(100%); }
    .pv-switch a { position: relative; padding: 13px 22px; text-align: center; white-space: nowrap; color: #fff;
      text-decoration: none; transition: color .22s; }
    .pv-switch[data-on="original"] a:first-child, .pv-switch[data-on="new"] a:last-child { color: #161213; }
    .pv-switch a:focus-visible { outline: 2px solid #fff; outline-offset: 4px; border-radius: 999px; }
    @media (prefers-reduced-motion: reduce) { .pv-switch::before, .pv-switch a { transition: none; } }
    @media print { .pv-switch { display: none; } }`;
  document.head.append(style);

  const current = isOriginal ? "original" : "new";
  const bar = document.createElement("nav");
  bar.className = "pv-switch";
  bar.setAttribute("aria-label", "Design preview");
  bar.dataset.on = current;
  bar.innerHTML = `<a href="original.html">Original</a><a href="index.html">New design</a>`;
  bar.children[isOriginal ? 0 : 1].setAttribute("aria-current", "page");
  document.body.append(bar);

  // Both designs share section ids, so land on the section being viewed
  const currentSection = () => {
    let hash = "";
    let best = -Infinity;
    ["story", "sock", "symbols", "contact"].forEach((id) => {
      const top = document.getElementById(id)?.getBoundingClientRect().top;
      if (top !== undefined && top < innerHeight * 0.5 && top > best) { best = top; hash = "#" + id; }
    });
    return hash;
  };

  bar.addEventListener("click", (e) => {
    const link = e.target.closest("a");
    if (!link || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const target = link === bar.children[0] ? "original" : "new";
    if (target === current) return;
    bar.dataset.on = target;
    const url = link.getAttribute("href") + currentSection();
    setTimeout(() => { location.href = url; }, 200);
  });
  // Reset the thumb when the browser restores this page with the Back button
  addEventListener("pageshow", () => { bar.dataset.on = current; });
})();
