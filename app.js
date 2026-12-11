import {
  PORTAL_META,
  ROYALTY_KPIS,
  RESEARCH_MAPPING,
  REGULATIONS,
  CASE_PARTIES,
  CASE_TIMELINE,
  SYSTEM_GAPS,
  ARCH_NODES,
  SI_ROLES,
  RECOMMENDATIONS,
  GLOSSARY,
  QA_DEFENSE,
  REFERENCES
} from "./data/portal-data.js";

// ---------- Helpers ----------
function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function highlightMatch(text, query) {
  const safe = escapeHtml(text);
  if (!query) return safe;
  const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`(${escapedQuery})`, "gi");
  return safe.replace(re, "<mark>$1</mark>");
}

// ---------- State ----------
const TEAM_PASS_HASH = "6e0847f64f96bd56a47260fdc3722fb57e0b8e0d3e7b9d6ccfe68ac48129e735";
let isTeamMode = sessionStorage.getItem("k2_team_unlocked") === "1";
let activeTab = "ringkasan";
let activeRegFilter = "all";
let selectedArchId = ARCH_NODES[2].id; // Default highlight: SILM Core Engine
let selectedMemberNo = PORTAL_META.members[0].no;
let allRegExpanded = false;
let allQaExpanded = false;

async function sha256Hex(text) {
  if (window.crypto && window.crypto.subtle && window.isSecureContext) {
    const buf = new TextEncoder().encode(text);
    const hashBuf = await window.crypto.subtle.digest("SHA-256", buf);
    return Array.from(new Uint8Array(hashBuf))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }
  // Fallback for non-HTTPS local preview if subtle is unavailable
  return text === "zakiganteng" ? TEAM_PASS_HASH : "";
}

const VALID_TABS = ["ringkasan", "regulasi", "kasus", "arsitektur", "qa"];

async function copyTextSafe(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {}
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch (_) {
    return false;
  }
}

// ---------- Tab Switching (with URL Hash History) ----------
function switchTab(tabId, focusElementId = null, updateHash = true) {
  if (!VALID_TABS.includes(tabId)) tabId = "ringkasan";
  activeTab = tabId;
  if (updateHash && window.location.hash !== `#${tabId}`) {
    history.pushState(null, "", `#${tabId}`);
  }
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    const isMatch = btn.dataset.tab === tabId;
    btn.classList.toggle("active", isMatch);
    btn.setAttribute("aria-selected", isMatch ? "true" : "false");
  });

  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("hidden", panel.id !== `panel-${tabId}`);
  });

  if (focusElementId) {
    setTimeout(() => {
      const target = document.getElementById(focusElementId);
      if (target) {
        if (target.classList.contains("acc-item")) {
          target.classList.add("open");
          const trigger = target.querySelector(".acc-trigger");
          if (trigger) trigger.setAttribute("aria-expanded", "true");
        }
        target.scrollIntoView({ behavior: "smooth", block: "center" });
        target.style.outline = "3px solid #141414";
        setTimeout(() => {
          target.style.outline = "";
        }, 1600);
      }
    }, 60);
  }
}

// ---------- Render Tab 1: Ringkasan ----------
function renderSummaryTab() {
  const kpiGrid = document.getElementById("kpi-grid");
  kpiGrid.innerHTML = ROYALTY_KPIS.map(
    (kpi) => `
    <article class="nb-card pad ${kpi.color}" id="${kpi.id}">
      <div class="kpi-value">${escapeHtml(kpi.value)}</div>
      <div class="kpi-label">${escapeHtml(kpi.label)}</div>
      <p class="kpi-desc">${escapeHtml(kpi.desc)}</p>
      <span class="kpi-source">${escapeHtml(kpi.source)}</span>
    </article>
  `
  ).join("");

  const rmGrid = document.getElementById("rm-grid");
  rmGrid.innerHTML = RESEARCH_MAPPING.map(
    (rm) => `
    <article class="nb-card pad" id="rm-${rm.no}">
      <span class="pill yellow">Rumusan ${rm.no}</span>
      <p class="text-sm" style="font-weight:700; margin:10px 0 8px;">${escapeHtml(rm.question)}</p>
      <p class="text-xs muted" style="margin:0 0 14px;"><strong>Tujuan:</strong> ${escapeHtml(rm.goal)}</p>
      <button type="button" class="btn btn-sm btn-blue rm-jump-btn" data-target-tab="${rm.tabTarget}">
        ${escapeHtml(rm.tabLabel)} →
      </button>
    </article>
  `
  ).join("");

  document.querySelectorAll(".rm-jump-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.targetTab));
  });

  renderTeamSection();
}

