(function () {
  const mq = window.matchMedia("(max-width: 720px)");
  const p = window.PROFILE;
  const cal = p.contact.calendar || "#contact";

  // 1. Hamburger menu
  const navInner = document.querySelector(".nav-inner");
  const burger = document.createElement("button");
  burger.className = "m-burger"; burger.type = "button"; burger.setAttribute("aria-label", "Menu");
  burger.setAttribute("aria-expanded", "false");
  burger.innerHTML = "<span></span><span></span><span></span>";
  navInner.appendChild(burger);
  const menu = document.createElement("div");
  menu.className = "m-menu";
  menu.innerHTML = [...document.querySelectorAll(".nav nav a:not(.btn)")].map((a) => `<a href="${a.getAttribute("href")}">${a.textContent}</a>`).join("")
    + `<a class="btn" href="${cal}" target="_blank" rel="noopener">Book a free 30-min call</a>`;
  document.querySelector(".nav").appendChild(menu);
  const toggle = (open) => { document.body.classList.toggle("menu-open", open); burger.setAttribute("aria-expanded", open); };
  burger.onclick = () => toggle(!document.body.classList.contains("menu-open"));
  menu.addEventListener("click", (e) => e.target.closest("a") && toggle(false));

  // 2. Swipe carousels with dots
  [["services-list", "Swipe to see all services"], ["free-areas", ""], ["projects-list", "Swipe through case studies"]].forEach(([id, hint]) => {
    const row = document.getElementById(id);
    row.classList.add("m-swipe");
    if (hint && mq.matches) {
      const h = document.createElement("p"); h.className = "m-hint"; h.textContent = hint + " →";
      row.parentElement.insertBefore(h, row);
    }
    const dots = document.createElement("div");
    dots.className = "m-dots";
    dots.innerHTML = [...row.children].map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("");
    row.after(dots);
    row.addEventListener("scroll", () => {
      const i = Math.round(row.scrollLeft / (row.children[0].offsetWidth + 12));
      [...dots.children].forEach((d, j) => d.classList.toggle("on", j === i));
    }, { passive: true });
  });

  // 3. Floating call button after the hero
  const fab = document.createElement("a");
  fab.className = "m-fab"; fab.id = "fab"; fab.href = cal; fab.target = "_blank"; fab.rel = "noopener";
  fab.setAttribute("aria-label", "Book a free 30-minute call"); fab.innerHTML = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>';
  document.body.appendChild(fab);
  new IntersectionObserver(([e]) => fab.classList.toggle("show", !e.isIntersecting)).observe(document.getElementById("cta-email"));

  // Conversion tracking: send a GA4 event for booking / email / LinkedIn clicks
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || typeof window.gtag !== "function") return;
    const href = a.getAttribute("href") || "";
    const where = (a.closest("[data-track], section, header, footer") || {}).id || a.dataset.track || "page";
    if (href.includes("calendar.app.google")) gtag("event", "book_call_click", { cta_location: where });
    else if (href.startsWith("mailto:")) gtag("event", "email_click", { cta_location: where });
    else if (href.includes("linkedin.com")) gtag("event", "linkedin_click", { cta_location: where });
  });
})();
