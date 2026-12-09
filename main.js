(function () {
  const p = window.PROFILE;
  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const mailto = `mailto:${p.contact.email}?subject=${encodeURIComponent("Part-time project enquiry")}`;

  $("brand").textContent = p.name;
  $("name").textContent = p.name;
  $("headline").textContent = p.headline;
  $("tagline").textContent = p.tagline;
  $("availability").textContent = p.availability;
  $("location").textContent = p.location;
  $("badge").textContent = p.badge ? "★ " + p.badge : "";
  $("footer-name").textContent = p.name;
  $("year").textContent = new Date().getFullYear();
  $("cta-email").href = p.contact.calendar || mailto;
  if (p.contact.calendar) {
    // Header button opens the booking page directly (falls back to #contact if no calendar is set)
    Object.assign($("nav-book"), { href: p.contact.calendar, target: "_blank", rel: "noopener" });
  }
  if (p.contact.resumePdf) {
    $("cta-cv").href = p.contact.resumePdf;
    $("cta-cv").hidden = false;
  }

  $("stats").innerHTML = p.stats
    .map((s) => `<div class="stat"><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`)
    .join("");

  $("services-list").innerHTML = p.services
    .map((s) => `<article class="card"><h4>${esc(s.title)}</h4><p>${esc(s.body)}</p></article>`)
    .join("");

  const f = p.freeProjects;
  if (f) {
    $("free-title").textContent = f.title;
    $("free-body").textContent = f.body;
    $("free-areas").innerHTML = f.areas
      .map((a) => `<div class="free-area"><h4>${esc(a.name)}</h4><p>${esc(a.desc)}</p></div>`)
      .join("");
    $("free-note").textContent = f.note || "";
    $("free-cta").href = p.contact.calendar || mailto;
  } else {
    $("free-ai").hidden = true;
  }

  $("projects-list").innerHTML = p.projects
    .map(
      (pr) => `<article class="card project">
        <div class="tags">${pr.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
        <h4>${esc(pr.title)}</h4>
        <dl>
          <dt>Problem</dt><dd>${esc(pr.problem)}</dd>
          <dt>Built</dt><dd>${esc(pr.built)}</dd>
          <dt>Result</dt><dd class="result">${esc(pr.result)}</dd>
        </dl>
      </article>`
    )
    .join("");

  $("experience-list").innerHTML = p.experience
    .map(
      (e) => `<div class="tl-item">
        <div class="tl-head"><h4>${esc(e.role)} · <span>${esc(e.company)}</span></h4><span class="muted">${esc(e.period)}</span></div>
        <ul>${e.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>
      </div>`
    )
    .join("");

  $("skills-list").innerHTML = Object.entries(p.skills)
    .map(
      ([group, items]) =>
        `<div class="skill-group"><h5>${esc(group)}</h5><div class="chips">${items
          .map((i) => `<span>${esc(i)}</span>`)
          .join("")}</div></div>`
    )
    .join("");

  $("education-list").innerHTML = p.education
    .map((e) => `<div class="edu"><strong>${esc(e.degree)}</strong><br>${esc(e.school)} <span class="muted">· ${esc(e.period)}</span>${e.note ? `<br><span class="muted">${esc(e.note)}</span>` : ""}</div>`)
    .join("");

  $("engagement-list").innerHTML = p.engagement.map((x) => `<li>${esc(x)}</li>`).join("");

  const links = [
    p.contact.calendar && ["Book a 30-min intro call", p.contact.calendar, "btn"],
    ["Email me", mailto, p.contact.calendar ? "btn btn-ghost" : "btn"],
    p.contact.linkedin && ["LinkedIn", p.contact.linkedin, "btn btn-ghost"],
    p.contact.github && ["GitHub", p.contact.github, "btn btn-ghost"],
  ].filter(Boolean);
  $("contact-links").innerHTML = links
    .map(([label, href, cls]) => `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener">${esc(label)}</a>`)
    .join("");
})();