function renderTeamSection() {
  const teamGrid = document.getElementById("team-grid");
  const briefCard = document.getElementById("member-brief-card");
  const sectionPill = document.getElementById("team-section-pill");
  const sectionTitle = document.getElementById("team-section-title");

  if (!isTeamMode) {
    sectionPill.textContent = "Slide 1 • Penyusun";
    sectionTitle.textContent = "Tim Penyusun Kelompok 2";
    briefCard.classList.add("hidden");
    teamGrid.innerHTML = PORTAL_META.members
      .map(
        (m) => `
      <article class="member-card" style="cursor:default;">
        <div class="member-head ${m.color}">
          <span>ANGGOTA ${m.no} • ${escapeHtml(m.role)}</span>
          <span>${escapeHtml(m.slidesOwned)}</span>
        </div>
        <div class="member-body">
          <div style="font-weight:800; font-size:0.95rem;">${escapeHtml(m.name)}</div>
          <div class="font-mono text-xs muted" style="margin:2px 0 8px;">NIM ${escapeHtml(m.nim)}</div>
          <div class="text-xs" style="color:#27272A;">${escapeHtml(m.scope)}</div>
        </div>
      </article>
    `
      )
      .join("");
    return;
  }

  sectionPill.textContent = "Mode Tim • Slide 1";
  sectionTitle.textContent = "Panduan Tim (Klik Nama)";
  briefCard.classList.remove("hidden");

  teamGrid.innerHTML = PORTAL_META.members
    .map(
      (m) => `
      <button type="button" class="member-card ${m.no === selectedMemberNo ? "selected" : ""}" data-member-no="${m.no}" aria-pressed="${m.no === selectedMemberNo ? "true" : "false"}">
        <div class="member-head ${m.color}">
          <span>ANGGOTA ${m.no} • ${escapeHtml(m.role)}</span>
          <span>${escapeHtml(m.slidesOwned)}</span>
        </div>
        <div class="member-body">
          <div style="font-weight:800; font-size:0.95rem;">${escapeHtml(m.name)}</div>
          <div class="font-mono text-xs muted" style="margin:2px 0 8px;">NIM ${escapeHtml(m.nim)}</div>
          <div class="text-xs" style="color:#27272A;">${escapeHtml(m.scope)}</div>
        </div>
      </button>
    `
    )
    .join("");

  teamGrid.querySelectorAll(".member-card").forEach((card) => {
    card.addEventListener("click", () => {
      selectedMemberNo = card.dataset.memberNo;
      renderTeamSection();
    });
  });

  const activeMember = PORTAL_META.members.find((m) => m.no === selectedMemberNo) || PORTAL_META.members[0];
  document.getElementById("member-brief-title").textContent = `Panduan Penyaji: ${activeMember.name} (${activeMember.role})`;
  document.getElementById("member-brief-slides").textContent = activeMember.slidesOwned;

  const linkedQas = QA_DEFENSE.filter((q) => activeMember.relatedQaIds.includes(q.id));
  document.getElementById("member-brief-body").innerHTML = `
    <div class="two-col-detail" style="margin-top:0;">
      <div class="detail-box yellow">
        <strong>Poin Bicara:</strong>
        <ul class="text-sm" style="padding-left:18px; margin:6px 0 0;">
          ${activeMember.talkingPoints.map((tp) => `<li style="margin-bottom:5px;">${escapeHtml(tp)}</li>`).join("")}
        </ul>
      </div>
      <div class="detail-box pink">
        <strong>Pertanyaan Terkait:</strong>
        <div style="display:flex; flex-direction:column; gap:8px; margin-top:8px;">
          ${linkedQas
            .map(
              (qa) => `
            <button type="button" class="btn btn-sm" style="justify-content:flex-start; text-align:left; white-space:normal; line-height:1.35; padding:8px 10px; width:100%;" data-jump-qa="${qa.id}">
              → ${escapeHtml(qa.question.slice(0, 95))}${qa.question.length > 95 ? "..." : ""}
            </button>
          `
            )
            .join("")}
        </div>
      </div>
    </div>
  `;

  document.querySelectorAll("[data-jump-qa]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab("qa", btn.dataset.jumpQa));
  });
}

// ---------- Render Tab 2: Regulasi ----------
const DEFAULT_OPEN_REG_IDS = ["uu-ps-23-5", "pp-ps-4-15"];
const DEFAULT_OPEN_QA_IDS = ["qa-1", "qa-2"];

