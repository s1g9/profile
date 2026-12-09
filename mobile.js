(function () {
  // 1. Sticky section tabs with scroll-spy
  const sections = [["services", "Services"], ["free-ai", "Free AI consult"], ["work", "Work"], ["experience", "Experience"], ["skills", "Skills"], ["contact", "Contact"]];
  const tabs = document.createElement("nav");
  tabs.className = "m-tabs"; tabs.setAttribute("aria-label", "Sections");
  tabs.innerHTML = sections.map(([id, label]) => `<a href="#${id}" data-id="${id}">${label}</a>`).join("");
  document.querySelector(".nav").after(tabs);
  const setActive = (id) => tabs.querySelectorAll("a").forEach((a) => {
    const on = a.dataset.id === id;
    if (on && !a.classList.contains("on")) a.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    a.classList.toggle("on", on);
  });
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(([id]) => spy.observe(document.getElementById(id)));

  // 2. Accordions for projects and experience (one open at a time per list)
  const makeAcc = (items, headSel) => {
    items.forEach((item, i) => {
      item.classList.add("m-acc");
      const head = item.querySelector(headSel);
      head.classList.add("m-sum");
      head.setAttribute("role", "button"); head.tabIndex = 0;
      if (i === 0) item.classList.add("open");
      const flip = () => { const o = !item.classList.contains("open"); items.forEach((x) => x.classList.remove("open")); item.classList.toggle("open", o); };
      head.onclick = flip; head.onkeydown = (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), flip());
    });
  };
  if (window.matchMedia("(max-width: 720px)").matches) {
    makeAcc([...document.querySelectorAll(".project")], "h4");
    makeAcc([...document.querySelectorAll(".tl-item")], ".tl-head");
  }

  // 3. Back-to-top button
  const top = document.createElement("a");
  top.className = "m-top"; top.href = "#top"; top.setAttribute("aria-label", "Back to top"); top.textContent = "↑";
  document.body.appendChild(top);
  new IntersectionObserver(([e]) => top.classList.toggle("show", !e.isIntersecting)).observe(document.querySelector(".hero"));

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
