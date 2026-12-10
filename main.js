// Renders the page from window.SITE (content.js). No libraries, works from file:// or any static host.
(() => {
  const S = window.SITE;
  const $ = (s) => document.querySelector(s);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const showCreative = !!S.config.showCreativeServices;
  const fmtUsd = (n) => "$" + n.toLocaleString("en-US");
  const fmtInr = (n) => "₹" + n.toLocaleString("en-IN");

  // nav + hero
  $("#navName").textContent = S.person.name;
  $("#footerName").textContent = `© ${new Date().getFullYear()} ${S.person.name} · ${S.person.role}`;
  $("#heroEyebrow").textContent = S.hero.eyebrow;
  $("#heroTitle").textContent = S.hero.title;
  $("#heroLead").textContent = S.hero.lead;
  $("#heroAvailability").textContent = S.hero.availability;
  $("#heroFacts").innerHTML = S.hero.facts.map((f) => `<li><b>${esc(f.value)}</b><span>${esc(f.label)}</span></li>`).join("");

  const tech = ["Java 8–21", "Spring Boot", "Java EE / EJB", "JAX-RS", "Hibernate / JPA", "Oracle PL/SQL", "PostgreSQL", "MySQL", "Kafka", "Redis", "React", "TypeScript", "Python", "Docker", "GitHub Actions", "AWS"];
  $("#techStrip").innerHTML = tech.map((t) => `<span>${esc(t)}</span>`).join("");

  // services
  const serviceCard = (s, i) => `<article class="card reveal"><div class="icon">${String(i + 1).padStart(2, "0")}</div>
    <h3>${esc(s.title)}</h3><p>${esc(s.text)}</p><div class="tags">${s.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div></article>`;
  $("#serviceCards").innerHTML = S.services.map(serviceCard).join("");
  if (showCreative) {
    $("#creativeBlock").hidden = false;
    $("#creativeCards").innerHTML = S.creativeServices.map(serviceCard).join("");
  }

  // work
  const kindClass = (k) => (k.startsWith("Demo") ? "demo" : k.startsWith("Personal") ? "personal" : "professional");
  const categories = S.portfolioCategories.filter((c) => showCreative || !c.creative);
  const countFor = (id) => S.portfolio.filter((p) => p.categories.includes(id)).length;
  const visibleCats = categories.filter((c) => countFor(c.id) > 0 || showCreative);
  let activeCat = "all";

  function renderFilters() {
    const all = [{ id: "all", label: "All", n: S.portfolio.length }].concat(visibleCats.map((c) => ({ id: c.id, label: c.label, n: countFor(c.id) })));
    $("#workFilters").innerHTML = all.map((c) => `<button class="filter" role="tab" data-cat="${c.id}" aria-selected="${c.id === activeCat}">${esc(c.label)}<span class="count">${c.n}</span></button>`).join("");
  }

  function renderWork() {
    const items = S.portfolio.filter((p) => activeCat === "all" || p.categories.includes(activeCat));
    $("#workGrid").innerHTML = items.map((p) => {
      const img = p.image
        ? `<div class="work-img"><img src="${esc(p.image)}" alt="Screenshot: ${esc(p.title)}" loading="lazy"></div>`
        : `<div class="work-img placeholder">${esc(p.tech.slice(0, 3).join(" · "))}</div>`;
      const code = p.codeUrl ? `<a href="${esc(p.codeUrl)}" target="_blank" rel="noopener">View code on GitHub →</a>` : "";
      return `<article class="work reveal in">${img}<div class="work-body">
        <span class="kind ${kindClass(p.kind)}">${esc(p.kind)}</span>
        <h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p>
        ${p.points && p.points.length ? `<ul>${p.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        <div class="tags">${p.tech.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        ${p.note ? `<p class="note">${esc(p.note)}</p>` : ""}
        ${code ? `<div class="links">${code}</div>` : ""}</div></article>`;
    }).join("") || `<p class="empty">Samples for this category are in progress.</p>`;
  }
  $("#workFilters").addEventListener("click", (e) => {
    const b = e.target.closest(".filter"); if (!b) return;
    activeCat = b.dataset.cat; renderFilters(); renderWork();
  });
  renderFilters(); renderWork();

  // pricing
  let activePrice = 0;
  function renderPricing() {
    $("#priceTabs").innerHTML = S.pricing.map((p, i) => `<button class="filter" role="tab" data-i="${i}" aria-selected="${i === activePrice}">${esc(p.service)}</button>`).join("");
    $("#priceGrid").innerHTML = S.pricing[activePrice].packages.map((k) => {
      const amount = k.usd ? `<div class="amount">${fmtUsd(k.usd)} <small>fixed</small></div><div class="inr">India: ${fmtInr(k.inr)} · ${k.days} day delivery</div>`
        : `<div class="amount">Custom</div><div class="inr">Quoted after assessment</div>`;
      return `<div class="price${k.featured ? " featured" : ""}"><h3>${esc(k.name)}</h3>${amount}
        <ul>${k.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <a class="btn" href="#contact" data-topic="${esc(S.pricing[activePrice].service)} · ${esc(k.name)}">Choose ${esc(k.name)}</a></div>`;
    }).join("");
  }
  $("#priceTabs").addEventListener("click", (e) => {
    const b = e.target.closest(".filter"); if (!b) return;
    activePrice = Number(b.dataset.i); renderPricing();
  });
  $("#priceGrid").addEventListener("click", (e) => {
    const a = e.target.closest("[data-topic]"); if (!a) return;
    const sel = $("#topicSelect"); const opt = Array.from(sel.options).find((o) => o.value === a.dataset.topic);
    if (opt) sel.value = opt.value;
  });
  renderPricing();

  // process, about, faq
  $("#processSteps").innerHTML = S.process.map((p) => `<li class="reveal"><span class="num">${esc(p.step)}</span><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></li>`).join("");
  $("#aboutTitle").textContent = `Hi, I'm ${S.person.shortName}.`;
  $("#aboutText").innerHTML = S.about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("");
  $("#principles").innerHTML = S.about.principles.map((p) => `<div class="principle reveal"><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div>`).join("");
  $("#faq").innerHTML = S.faq.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("");

  // contact
  const links = [{ label: "Email", url: `mailto:${S.person.email}` }].concat(S.person.links.filter((l) => l.url));
  $("#contactLinks").innerHTML = links.map((l) => `<a href="${esc(l.url)}"${l.url.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${esc(l.label)}</a>`).join("");
  const topics = [];
  S.services.forEach((s) => topics.push(s.title));
  if (showCreative) S.creativeServices.forEach((s) => topics.push(s.title));
  S.pricing.forEach((p) => p.packages.forEach((k) => topics.push(`${p.service} · ${k.name}`)));
  topics.push("Something else");
  $("#topicSelect").innerHTML = topics.map((t) => `<option value="${esc(t)}">${esc(t)}</option>`).join("");
  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    const subject = encodeURIComponent(`Project enquiry: ${d.topic}`);
    const body = encodeURIComponent(`Hi ${S.person.shortName},\n\n${d.details}\n\nThanks,\n${d.name}`);
    location.href = `mailto:${S.person.email}?subject=${subject}&body=${body}`;
  });

  // mobile menu
  const menuBtn = $(".menu-btn"), nav = $("#navLinks");
  menuBtn.addEventListener("click", () => { const open = nav.classList.toggle("open"); menuBtn.setAttribute("aria-expanded", open); });
  nav.addEventListener("click", (e) => { if (e.target.tagName === "A") { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); } });

  // reveal on scroll
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.12 });
    document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
  }
})();