function renderRegulations() {
  const regList = document.getElementById("reg-list");
  const filtered = REGULATIONS.filter((item) => {
    if (activeRegFilter === "all") return true;
    return item.category.includes(activeRegFilter);
  });

  regList.innerHTML = filtered
    .map((item) => {
      const isOpen = allRegExpanded || DEFAULT_OPEN_REG_IDS.includes(item.id);
      return `
    <article class="acc-item ${isOpen ? "open" : ""}" id="${item.id}">
      <button type="button" class="acc-trigger" aria-expanded="${isOpen ? "true" : "false"}">
        <div>
          <div class="acc-left">
            <span class="pill ${item.law === "UU 28/2014" ? "blue" : "green"}">${escapeHtml(item.law)}</span>
            <span class="pill yellow font-mono">${escapeHtml(item.pasal)}</span>
            <span class="acc-title">${escapeHtml(item.title)}</span>
          </div>
          <div class="acc-sub">${escapeHtml(item.slideRef)}</div>
        </div>
        <span class="acc-chevron" aria-hidden="true">▾</span>
      </button>
      <div class="acc-panel">
        <p class="text-sm" style="margin-top:12px;">${escapeHtml(item.summary)}</p>
        <div class="verbatim-box">
          <span class="verbatim-label">${escapeHtml(item.verbatimLabel)}</span>
          <div>${escapeHtml(item.verbatim)}</div>
        </div>
        <div class="detail-box blue">
          <strong>Implikasi Sistem Informasi:</strong> ${escapeHtml(item.siImplication)}
        </div>
      </div>
    </article>
  `;
    })
    .join("");

  attachAccordionHandlers(regList);
}

// ---------- Render Tab 3: Kasus Bilang Saja ----------
function renderCaseTab() {
  const partiesGrid = document.getElementById("parties-grid");
  partiesGrid.innerHTML = CASE_PARTIES.map(
    (p) => `
    <article class="nb-card pad ${p.color}">
      <span class="pill" style="background:#fff;">${escapeHtml(p.role)}</span>
      <h3 style="margin:10px 0 6px; font-size:1.05rem;">${escapeHtml(p.name)}</h3>
      <p class="text-sm" style="margin:0;">${escapeHtml(p.detail)}</p>
    </article>
  `
  ).join("");

  const timelineEl = document.getElementById("case-timeline");
  timelineEl.innerHTML = CASE_TIMELINE.map(
    (tl, idx) => `
    <div class="tl-item">
      <span class="tl-dot ${tl.dotColor}" aria-hidden="true"></span>
      <article class="acc-item ${idx >= 3 ? "open" : ""}" id="${tl.id}">
        <button type="button" class="acc-trigger" aria-expanded="${idx >= 3 ? "true" : "false"}">
          <div>
            <div class="acc-left">
              <span class="pill dark">${escapeHtml(tl.date)}</span>
              <span class="pill ${tl.dotColor === "red" ? "pink" : tl.dotColor}">${escapeHtml(tl.badge)}</span>
              <span class="acc-title">${escapeHtml(tl.title)}</span>
            </div>
            <div class="acc-sub font-mono">${escapeHtml(tl.caseNo)}</div>
          </div>
          <span class="acc-chevron" aria-hidden="true">▾</span>
        </button>
        <div class="acc-panel">
          <p class="text-sm" style="margin-top:12px;">${escapeHtml(tl.summary)}</p>
          <div class="two-col-detail">
            <div class="detail-box yellow">
              <strong>Pertimbangan Kunci / Ratio Decidendi:</strong><br />
              ${escapeHtml(tl.ratioDecidendi)}
            </div>
            <div class="detail-box pink">
              <strong>Celah Sistem Informasi Terkait:</strong><br />
              ${escapeHtml(tl.siGap)}
            </div>
          </div>
        </div>
      </article>
    </div>
  `
  ).join("");

  attachAccordionHandlers(timelineEl);

  const gapsGrid = document.getElementById("gaps-grid");
  gapsGrid.innerHTML = SYSTEM_GAPS.map(
    (g) => `
    <article class="nb-card pad" id="gap-${g.no}">
      <span class="pill pink">Celah #${g.no}</span>
      <h4 style="margin:10px 0 6px; font-size:1rem;">${escapeHtml(g.title)}</h4>
      <p class="text-sm" style="margin:0 0 10px;">${escapeHtml(g.desc)}</p>
      <div class="detail-box blue" style="margin-bottom:10px;">
        <strong>Dampak:</strong> ${escapeHtml(g.impact)}
      </div>
      <span class="kpi-source">Rujukan: ${escapeHtml(g.source)}</span>
    </article>
  `
  ).join("");
}

