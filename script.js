(function () {
  "use strict";
  const P = window.PORTFOLIO;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h5v-6h4v6h5V9.5"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
    table: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M9.5 9.5v10"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1.2-3.8 4-5.5 7.5-5.5s6.3 1.7 7.5 5.5"/>',
    tag: '<path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1.5 1.5 0 0 1 0 2.1l-6.4 6.4a1.5 1.5 0 0 1-2.1 0z"/><circle cx="8" cy="8" r="1.4"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
    github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
    "arrow-up-right": '<path d="M7 17 17 7M8 7h9v9"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8.5 7V5.5a1.5 1.5 0 0 1 1.5-1.5h4a1.5 1.5 0 0 1 1.5 1.5V7M3 12.5h18"/>',
    pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    "circle-dot": '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.5"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.3 2.4 3.4 5.2 3.4 8.5s-1.1 6.1-3.4 8.5c-2.3-2.4-3.4-5.2-3.4-8.5S9.7 5.9 12 3.5z"/>',
    at: '<circle cx="12" cy="12" r="3.5"/><path d="M15.5 12v1.5a2.5 2.5 0 0 0 5 0V12a8.5 8.5 0 1 0-3.3 6.7"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',
    copy: '<rect x="8.5" y="8.5" width="12" height="12" rx="2"/><path d="M15.5 8.5V5a1.5 1.5 0 0 0-1.5-1.5H5A1.5 1.5 0 0 0 3.5 5v9A1.5 1.5 0 0 0 5 15.5h3.5"/>',
    "chevrons-right": '<path d="m6 7 5 5-5 5M13 7l5 5-5 5"/>',
    "chevron-up": '<path d="m6 15 6-6 6 6"/>',
    "chevron-down": '<path d="m6 9 6 6 6-6"/>',
    page: '<path d="M6 3.5h8l4 4v13H6z"/><path d="M14 3.5v4h4M9 12h6M9 15.5h6"/>',
    alert: '<path d="M12 4 2.8 19.5h18.4z"/><path d="M12 10v4.5M12 17v.01"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    text: '<path d="M5 6h14M5 12h14M5 18h9"/>',
  };
  const icon = (name, cls = "") => `<svg data-icon="${name}" class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ""}</svg>`;
  function hydrateIcons(root = document) {
    $$("svg[data-icon]", root).forEach((el) => {
      if (el.childElementCount) return;
      el.setAttribute("viewBox", "0 0 24 24");
      el.setAttribute("aria-hidden", "true");
      el.innerHTML = ICONS[el.dataset.icon] || "";
    });
  }

  const KIND = { dados: { label: "Dados e IA", color: "blue" }, web: { label: "Web", color: "purple" } };
  const STATUS = { "Concluído": "gray", "Em andamento": "yellow", "No ar": "green", Beta: "orange" };
  const tag = (text, color = "gray") => `<span class="tag tag-${color}">${text}</span>`;

  function fillPersonal() {
    $$("[data-name]").forEach((e) => (e.textContent = P.name));
    $$("[data-role]").forEach((e) => (e.textContent = P.role));
    $$("[data-location]").forEach((e) => (e.textContent = P.location));
    $$("[data-languages]").forEach((e) => (e.textContent = P.languages));
    $$("[data-intro]").forEach((e) => (e.textContent = P.intro));
    $$("[data-linkedin]").forEach((e) => (e.href = P.linkedin));
    $$("[data-github]").forEach((e) => (e.href = P.github));
    $$("[data-email-link]").forEach((e) => {
      e.href = "mailto:" + P.email;
      if (!e.textContent.trim()) e.textContent = P.email;
    });
    $$("[data-phone-link]").forEach((e) => {
      e.href = "tel:+55" + P.phone.replace(/\D/g, "");
      e.textContent = P.phone;
    });
    $("#edited").textContent = "Atualizado em " + P.updated;
    $("#year").textContent = new Date().getFullYear();
  }

  const state = { view: "galeria", filter: "todos" };
  const visible = () => P.projects.filter((p) => state.filter === "todos" || p.kind === state.filter);

  function coverHTML(p, cls, el = "div") {
    if (!p.cover) {
      return `<${el} class="${cls} is-text" aria-hidden="true"><b>${p.title}</b>${p.problem}</${el}>`;
    }
    const fit = p.coverFit === "contain" ? " is-contain" : "";
    const pos = p.coverPos ? ` style="object-position:${p.coverPos}"` : "";
    return `<${el} class="${cls}${fit}"><img src="${p.cover}" alt="" loading="lazy" decoding="async"${pos}></${el}>`;
  }

  function renderGallery() {
    $("#db-galeria").innerHTML = visible()
      .map((p, i) => `
        <button class="card" type="button" data-open="${p.slug}" style="--i:${i}" aria-label="Abrir ${p.title}">
          ${coverHTML(p, "card-cover", "span")}
          <span class="card-body">
            <span class="card-title">${p.title}</span>
            <span class="card-hl">${p.highlight}</span>
            <span class="card-tags">${tag(KIND[p.kind].label, KIND[p.kind].color)}${p.status !== "Concluído" ? tag(p.status, STATUS[p.status]) : ""}${p.stack.slice(0, 2).map((s) => tag(s)).join("")}</span>
          </span>
        </button>`)
      .join("");
  }

  function renderTable() {
    const rows = visible()
      .map((p) => {
        const link = p.links[0];
        return `<tr>
          <td><button class="row-open" type="button" data-open="${p.slug}">${icon("page")}${p.title}</button></td>
          <td>${tag(KIND[p.kind].label, KIND[p.kind].color)}</td>
          <td class="hl">${p.highlight}</td>
          <td><span class="tags">${p.stack.slice(0, 3).map((s) => tag(s)).join("")}</span></td>
          <td>${tag(p.status, STATUS[p.status])}</td>
          <td class="num">${p.year}</td>
          <td>${link ? `<a href="${link.url}" target="_blank" rel="noopener">${link.label}</a>` : '<span style="color:var(--text-3)">Sem link público</span>'}</td>
        </tr>`;
      })
      .join("");
    $("#db-tabela").innerHTML = `<table>
      <thead><tr>
        <th scope="col">${icon("text")}Nome</th><th scope="col">${icon("layers")}Tipo</th><th scope="col">${icon("spark")}Resultado</th>
        <th scope="col">${icon("tag")}Stack</th><th scope="col">${icon("circle-dot")}Status</th><th scope="col">${icon("calendar")}Ano</th><th scope="col">${icon("link")}Link</th>
      </tr></thead><tbody>${rows}</tbody></table>`;
  }

  function renderDB() {
    renderGallery();
    renderTable();
    const n = visible().length;
    $("#db-count").textContent = `${n} ${n === 1 ? "projeto" : "projetos"}. Clique em um para ver problema, solução, resultados e limitações.`;
  }

  function setupDB() {
    $$(".view").forEach((btn) =>
      btn.addEventListener("click", () => {
        state.view = btn.dataset.view;
        $$(".view").forEach((b) => {
          const on = b === btn;
          b.setAttribute("aria-selected", on);
          b.tabIndex = on ? 0 : -1;
        });
        $("#db-galeria").hidden = state.view !== "galeria";
        $("#db-tabela").hidden = state.view !== "tabela";
      })
    );
    $(".views").addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const tabs = $$(".view");
      const next = tabs[(tabs.indexOf(document.activeElement) + 1) % tabs.length];
      next.focus(); next.click();
    });
    $$(".chip").forEach((chip) =>
      chip.addEventListener("click", () => {
        state.filter = chip.dataset.filter;
        $$(".chip").forEach((c) => c.setAttribute("aria-pressed", c === chip));
        renderDB();
      })
    );
    document.addEventListener("click", (e) => {
      const t = e.target.closest("[data-open]");
      if (t) { e.preventDefault(); openPeek(t.dataset.open, t); }
    });
  }

  function renderSidePages() {
    $("#side-pages").innerHTML = P.projects
      .map((p) => `<a class="side-link" href="#projeto/${p.slug}" data-open="${p.slug}"><i class="kind-dot" style="background:var(--t-${KIND[p.kind].color})" aria-hidden="true"></i><span>${p.title}</span></a>`)
      .join("");
  }

  const peek = $("#peek");
  let current = null;
  let returnFocus = null;

  function peekHTML(p) {
    const list = (arr) => `<ul>${arr.map((x) => `<li>${x}</li>`).join("")}</ul>`;
    const links = p.links.length
      ? p.links.map((l) => `<a href="${l.url}" target="_blank" rel="noopener">${l.label} ↗</a>`).join("")
      : '<span style="color:var(--text-3)">Sem link público</span>';
    return `
      ${p.cover ? coverHTML(p, "peek-cover") : ""}
      <div class="peek-inner">
        <h2 id="peek-title">${p.title}</h2>
        <dl class="props">
          <div class="prop"><dt>${icon("layers")}Tipo</dt><dd>${tag(KIND[p.kind].label, KIND[p.kind].color)}</dd></div>
          <div class="prop"><dt>${icon("circle-dot")}Status</dt><dd>${tag(p.status, STATUS[p.status])}</dd></div>
          <div class="prop"><dt>${icon("tag")}Stack</dt><dd>${p.stack.map((s) => tag(s)).join("")}</dd></div>
          <div class="prop"><dt>${icon("calendar")}Ano</dt><dd>${p.year}</dd></div>
          <div class="prop"><dt>${icon("link")}Links</dt><dd>${links}</dd></div>
        </dl>
        <p class="peek-summary">${p.summary}</p>
        <h3>Problema</h3><p>${p.problem}</p>
        <h3>O que fiz</h3>${list(p.did)}
        <h3>Resultado</h3>${list(p.results)}
        ${p.limits && p.limits.length ? `<div class="peek-limits"><div class="callout">${icon("alert", "callout-icon")}<div><p>Limitações</p>${list(p.limits)}</div></div></div>` : ""}
      </div>`;
  }

  function openPeek(slug, from) {
    const p = P.projects.find((x) => x.slug === slug);
    if (!p) return;
    current = p;
    if (from && !peek.open) returnFocus = from;
    $("#peek-body").innerHTML = peekHTML(p);
    $("#peek-body").scrollTop = 0;
    if (!peek.open) peek.showModal();
    closeSidebar();
    history.replaceState(null, "", "#projeto/" + slug);
    document.title = `${p.title} · ${P.name}`;
    $("#peek-close").focus();
  }

  function closePeek() { if (peek.open) peek.close(); }

  function stepPeek(dir) {
    const list = visible().some((p) => p === current) ? visible() : P.projects;
    const i = list.indexOf(current);
    openPeek(list[(i + dir + list.length) % list.length].slug);
  }

  function setupPeek() {
    $("#peek-close").addEventListener("click", closePeek);
    $("#peek-prev").addEventListener("click", () => stepPeek(-1));
    $("#peek-next").addEventListener("click", () => stepPeek(1));
    peek.addEventListener("click", (e) => { if (e.target === peek) closePeek(); });
    peek.addEventListener("keydown", (e) => {
      if (e.target.closest("a, button") && e.key !== "j" && e.key !== "k") return;
      if (e.key === "j") stepPeek(1);
      if (e.key === "k") stepPeek(-1);
    });
    peek.addEventListener("close", () => {
      history.replaceState(null, "", location.pathname + location.search + "#projetos");
      document.title = "José Ricardo Teixeira · Ciência de Dados e Full Stack";
      if (returnFocus && document.contains(returnFocus)) returnFocus.focus({ preventScroll: true });
      returnFocus = null;
    });
    const fromHash = () => {
      const m = location.hash.match(/^#projeto\/(.+)$/);
      if (m) openPeek(decodeURIComponent(m[1]));
    };
    window.addEventListener("hashchange", fromHash);
    fromHash();
  }

  function renderText() {
    $("#about").innerHTML = P.about.map((t) => `<p>${t}</p>`).join("");
    $("#skills").innerHTML = P.skills
      .map((g) => `<div class="skill-row"><dt>${g.group}</dt><dd>${g.items.map((s) => tag(s, g.color)).join("")}</dd></div>`)
      .join("");
    $("#education").innerHTML = P.education
      .map((e) => `<div class="edu-item"><div class="edu-when">${tag(e.period, e.status)}</div><div><h3>${e.title}</h3><div class="edu-place">${e.place}</div><p>${e.text}</p></div></div>`)
      .join("");
  }

  function openSidebar() {
    $("#sidebar").classList.add("open");
    $("#scrim").hidden = false;
    $("#menu-btn").setAttribute("aria-expanded", "true");
    $("#sidebar-close").focus();
  }
  function closeSidebar() {
    if (!$("#sidebar").classList.contains("open")) return;
    $("#sidebar").classList.remove("open");
    $("#scrim").hidden = true;
    $("#menu-btn").setAttribute("aria-expanded", "false");
  }

  function setupNav() {
    $("#menu-btn").addEventListener("click", openSidebar);
    $("#sidebar-close").addEventListener("click", () => { closeSidebar(); $("#menu-btn").focus(); });
    $("#scrim").addEventListener("click", closeSidebar);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeSidebar(); });
    $$(".side-nav .side-link").forEach((a) => a.addEventListener("click", closeSidebar));

    const links = $$(".side-nav .side-link");
    const ids = links.map((a) => a.getAttribute("href").slice(1));
    const onScroll = () => {
      let active = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) active = id;
      }
      links.forEach((a) => a.setAttribute("aria-current", a.getAttribute("href") === "#" + active));
    };
    document.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function setupTheme() {
    const btn = $("#theme-btn");
    const sync = () => btn.setAttribute("aria-label", document.documentElement.dataset.theme === "dark" ? "Usar tema claro" : "Usar tema escuro");
    btn.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem("tema", next); } catch (_) {}
      sync();
    });
    sync();
  }

  function setupCopy() {
    const toast = $("#toast");
    let timer;
    $("#copy-email").addEventListener("click", async () => {
      let ok = true;
      try { await navigator.clipboard.writeText(P.email); } catch (_) { ok = false; }
      toast.textContent = ok ? "Endereço de e-mail copiado" : "Não deu para copiar. O endereço é " + P.email;
      toast.classList.add("show");
      clearTimeout(timer);
      timer = setTimeout(() => toast.classList.remove("show"), 2600);
    });
  }

  fillPersonal();
  renderText();
  renderSidePages();
  renderDB();
  hydrateIcons();
  setupDB();
  setupPeek();
  setupNav();
  setupTheme();
  setupCopy();
})();
