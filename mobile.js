(function () {
  const mq = window.matchMedia("(max-width: 720px)");
  const p = window.PROFILE;
  const cal = p.contact.calendar || "#contact";

  // 1. Sticky bottom call bar
  const bar = document.createElement("div");
  bar.className = "m-bar"; bar.id = "sticky-bar";
  bar.innerHTML = `<a class="btn" href="${cal}" target="_blank" rel="noopener">Book a free 30-min call</a>
    <a class="btn btn-ghost m-mail" href="mailto:${p.contact.email}" aria-label="Email me">✉</a>`;
  document.body.appendChild(bar);
  const hero = document.getElementById("cta-email");
  const contact = document.getElementById("contact");
  let heroVisible = true, contactVisible = false;
  const update = () => bar.classList.toggle("show", mq.matches && !heroVisible && !contactVisible);
  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; update(); }).observe(hero);
  new IntersectionObserver(([e]) => { contactVisible = e.isIntersecting; update(); }, { threshold: 0.2 }).observe(contact);

  // 2. Collapsible project details
  document.querySelectorAll(".project").forEach((card) => {
    const dl = card.querySelector("dl");
    [...dl.children].slice(0, 4).forEach((el) => el.classList.add("m-hide"));
    const btn = document.createElement("button");
    btn.className = "m-toggle"; btn.type = "button"; btn.textContent = "How I did it";
    btn.setAttribute("aria-expanded", "false");
    btn.onclick = () => { const o = card.classList.toggle("open"); btn.setAttribute("aria-expanded", o); btn.textContent = o ? "Hide details" : "How I did it"; };
    card.appendChild(btn);
  });

  // 3. Experience: "+N more" toggle
  document.querySelectorAll(".tl-item").forEach((item) => {
    const n = item.querySelectorAll("li").length - 1;
    if (n < 1) return;
    const btn = document.createElement("button");
    btn.className = "m-toggle"; btn.type = "button"; btn.textContent = `+${n} more`;
    btn.onclick = () => { const o = item.classList.toggle("open"); btn.textContent = o ? "Show less" : `+${n} more`; };
    item.appendChild(btn);
  });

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