// ---------- Render Tab 4: Arsitektur & Glosarium ----------
function renderArchTab() {
  const flowEl = document.getElementById("arch-flow");
  flowEl.innerHTML = ARCH_NODES.map(
    (node) => `
    <button
      type="button"
      class="arch-node ${node.id === selectedArchId ? "selected" : ""}"
      data-arch-id="${node.id}"
      aria-pressed="${node.id === selectedArchId ? "true" : "false"}"
    >
      <span class="arch-step">${escapeHtml(node.step)}</span>
      <div class="arch-title">${escapeHtml(node.title)}</div>
      <div class="arch-sub">${escapeHtml(node.sub)}</div>
    </button>
  `
  ).join("");

  flowEl.querySelectorAll(".arch-node").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedArchId = btn.dataset.archId;
      renderArchTab();
    });
  });

  const activeNode = ARCH_NODES.find((n) => n.id === selectedArchId) || ARCH_NODES[0];
  document.getElementById("arch-detail-title").textContent = activeNode.title;
  document.getElementById("arch-detail-step").textContent = activeNode.step;
  document.getElementById("arch-detail-body").innerHTML = `
    <div class="two-col-detail" style="margin-top:0;">
      <div class="detail-box pink">
        <strong>Kondisi Saat Ini (As-Is / Celah):</strong><br />
        ${escapeHtml(activeNode.asIs)}
      </div>
      <div class="detail-box green">
        <strong>Usulan Solusi Arsitektur (To-Be):</strong><br />
        ${escapeHtml(activeNode.toBe)}
      </div>
    </div>
    <div class="mt-12">
      <span class="pill blue">Landasan Regulasi: ${escapeHtml(activeNode.regulations)}</span>
    </div>
  `;

  const siGrid = document.getElementById("si-roles-grid");
  siGrid.innerHTML = SI_ROLES.map(
    (r) => `
    <article class="nb-card">
      <div class="nb-card-darkhead">${escapeHtml(r.badge)}</div>
      <div class="nb-card-body">
        <h4 style="margin:0 0 8px;">${escapeHtml(r.title)}</h4>
        <ul class="text-sm" style="padding-left:18px; margin:0;">
          ${r.points.map((pt) => `<li style="margin-bottom:4px;">${escapeHtml(pt)}</li>`).join("")}
        </ul>
      </div>
    </article>
  `
  ).join("");

  const recsGrid = document.getElementById("recs-grid");
  recsGrid.innerHTML = RECOMMENDATIONS.map(
    (rec) => `
    <article class="nb-card pad ${rec.color}">
      <h4 style="margin:0 0 8px;">${escapeHtml(rec.target)}</h4>
      <ul class="text-sm" style="padding-left:18px; margin:0;">
        ${rec.items.map((it) => `<li style="margin-bottom:5px;">${escapeHtml(it)}</li>`).join("")}
      </ul>
    </article>
  `
  ).join("");

  const glossGrid = document.getElementById("glossary-grid");
  glossGrid.innerHTML = GLOSSARY.map(
    (g, i) => `
    <article class="nb-card pad" id="gloss-${i}">
      <div style="display:flex; justify-content:space-between; gap:8px; align-items:center; flex-wrap:wrap; margin-bottom:6px;">
        <strong class="font-display" style="font-size:1rem;">${escapeHtml(g.term)}</strong>
        <span class="pill yellow">${escapeHtml(g.category)}</span>
      </div>
      <p class="text-sm muted" style="margin:0;">${escapeHtml(g.desc)}</p>
    </article>
  `
  ).join("");
}

// ---------- Render Tab 5: Q&A Dosen & Pustaka ----------
function renderQaTab() {
  const qaList = document.getElementById("qa-list");
  qaList.innerHTML = QA_DEFENSE.map((qa) => {
    const isOpen = allQaExpanded || DEFAULT_OPEN_QA_IDS.includes(qa.id);
    return `
    <article class="acc-item ${isOpen ? "open" : ""}" id="${qa.id}">
      <button type="button" class="acc-trigger" aria-expanded="${isOpen ? "true" : "false"}">
        <div>
          <div class="acc-left">
            ${qa.tags.map((t) => `<span class="pill pink">${escapeHtml(t)}</span>`).join("")}
            <span class="acc-title">${escapeHtml(qa.question)}</span>
          </div>
          <div class="acc-sub font-mono">${escapeHtml(qa.ref)}</div>
        </div>
        <span class="acc-chevron" aria-hidden="true">▾</span>
      </button>
      <div class="acc-panel">
        <div class="detail-box green" style="margin-top:12px;">
          <strong>Penjelasan Berbasis Data:</strong><br />
          ${escapeHtml(qa.answer)}
          ${
            qa.relatedRegIds && qa.relatedRegIds.length
              ? `<div class="mt-12" style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
                  <span class="text-xs muted" style="font-weight:700;">Rujukan Pasal:</span>
                  ${qa.relatedRegIds
                    .map((regId) => {
                      const reg = REGULATIONS.find((r) => r.id === regId);
                      return reg
                        ? `<button type="button" class="btn btn-sm btn-blue jump-reg-btn" data-jump-reg="${reg.id}">${escapeHtml(reg.law)} • ${escapeHtml(reg.pasal)} →</button>`
                        : "";
                    })
                    .join("")}
                </div>`
              : ""
          }
          <div class="mt-12" style="display:flex; align-items:center;">
            <button type="button" class="btn btn-sm btn-yellow copy-qa-btn" data-copy-qa="${qa.id}">Salin Poin Jawaban</button>
            <span class="copy-toast hidden" id="toast-${qa.id}">Tersalin!</span>
          </div>
        </div>
      </div>
    </article>
  `;
  }).join("");

  attachAccordionHandlers(qaList);

  qaList.querySelectorAll(".jump-reg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (activeRegFilter !== "all") {
        activeRegFilter = "all";
        document.querySelectorAll("#reg-filters .filter-pill").forEach((p) => {
          p.classList.toggle("active", p.dataset.filter === "all");
        });
        renderRegulations();
      }
      switchTab("regulasi", btn.dataset.jumpReg);
    });
  });

  qaList.querySelectorAll(".copy-qa-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const qa = QA_DEFENSE.find((item) => item.id === btn.dataset.copyQa);
      if (!qa) return;
      const ok = await copyTextSafe(`${qa.question}\n\nPenjelasan: ${qa.answer} (${qa.ref})`);
      const toast = document.getElementById(`toast-${qa.id}`);
      if (toast) {
        toast.textContent = ok ? "Tersalin!" : "Salin manual (tekan & tahan teks)";
        toast.classList.remove("hidden");
        setTimeout(() => toast.classList.add("hidden"), 1800);
      }
    });
  });

  const refsEl = document.getElementById("refs-list");
  refsEl.innerHTML = `
    <ol style="padding-left:26px; margin:0; display:flex; flex-direction:column; gap:12px;">
      ${REFERENCES.map(
        (r) => `
        <li class="text-sm">
          <div>
            <span class="pill blue" style="margin-right:6px;">${escapeHtml(r.type)}</span>
            ${escapeHtml(r.citation)}
          </div>
          <div class="mt-12" style="margin-top:4px;">
            <a class="btn btn-sm btn-yellow" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">
              ↗ ${escapeHtml(r.urlLabel)}
            </a>
          </div>
        </li>
      `
      ).join("")}
    </ol>
  `;
}

// ---------- Shared Accordion Handler ----------
function attachAccordionHandlers(container) {
  container.querySelectorAll(".acc-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".acc-item");
      const willOpen = !item.classList.contains("open");
      item.classList.toggle("open", willOpen);
      btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });
  });
}

// ---------- Global Instant Search ----------
function buildSearchIndex() {
  const index = [];

  ROYALTY_KPIS.forEach((k) =>
    index.push({
      tab: "ringkasan",
      targetId: k.id,
      section: "Data Royalti",
      title: `${k.value} — ${k.label}`,
      text: `${k.desc} ${k.detailNote} ${k.source}`
    })
  );

  REGULATIONS.forEach((r) =>
    index.push({
      tab: "regulasi",
      targetId: r.id,
      section: r.law,
      title: `${r.pasal} — ${r.title}`,
      text: `${r.summary} ${r.verbatim} ${r.siImplication}`
    })
  );

  CASE_TIMELINE.forEach((c) =>
    index.push({
      tab: "kasus",
      targetId: c.id,
      section: "Kasus Bilang Saja",
      title: `${c.date} — ${c.title} (${c.caseNo})`,
      text: `${c.summary} ${c.ratioDecidendi} ${c.siGap}`
    })
  );

  SYSTEM_GAPS.forEach((g) =>
    index.push({
      tab: "kasus",
      targetId: `gap-${g.no}`,
      section: "Celah SI",
      title: `Celah #${g.no}: ${g.title}`,
      text: `${g.desc} ${g.impact} ${g.source}`
    })
  );

  ARCH_NODES.forEach((a) =>
    index.push({
      tab: "arsitektur",
      targetId: "arch-detail-card",
      archId: a.id,
      section: "Arsitektur PDLM–SILM",
      title: `${a.step} ${a.title}`,
      text: `${a.asIs} ${a.toBe} ${a.regulations}`
    })
  );

  GLOSSARY.forEach((g, idx) =>
    index.push({
      tab: "arsitektur",
      targetId: `gloss-${idx}`,
      section: "Glosarium",
      title: g.term,
      text: g.desc
    })
  );

  if (isTeamMode) {
    QA_DEFENSE.forEach((q) =>
      index.push({
        tab: "qa",
        targetId: q.id,
        section: "Bank Q&A Tim",
        title: q.question,
        text: `${q.answer} ${q.ref} ${(q.tags || []).join(" ")}`
      })
    );
    PORTAL_META.members.forEach((m) =>
      index.push({
        tab: "ringkasan",
        targetId: "team-guide-section",
        section: `Panduan ${m.name}`,
        title: `${m.name} (${m.role} • ${m.slidesOwned})`,
        text: m.talkingPoints.join(" ")
      })
    );
  } else {
    REFERENCES.forEach((r) =>
      index.push({
        tab: "qa",
        targetId: "refs-section",
        section: "Daftar Pustaka",
        title: r.type,
        text: r.citation
      })
    );
  }

  return index;
}

let SEARCH_INDEX = buildSearchIndex();

function runGlobalSearch(rawQuery) {
  const query = rawQuery.trim();
  const panel = document.getElementById("search-results-panel");
  const listEl = document.getElementById("search-results-list");
  const countEl = document.getElementById("search-count");
  const kbdEl = document.getElementById("search-kbd");
  const clearBtn = document.getElementById("search-clear");

  if (!query) {
    panel.classList.remove("active");
    kbdEl.style.display = "inline-block";
    clearBtn.style.display = "none";
    return;
  }

  kbdEl.style.display = "none";
  clearBtn.style.display = "inline-block";

  const qLower = query.toLowerCase();
  const matches = SEARCH_INDEX.filter(
    (entry) =>
      entry.title.toLowerCase().includes(qLower) ||
      entry.text.toLowerCase().includes(qLower) ||
      entry.section.toLowerCase().includes(qLower)
  );

  panel.classList.add("active");
  countEl.textContent = `${matches.length} hasil cocok`;

  if (matches.length === 0) {
    listEl.innerHTML = `
      <div class="nb-card-body text-sm muted">
        Tidak ditemukan kecocokan untuk <strong>"${escapeHtml(query)}"</strong>. Coba kata kunci lain seperti <em>Pasal 23</em>, <em>825 K</em>, <em>ISWC</em>, atau <em>70,44</em>.
      </div>
    `;
    return;
  }

  listEl.innerHTML = matches
    .slice(0, 12)
    .map(
      (m, idx) => `
      <div class="search-hit">
        <div>
          <span class="pill blue" style="margin-bottom:4px;">${escapeHtml(m.section)}</span>
          <div style="font-weight:800; font-size:0.93rem;">${highlightMatch(m.title, query)}</div>
          <div class="text-xs muted" style="margin-top:3px;">${highlightMatch(m.text.slice(0, 210), query)}${m.text.length > 210 ? "..." : ""}</div>
        </div>
        <button type="button" class="btn btn-sm btn-yellow search-jump" data-hit-idx="${idx}">
          Lihat →
        </button>
      </div>
    `
    )
    .join("");

  listEl.querySelectorAll(".search-jump").forEach((btn) => {
    btn.addEventListener("click", () => {
      const hit = matches[Number(btn.dataset.hitIdx)];
      if (hit.tab === "regulasi" && activeRegFilter !== "all") {
        activeRegFilter = "all";
        document.querySelectorAll("#reg-filters .filter-pill").forEach((p) => {
          p.classList.toggle("active", p.dataset.filter === "all");
        });
        renderRegulations();
      }
      if (hit.archId) {
        selectedArchId = hit.archId;
        renderArchTab();
      }
      document.getElementById("search-results-panel").classList.remove("active");
      switchTab(hit.tab, hit.targetId);
    });
  });
}

// ---------- QR Code Generator Modal ----------
function renderQrCode(urlText) {
  const container = document.getElementById("qr-canvas-container");
  const caption = document.getElementById("qr-caption");
  const cleanUrl = (urlText || "").trim() || "https://royalti-musik-si0803.vercel.app";

  if (typeof window.qrcode !== "function") {
    container.innerHTML = `<div class="text-sm muted">Library QR belum termuat.</div>`;
    return;
  }

  const qr = window.qrcode(0, "M");
  qr.addData(cleanUrl);
  qr.make();

  // Render crisp SVG
  const svgTag = qr.createSvgTag({ cellSize: 6, margin: 2, scalable: true });
  container.innerHTML = svgTag;
  const svgEl = container.querySelector("svg");
  if (svgEl) {
    svgEl.setAttribute("width", "210");
    svgEl.setAttribute("height", "210");
  }
  caption.textContent = cleanUrl;
}

function downloadQrSvg() {
  const svgEl = document.querySelector("#qr-canvas-container svg");
  if (!svgEl) return;
  const blob = new Blob([svgEl.outerHTML], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "qr-data-ppt-kelompok2-si0803.svg";
  a.click();
  URL.revokeObjectURL(url);
}

function downloadQrPng() {
  const urlText = document.getElementById("qr-url-input").value.trim() || window.location.href;
  if (typeof window.qrcode !== "function") return;
  const qr = window.qrcode(0, "M");
  qr.addData(urlText);
  qr.make();

  const count = qr.getModuleCount();
  const scale = 16;
  const pad = 48;
  const footerHeight = 66;
  const size = count * scale + pad * 2;

  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size + footerHeight;
  const ctx = canvas.getContext("2d");

  // Cream Neo-Brutalist card background
  ctx.fillStyle = "#FAF8F3";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // White QR inner frame
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(16, 16, size - 32, size - 32);
  ctx.strokeStyle = "#141414";
  ctx.lineWidth = 6;
  ctx.strokeRect(16, 16, size - 32, size - 32);

  // Modules
  ctx.fillStyle = "#141414";
  for (let r = 0; r < count; r++) {
    for (let c = 0; c < count; c++) {
      if (qr.isDark(r, c)) {
        ctx.fillRect(pad + c * scale, pad + r * scale, scale, scale);
      }
    }
  }

  // Yellow caption pill at bottom
  ctx.fillStyle = "#FDE97E";
  ctx.fillRect(16, size - 4, size - 32, 54);
  ctx.strokeRect(16, size - 4, size - 32, 54);

  ctx.fillStyle = "#141414";
  ctx.font = "bold 22px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("SCAN DATA & REFERENSI PPT • KELOMPOK 2", size / 2, size + 30);

  const link = document.createElement("a");
  link.download = "qr-data-ppt-kelompok2-si0803.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function applyPortalMode() {
  const topbar = document.getElementById("window-topbar");
  const topbarMeta = document.getElementById("topbar-meta");
  const logoutBtn = document.getElementById("team-logout-btn");
  const loginOpenBtn = document.getElementById("open-team-login-btn");
  const tabQaBtn = document.getElementById("tab-btn-qa");
  const qaWrapper = document.getElementById("team-qa-wrapper");
  const refsSection = document.getElementById("refs-section");
  const heroBtn1 = document.getElementById("hero-btn-1");
  const heroBtn2 = document.getElementById("hero-btn-2");

  topbar.classList.toggle("team-active", isTeamMode);
  logoutBtn.classList.toggle("hidden", !isTeamMode);
  loginOpenBtn.classList.toggle("hidden", isTeamMode);
  qaWrapper.classList.toggle("hidden", !isTeamMode);
  refsSection.classList.toggle("mt-16", isTeamMode);

  if (isTeamMode) {
    topbarMeta.textContent = "MODE TIM AKTIF • KELOMPOK 2";
    tabQaBtn.innerHTML = `05 • Bank Q&amp;A &amp; Pustaka <span class="tab-badge">${QA_DEFENSE.length}</span>`;
    heroBtn1.textContent = "Panduan Tim & Penyaji";
    heroBtn2.textContent = `Bank Q&A (${QA_DEFENSE.length} Soal)`;
  } else {
    topbarMeta.textContent = "SI-08-03 • KELOMPOK 2";
    tabQaBtn.textContent = "05 • Pustaka";
    heroBtn1.textContent = "Matriks Regulasi (11)";
    heroBtn2.textContent = "Studi Kasus “Bilang Saja”";
  }

  renderTeamSection();
  SEARCH_INDEX = buildSearchIndex();
  const searchInput = document.getElementById("global-search");
  if (searchInput && searchInput.value.trim()) {
    runGlobalSearch(searchInput.value);
  }
}

// ---------- Init & Wire Events ----------
function init() {
  renderSummaryTab();
  renderRegulations();
  renderCaseTab();
  renderArchTab();
  renderQaTab();
  applyPortalMode();

  // Tab buttons
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  // Regulasi filter pills
  document.querySelectorAll("#reg-filters .filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll("#reg-filters .filter-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      activeRegFilter = pill.dataset.filter;
      renderRegulations();
    });
  });

  // Expand all toggle buttons
  document.getElementById("toggle-all-reg").addEventListener("click", (e) => {
    allRegExpanded = !allRegExpanded;
    e.target.textContent = allRegExpanded ? "Tutup Semua Pasal" : "Buka Semua Pasal";
    renderRegulations();
  });

  document.getElementById("toggle-all-qa").addEventListener("click", (e) => {
    allQaExpanded = !allQaExpanded;
    e.target.textContent = allQaExpanded ? "Tutup Semua Jawaban" : "Buka Semua Jawaban";
    renderQaTab();
  });

  // Search events
  const searchInput = document.getElementById("global-search");
  searchInput.addEventListener("input", (e) => runGlobalSearch(e.target.value));
  document.getElementById("search-clear").addEventListener("click", () => {
    searchInput.value = "";
    runGlobalSearch("");
    searchInput.focus();
  });
  document.getElementById("close-search-btn").addEventListener("click", () => {
    document.getElementById("search-results-panel").classList.remove("active");
  });

  // Footer Copy Link
  const copyLinkBtn = document.getElementById("copy-link-btn");
  if (copyLinkBtn) {
    copyLinkBtn.addEventListener("click", async () => {
      const urlToCopy = window.location.href.split("#")[0];
      const ok = await copyTextSafe(urlToCopy);
      const prev = copyLinkBtn.textContent;
      copyLinkBtn.textContent = ok ? "Link Tersalin!" : "Gagal Salin";
      setTimeout(() => {
        copyLinkBtn.textContent = prev;
      }, 1500);
    });
  }

  // Initial Hash & Back/Forward History Routing
  const initialHash = window.location.hash.replace("#", "");
  if (VALID_TABS.includes(initialHash)) {
    switchTab(initialHash, null, false);
  }
  window.addEventListener("hashchange", () => {
    const hashTab = window.location.hash.replace("#", "") || "ringkasan";
    if (VALID_TABS.includes(hashTab) && hashTab !== activeTab) {
      switchTab(hashTab, null, false);
    }
  });

  // Quick chips
  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      searchInput.value = chip.dataset.query;
      runGlobalSearch(chip.dataset.query);
    });
  });

  // Keyboard shortcut '/' or Ctrl+K to search
  document.addEventListener("keydown", (e) => {
    if ((e.key === "/" || (e.ctrlKey && e.key.toLowerCase() === "k")) && document.activeElement !== searchInput) {
      e.preventDefault();
      searchInput.focus();
    }
    if (e.key === "Escape") {
      document.getElementById("qr-modal").classList.remove("open");
      document.getElementById("team-login-modal").classList.remove("open");
    }
  });

  // Hero action buttons (behave differently for Public vs Team mode)
  document.getElementById("hero-btn-1").addEventListener("click", () => {
    if (isTeamMode) {
      switchTab("ringkasan", "team-guide-section");
    } else {
      switchTab("regulasi");
    }
  });

  document.getElementById("hero-btn-2").addEventListener("click", () => {
    if (isTeamMode) {
      switchTab("qa");
    } else {
      switchTab("kasus");
    }
  });

  // Team Login / Logout Modal
  const teamModal = document.getElementById("team-login-modal");
  const teamPassInput = document.getElementById("team-password-input");
  const teamLoginErr = document.getElementById("team-login-error");

  document.getElementById("open-team-login-btn").addEventListener("click", () => {
    teamLoginErr.classList.add("hidden");
    teamPassInput.value = "";
    teamModal.classList.add("open");
    setTimeout(() => teamPassInput.focus(), 50);
  });
  document.getElementById("close-team-login-btn").addEventListener("click", () => {
    teamModal.classList.remove("open");
  });
  teamModal.addEventListener("click", (e) => {
    if (e.target === teamModal) teamModal.classList.remove("open");
  });
  document.getElementById("team-login-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const entered = teamPassInput.value.trim();
    const hashed = await sha256Hex(entered);
    if (hashed === TEAM_PASS_HASH) {
      isTeamMode = true;
      sessionStorage.setItem("k2_team_unlocked", "1");
      teamModal.classList.remove("open");
      applyPortalMode();
      switchTab("qa");
    } else {
      teamLoginErr.classList.remove("hidden");
      teamPassInput.select();
    }
  });
  document.getElementById("team-logout-btn").addEventListener("click", () => {
    isTeamMode = false;
    sessionStorage.removeItem("k2_team_unlocked");
    applyPortalMode();
    switchTab("ringkasan");
  });

  // Auto-open login modal if visited via ?mode=tim or #tim
  if (!isTeamMode && (window.location.search.includes("mode=tim") || window.location.hash === "#tim")) {
    teamModal.classList.add("open");
    setTimeout(() => teamPassInput.focus(), 50);
  }

  // QR Modal
  const qrModal = document.getElementById("qr-modal");
  const qrUrlInput = document.getElementById("qr-url-input");
  const defaultUrl = window.location.protocol.startsWith("http") && !window.location.hostname.includes("localhost")
    ? window.location.href
    : "https://irsyadazaki77-beep.github.io/royalti-musik-portal/";
  qrUrlInput.value = defaultUrl;

  document.getElementById("open-qr-btn").addEventListener("click", () => {
    renderQrCode(qrUrlInput.value);
    qrModal.classList.add("open");
  });
  document.getElementById("close-qr-btn").addEventListener("click", () => qrModal.classList.remove("open"));
  qrModal.addEventListener("click", (e) => {
    if (e.target === qrModal) qrModal.classList.remove("open");
  });
  document.getElementById("qr-generate-btn").addEventListener("click", () => renderQrCode(qrUrlInput.value));
  qrUrlInput.addEventListener("input", (e) => renderQrCode(e.target.value));
  document.getElementById("qr-download-svg").addEventListener("click", downloadQrSvg);
  document.getElementById("qr-download-png").addEventListener("click", downloadQrPng);

  // Mobile floating back-to-search/menu button
  const mobileFab = document.getElementById("mobile-fab");
  if (mobileFab) {
    window.addEventListener(
      "scroll",
      () => {
        mobileFab.classList.toggle("visible", window.scrollY > 380);
      },
      { passive: true }
    );
    mobileFab.addEventListener("click", () => {
      document.querySelector(".command-deck").scrollIntoView({ behavior: "smooth" });
    });
  }
}

init();
