/* ==========================================================================
   Bali Escape — Minimalist Interactive Controller
   ========================================================================== */

(() => {
  "use strict";

  const DATA = window.BALI_ESCAPE_DATA;
  if (!DATA) return;

  const state = {
    lang: localStorage.getItem("be_lang") === "id" ? "id" : "en",
    currency: localStorage.getItem("be_currency") === "IDR" ? "IDR" : "USD",
    tourCat: "all",
    studioTab: "photo",
    journalTab: "all",
    transferDir: "pickup",
    transferArea: "ubud",
    transferVehicle: "mpv",
    selectedInquiry: null, // { labelEn, labelId, priceUsd, priceIdr }
    checkedServices: new Set(["tours", "photo"]),
    drawerTourId: null,
    drawerAddon: "none",
    lbIndex: 0
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const els = {
    header: $("#siteHeader"),
    menuBtn: $("#menuBtn"),
    mobileMenu: $("#mobileMenu"),
    tourTabs: $("#tourTabs"),
    routeGrid: $("#routeGrid"),
    expList: $("#expList"),
    studioTabs: $("#studioTabs"),
    rateSheet: $("#rateSheet"),
    journalTabs: $("#journalTabs"),
    journalGrid: $("#journalGrid"),
    transferInclusions: $("#transferInclusions"),
    transferDirTabs: $("#transferDirTabs"),
    transferAreaBlock: $("#transferAreaBlock"),
    transferAreaSelect: $("#transferAreaSelect"),
    vehicleList: $("#vehicleList"),
    transferQuoteCaption: $("#transferQuoteCaption"),
    transferQuotePrice: $("#transferQuotePrice"),
    bookTransferBtn: $("#bookTransferBtn"),
    qaList: $("#qaList"),
    selectedBanner: $("#selectedBanner"),
    selectedBannerText: $("#selectedBannerText"),
    clearSelectedBtn: $("#clearSelectedBtn"),
    serviceChecks: $("#serviceChecks"),
    inquireForm: $("#inquireForm"),
    guestName: $("#guestName"),
    guestCount: $("#guestCount"),
    travelDate: $("#travelDate"),
    hotelArea: $("#hotelArea"),
    tripNotes: $("#tripNotes"),
    copyInquiryBtn: $("#copyInquiryBtn"),
    routeDrawer: $("#routeDrawer"),
    drawerKicker: $("#drawerKicker"),
    drawerBody: $("#drawerBody"),
    lightbox: $("#lightbox"),
    lbImg: $("#lbImg"),
    lbTitle: $("#lbTitle"),
    lbMeta: $("#lbMeta"),
    lbPrev: $("#lbPrev"),
    lbNext: $("#lbNext"),
    toast: $("#toast")
  };

  const t = (path) => {
    let cur = DATA.i18n[state.lang];
    for (const part of path.split(".")) {
      if (cur == null) return path;
      cur = cur[part];
    }
    return cur ?? path;
  };

  const loc = (v) => (v == null ? "" : typeof v === "string" ? v : v[state.lang] ?? v.en ?? "");

  const fmtPrice = (usd, idr) => {
    if (state.currency === "IDR") {
      const r = Math.round(idr / 10000) * 10000;
      return "Rp " + r.toLocaleString("id-ID");
    }
    return "$" + Math.round(usd).toLocaleString("en-US");
  };

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

  let toastTimer = null;
  const toast = (msg) => {
    els.toast.textContent = msg;
    els.toast.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove("is-show"), 2600);
  };

  const waLink = (text) => {
    const phone = String(DATA.brand.whatsapp).replace(/\D/g, "");
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  };

  const syncContacts = () => {
    const baseMsg = DATA.i18n[state.lang].wa.greeting;
    $$(".js-wa-direct").forEach((a) => (a.href = waLink(baseMsg)));
    $$(".js-ig-link").forEach((a) => (a.href = DATA.brand.instagram));
    $$(".js-email-link").forEach((a) => (a.href = `mailto:${DATA.brand.email}`));

    const waDisp = $("#contactWaDisplay");
    const igDisp = $("#contactIgDisplay");
    const emDisp = $("#contactEmailDisplay");
    if (waDisp) waDisp.textContent = DATA.brand.whatsappDisplay;
    if (igDisp) igDisp.textContent = DATA.brand.instagramHandle;
    if (emDisp) emDisp.textContent = DATA.brand.email;
  };

  const applyTranslations = () => {
    document.documentElement.lang = state.lang;
    $$("[data-i18n]").forEach((el) => {
      const v = t(el.dataset.i18n);
      if (typeof v === "string") el.textContent = v;
    });
    $$("[data-i18n-placeholder]").forEach((el) => {
      const v = t(el.dataset.i18nPlaceholder);
      if (typeof v === "string") el.placeholder = v;
    });

    $$("[data-lang]").forEach((btn) => {
      const on = btn.dataset.lang === state.lang;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    $$("[data-currency]").forEach((btn) => {
      const on = btn.dataset.currency === state.currency;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });

    const opts = {
      en: [
        ["1", "1 Guest — Solo"],
        ["2", "2 Guests — Couple"],
        ["3-4", "3–4 Guests — Family / Friends"],
        ["5-7", "5–7 Guests — Small Group"],
        ["8+", "8+ Guests — Private Group"]
      ],
      id: [
        ["1", "1 Orang — Solo"],
        ["2", "2 Orang — Pasangan"],
        ["3-4", "3–4 Orang — Keluarga / Teman"],
        ["5-7", "5–7 Orang — Grup Kecil"],
        ["8+", "8+ Orang — Rombongan"]
      ]
    };
    const prev = els.guestCount.value || "2";
    els.guestCount.innerHTML = opts[state.lang].map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join("");
    els.guestCount.value = prev;

    syncContacts();
  };

  // Prefill Direct Inquiry cleanly without shopping cart clutter
  const setInquirySelection = ({ labelEn, labelId, priceUsd, priceIdr, services = [] }) => {
    state.selectedInquiry = { labelEn, labelId, priceUsd, priceIdr };
    services.forEach((s) => state.checkedServices.add(s));
    renderSelectedBanner();
    renderServiceChecks();
    toast(t("toasts.prefilled"));
    $("#inquire").scrollIntoView({ behavior: "smooth" });
  };

  const renderSelectedBanner = () => {
    if (!state.selectedInquiry) {
      els.selectedBanner.hidden = true;
      return;
    }
    const { labelEn, labelId, priceUsd, priceIdr } = state.selectedInquiry;
    const label = state.lang === "id" ? labelId : labelEn;
    els.selectedBannerText.textContent = `${label} — ${fmtPrice(priceUsd, priceIdr)}`;
    els.selectedBanner.hidden = false;
  };

  // 1. Tours
  const renderTourTabs = () => {
    els.tourTabs.innerHTML = DATA.tourCategories
      .map((c) => {
        const on = c.id === state.tourCat;
        return `<button type="button" role="tab" aria-selected="${on}" class="tab-link ${on ? "is-active" : ""}" data-tour-cat="${c.id}">${esc(loc(c.label))}</button>`;
      })
      .join("");
  };

  const renderRoutes = () => {
    const list = state.tourCat === "all" ? DATA.tours : DATA.tours.filter((x) => x.category === state.tourCat);
    els.routeGrid.innerHTML = list
      .map((tour, idx) => {
        const unit = tour.unitType === "two" ? t("tours.perTwo") : t("tours.perCar");
        const loading = idx < 2 ? 'decoding="async"' : 'loading="lazy" decoding="async"';
        return `
          <article class="route-item">
            <a href="#tours" class="route-photo" data-open-drawer="${tour.id}" aria-label="${esc(loc(tour.title))}">
              <img src="${tour.image}" alt="${esc(loc(tour.title))}" ${loading}>
            </a>
            <div class="route-meta">
              <span>${esc(loc(tour.region))} · ${esc(loc(tour.duration))}</span>
              <span class="route-price">${esc(t("tours.from"))} ${fmtPrice(tour.priceUsd, tour.priceIdr)} ${esc(unit)}</span>
            </div>
            <h3 class="route-title">${esc(loc(tour.title))}</h3>
            <p class="route-desc">${esc(loc(tour.desc))}</p>
            <div class="route-foot">
              <button type="button" class="link-arrow" data-open-drawer="${tour.id}">${esc(t("tours.viewBtn"))}</button>
              <span class="route-visual-note">${esc(t("tours.visualReady"))}</span>
            </div>
          </article>
        `;
      })
      .join("");
  };

  // 2. Experiences
  const renderExperiences = () => {
    els.expList.innerHTML = DATA.experiences
      .map(
        (exp, i) => `
        <article class="exp-row ${i % 2 === 1 ? "exp-row--flip" : ""}">
          <div class="exp-photo">
            <img src="${exp.image}" alt="${esc(loc(exp.title))}" loading="lazy" decoding="async">
          </div>
          <div class="exp-copy">
            <p class="exp-meta">${esc(loc(exp.meta))}</p>
            <h3 class="exp-title">${esc(loc(exp.title))}</h3>
            <p class="exp-desc">${esc(loc(exp.desc))}</p>
            <div class="exp-bottom">
              <span class="exp-price">${esc(t("tours.from"))} ${fmtPrice(exp.priceUsd, exp.priceIdr)}</span>
              <button type="button" class="link-arrow" data-inquire-exp="${exp.id}">${esc(t("experiences.inquireBtn"))}</button>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  };

  // 3. Studio Rate Sheet & Visual Journal
  const renderStudioTabs = () => {
    els.studioTabs.innerHTML = DATA.studioTabs
      .map((tab) => {
        const on = tab.id === state.studioTab;
        return `<button type="button" role="tab" aria-selected="${on}" class="tab-link ${on ? "is-active" : ""}" data-studio-tab="${tab.id}">${esc(loc(tab.label))}</button>`;
      })
      .join("");
  };

  const renderRateSheet = () => {
    const rows = DATA.studioRates[state.studioTab] || [];
    els.rateSheet.innerHTML = rows
      .map(
        (row) => `
        <article class="rate-row">
          <div>
            <p class="rate-duration">${esc(loc(row.duration))}</p>
            <h3 class="rate-name">${esc(loc(row.name))}</h3>
            <p class="rate-desc">${esc(loc(row.desc))}</p>
          </div>
          <ul class="rate-specs">
            ${loc(row.specs).map((s) => `<li>${esc(s)}</li>`).join("")}
          </ul>
          <div class="rate-action">
            <span class="rate-price">${fmtPrice(row.priceUsd, row.priceIdr)}</span>
            <span class="rate-unit">${esc(loc(row.unit))}</span>
            <button type="button" class="link-arrow link-arrow--light" data-inquire-rate="${row.id}">${esc(t("studio.inquireBtn"))}</button>
          </div>
        </article>
      `
      )
      .join("");
  };

  const getFilteredJournal = () =>
    state.journalTab === "all" ? DATA.journal : DATA.journal.filter((x) => x.category === state.journalTab);

  const renderJournalTabs = () => {
    els.journalTabs.innerHTML = DATA.journalTabs
      .map((tab) => {
        const on = tab.id === state.journalTab;
        return `<button type="button" role="tab" aria-selected="${on}" class="tab-link ${on ? "is-active" : ""}" data-journal-tab="${tab.id}">${esc(loc(tab.label))}</button>`;
      })
      .join("");
  };

  const renderJournal = () => {
    const items = getFilteredJournal();
    const useWide = state.journalTab === "all";
    els.journalGrid.innerHTML = items
      .map(
        (item, idx) => `
        <button type="button" class="journal-card ${useWide && item.wide ? "journal-card--wide" : ""}" data-open-lb="${idx}">
          <span class="journal-frame">
            <img src="${item.src}" alt="${esc(loc(item.title))}" loading="lazy" decoding="async">
          </span>
          <span class="journal-cap">
            <strong>${esc(loc(item.title))}</strong>
            <span>${esc(loc(item.meta))}</span>
          </span>
        </button>
      `
      )
      .join("");
  };

  // 4. Transfers
  const computeTransfer = () => {
    const area = DATA.transfers.areas.find((a) => a.id === state.transferArea) || DATA.transfers.areas[0];
    const veh = DATA.transfers.vehicles.find((v) => v.id === state.transferVehicle) || DATA.transfers.vehicles[0];
    if (state.transferDir === "charter") {
      return { usd: veh.charterUsd, idr: veh.charterIdr, caption: t("transfers.charterCaption"), area, veh };
    }
    return {
      usd: Math.round(area.usd * veh.mult),
      idr: Math.round((area.idr * veh.mult) / 10000) * 10000,
      caption: t("transfers.oneWayCaption"),
      area,
      veh
    };
  };

  const renderTransfers = () => {
    const inc = DATA.i18n[state.lang].transfers.inclusions;
    els.transferInclusions.innerHTML = inc.map((line) => `<li>${esc(line)}</li>`).join("");

    els.transferDirTabs.innerHTML = DATA.transfers.directions
      .map((d) => {
        const on = d.id === state.transferDir;
        return `<button type="button" role="tab" aria-selected="${on}" class="tab-link ${on ? "is-active" : ""}" data-transfer-dir="${d.id}">${esc(loc(d.label))}</button>`;
      })
      .join("");

    els.transferAreaBlock.hidden = state.transferDir === "charter";
    els.transferAreaSelect.innerHTML = DATA.transfers.areas
      .map((a) => `<option value="${a.id}">${esc(loc(a.name))}</option>`)
      .join("");
    els.transferAreaSelect.value = state.transferArea;

    els.vehicleList.innerHTML = DATA.transfers.vehicles
      .map((v) => {
        const on = v.id === state.transferVehicle;
        return `
          <button type="button" class="vehicle-opt ${on ? "is-active" : ""}" data-vehicle="${v.id}">
            <strong>${esc(loc(v.name))}</strong>
            <span>${esc(loc(v.detail))}</span>
          </button>
        `;
      })
      .join("");

    const q = computeTransfer();
    els.transferQuoteCaption.textContent = q.caption;
    els.transferQuotePrice.textContent = fmtPrice(q.usd, q.idr);
  };

  // 5. Q&A
  const renderQA = () => {
    els.qaList.innerHTML = DATA.qa
      .map(
        (item, i) => `
        <div class="qa-item ${i === 0 ? "is-open" : ""}">
          <button type="button" class="qa-btn" aria-expanded="${i === 0}" data-qa-toggle>
            <span>${esc(loc(item.q))}</span>
            <span class="qa-sign" aria-hidden="true">+</span>
          </button>
          <div class="qa-body">
            <div class="qa-body-in">
              <p>${esc(loc(item.a))}</p>
            </div>
          </div>
        </div>
      `
      )
      .join("");
  };

  // 6. Service Checkboxes
  const renderServiceChecks = () => {
    els.serviceChecks.innerHTML = DATA.services
      .map((s) => {
        const checked = state.checkedServices.has(s.id);
        return `
          <label class="check-item">
            <input type="checkbox" value="${s.id}" ${checked ? "checked" : ""} data-service-check>
            <span>${esc(loc(s.label))}</span>
          </label>
        `;
      })
      .join("");
  };

  // Route Drawer
  const renderDrawer = () => {
    const tour = DATA.tours.find((x) => x.id === state.drawerTourId);
    if (!tour) return;

    const addUsd = state.drawerAddon === "photo" ? tour.photoUsd : state.drawerAddon === "both" ? tour.bothUsd : 0;
    const addIdr = state.drawerAddon === "photo" ? tour.photoIdr : state.drawerAddon === "both" ? tour.bothIdr : 0;
    const totalUsd = tour.priceUsd + addUsd;
    const totalIdr = tour.priceIdr + addIdr;

    els.drawerKicker.textContent = `${loc(tour.region)} · ${loc(tour.duration)}`;
    els.drawerBody.innerHTML = `
      <div class="drawer-photo">
        <img src="${tour.image}" alt="${esc(loc(tour.title))}">
      </div>
      <div>
        <h2 class="drawer-title" id="drawerTitle">${esc(loc(tour.title))}</h2>
        <p class="body-muted" style="margin-top:10px">${esc(loc(tour.desc))}</p>
      </div>

      <div>
        <h3 class="mini-head">${esc(t("drawer.flowTitle"))}</h3>
        <div class="timeline">
          ${loc(tour.itinerary)
            .map(
              (s) => `
            <div class="timeline-row">
              <span class="timeline-time">${esc(s.time)}</span>
              <span class="timeline-text">${esc(s.text)}</span>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div>
        <h3 class="mini-head">${esc(t("drawer.includedTitle"))}</h3>
        <ul class="plain-list">
          ${loc(tour.included).map((inc) => `<li>${esc(inc)}</li>`).join("")}
        </ul>
      </div>

      <div>
        <h3 class="mini-head">${esc(t("drawer.visualTitle"))}</h3>
        <div class="drawer-addon-list">
          <button type="button" class="drawer-addon-btn ${state.drawerAddon === "none" ? "is-active" : ""}" data-drawer-addon="none">
            <strong>${esc(t("drawer.optNone"))}</strong>
            <span>${esc(t("drawer.optNoneSub"))}</span>
          </button>
          ${
            tour.photoUsd > 0
              ? `<button type="button" class="drawer-addon-btn ${state.drawerAddon === "photo" ? "is-active" : ""}" data-drawer-addon="photo">
                  <strong>${esc(t("drawer.optPhoto"))}</strong>
                  <span>+${fmtPrice(tour.photoUsd, tour.photoIdr)} · ${esc(t("drawer.optPhotoSub"))}</span>
                </button>`
              : ""
          }
          <button type="button" class="drawer-addon-btn ${state.drawerAddon === "both" ? "is-active" : ""}" data-drawer-addon="both">
            <strong>${esc(t("drawer.optBoth"))}</strong>
            <span>+${fmtPrice(tour.bothUsd, tour.bothIdr)} · ${esc(t("drawer.optBothSub"))}</span>
          </button>
        </div>
      </div>

      <div class="drawer-foot">
        <div>
          <span class="quote-caption">${esc(t("drawer.estLabel"))}</span>
          <div class="quote-figure">${fmtPrice(totalUsd, totalIdr)}</div>
        </div>
        <button type="button" class="btn btn-solid" id="drawerInquireBtn">${esc(t("drawer.inquireBtn"))}</button>
      </div>
    `;
  };

  const openDrawer = (tourId) => {
    state.drawerTourId = tourId;
    state.drawerAddon = "none";
    renderDrawer();
    els.routeDrawer.classList.add("is-open");
    els.routeDrawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
  };

  const closeDrawer = () => {
    els.routeDrawer.classList.remove("is-open");
    els.routeDrawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-locked");
  };

  // Lightbox
  const updateLightbox = () => {
    const items = getFilteredJournal();
    if (!items.length) return;
    const item = items[(state.lbIndex + items.length) % items.length];
    els.lbImg.src = item.src;
    els.lbImg.alt = loc(item.title);
    els.lbTitle.textContent = loc(item.title);
    els.lbMeta.textContent = loc(item.meta);
  };

  const openLightbox = (index) => {
    state.lbIndex = index;
    updateLightbox();
    els.lightbox.classList.add("is-open");
    els.lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
  };

  const closeLightbox = () => {
    els.lightbox.classList.remove("is-open");
    els.lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-locked");
  };

  // Mobile Menu
  const setMenuOpen = (open) => {
    els.mobileMenu.classList.toggle("is-open", open);
    els.mobileMenu.setAttribute("aria-hidden", String(!open));
    els.menuBtn.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("is-locked", open);
  };

  // Format Inquiry Message
  const composeMessage = () => {
    const w = DATA.i18n[state.lang].wa;
    const name = els.guestName.value.trim() || "-";
    const guests = els.guestCount.options[els.guestCount.selectedIndex]?.text || els.guestCount.value;
    const date = els.travelDate.value || w.tbd;
    const area = els.hotelArea.value.trim() || w.tbd;
    const notes = els.tripNotes.value.trim();

    const interests = Array.from(state.checkedServices)
      .map((id) => {
        const s = DATA.services.find((x) => x.id === id);
        return s ? loc(s.label) : id;
      })
      .join(", ");

    const lines = [w.greeting, ""];
    if (state.selectedInquiry) {
      const lbl = state.lang === "id" ? state.selectedInquiry.labelId : state.selectedInquiry.labelEn;
      lines.push(`${w.selected}: ${lbl} (${fmtPrice(state.selectedInquiry.priceUsd, state.selectedInquiry.priceIdr)})`);
    }
    lines.push(
      `${w.name}: ${name}`,
      `${w.travelers}: ${guests}`,
      `${w.date}: ${date}`,
      `${w.area}: ${area}`
    );
    if (interests) lines.push(`${w.services}: ${interests}`);
    if (notes) lines.push("", `${w.notes}: ${notes}`);
    return lines.join("\n");
  };

  const renderAll = () => {
    applyTranslations();
    renderTourTabs();
    renderRoutes();
    renderExperiences();
    renderStudioTabs();
    renderRateSheet();
    renderJournalTabs();
    renderJournal();
    renderTransfers();
    renderQA();
    renderServiceChecks();
    renderSelectedBanner();
    if (els.routeDrawer.classList.contains("is-open")) renderDrawer();
    if (els.lightbox.classList.contains("is-open")) updateLightbox();
  };

  // Delegated Events
  document.addEventListener("click", (e) => {
    const langBtn = e.target.closest("[data-lang]");
    if (langBtn) {
      state.lang = langBtn.dataset.lang;
      localStorage.setItem("be_lang", state.lang);
      renderAll();
      return;
    }

    const currBtn = e.target.closest("[data-currency]");
    if (currBtn) {
      state.currency = currBtn.dataset.currency;
      localStorage.setItem("be_currency", state.currency);
      renderAll();
      return;
    }

    const jumpStudio = e.target.closest("[data-jump-studio]");
    if (jumpStudio) {
      state.studioTab = jumpStudio.dataset.jumpStudio;
      renderStudioTabs();
      renderRateSheet();
      return;
    }

    const tourTab = e.target.closest("[data-tour-cat]");
    if (tourTab) {
      state.tourCat = tourTab.dataset.tourCat;
      renderTourTabs();
      renderRoutes();
      return;
    }

    const openD = e.target.closest("[data-open-drawer]");
    if (openD) {
      e.preventDefault();
      openDrawer(openD.dataset.openDrawer);
      return;
    }

    const dAddon = e.target.closest("[data-drawer-addon]");
    if (dAddon) {
      state.drawerAddon = dAddon.dataset.drawerAddon;
      renderDrawer();
      return;
    }

    if (e.target.closest("#drawerInquireBtn")) {
      const tour = DATA.tours.find((x) => x.id === state.drawerTourId);
      if (tour) {
        const a = state.drawerAddon;
        const addUsd = a === "photo" ? tour.photoUsd : a === "both" ? tour.bothUsd : 0;
        const addIdr = a === "photo" ? tour.photoIdr : a === "both" ? tour.bothIdr : 0;
        const sufEn = a === "photo" ? " + Photographer" : a === "both" ? " + Photo & 4K Film" : "";
        const sufId = a === "photo" ? " + Fotografer" : a === "both" ? " + Foto & Video 4K" : "";
        const services = ["tours"];
        if (a === "photo" || a === "both") services.push("photo");
        if (a === "both") services.push("video");
        closeDrawer();
        setInquirySelection({
          labelEn: `${tour.title.en}${sufEn}`,
          labelId: `${tour.title.id}${sufId}`,
          priceUsd: tour.priceUsd + addUsd,
          priceIdr: tour.priceIdr + addIdr,
          services
        });
      }
      return;
    }

    const inqExp = e.target.closest("[data-inquire-exp]");
    if (inqExp) {
      const exp = DATA.experiences.find((x) => x.id === inqExp.dataset.inquireExp);
      if (exp) {
        setInquirySelection({
          labelEn: exp.title.en,
          labelId: exp.title.id,
          priceUsd: exp.priceUsd,
          priceIdr: exp.priceIdr,
          services: ["experiences"]
        });
      }
      return;
    }

    const sTab = e.target.closest("[data-studio-tab]");
    if (sTab) {
      state.studioTab = sTab.dataset.studioTab;
      renderStudioTabs();
      renderRateSheet();
      return;
    }

    const inqRate = e.target.closest("[data-inquire-rate]");
    if (inqRate) {
      const all = [...DATA.studioRates.photo, ...DATA.studioRates.video, ...DATA.studioRates.combined];
      const r = all.find((x) => x.id === inqRate.dataset.inquireRate);
      if (r) {
        const services = r.id.startsWith("video") ? ["video"] : r.id.startsWith("combo") ? ["tours", "photo", "video"] : ["photo"];
        setInquirySelection({
          labelEn: `${r.name.en} (${r.duration.en})`,
          labelId: `${r.name.id} (${r.duration.id})`,
          priceUsd: r.priceUsd,
          priceIdr: r.priceIdr,
          services
        });
      }
      return;
    }

    const jTab = e.target.closest("[data-journal-tab]");
    if (jTab) {
      state.journalTab = jTab.dataset.journalTab;
      renderJournalTabs();
      renderJournal();
      return;
    }

    const lbBtn = e.target.closest("[data-open-lb]");
    if (lbBtn) {
      openLightbox(Number(lbBtn.dataset.openLb));
      return;
    }

    const tDir = e.target.closest("[data-transfer-dir]");
    if (tDir) {
      state.transferDir = tDir.dataset.transferDir;
      renderTransfers();
      return;
    }

    const vehBtn = e.target.closest("[data-vehicle]");
    if (vehBtn) {
      state.transferVehicle = vehBtn.dataset.vehicle;
      renderTransfers();
      return;
    }

    const qaBtn = e.target.closest("[data-qa-toggle]");
    if (qaBtn) {
      const item = qaBtn.closest(".qa-item");
      const open = item.classList.toggle("is-open");
      qaBtn.setAttribute("aria-expanded", String(open));
      return;
    }

    if (e.target.closest("[data-close-drawer]")) closeDrawer();
    if (e.target.closest("[data-close-lightbox]")) closeLightbox();
    if (e.target.closest("[data-close-menu]")) setMenuOpen(false);
  });

  document.addEventListener("change", (e) => {
    if (e.target.matches("[data-service-check]")) {
      const v = e.target.value;
      if (e.target.checked) state.checkedServices.add(v);
      else state.checkedServices.delete(v);
    }
  });

  els.menuBtn.addEventListener("click", () => setMenuOpen(!els.mobileMenu.classList.contains("is-open")));

  els.transferAreaSelect.addEventListener("change", (e) => {
    state.transferArea = e.target.value;
    renderTransfers();
  });

  els.bookTransferBtn.addEventListener("click", () => {
    const q = computeTransfer();
    const dir = DATA.transfers.directions.find((d) => d.id === state.transferDir);
    const isCharter = state.transferDir === "charter";
    setInquirySelection({
      labelEn: isCharter ? `10h Private Car (${q.veh.name.en})` : `${dir.label.en} · ${q.area.name.en} (${q.veh.name.en})`,
      labelId: isCharter ? `Sewa Mobil 10 Jam (${q.veh.name.id})` : `${dir.label.id} · ${q.area.name.id} (${q.veh.name.id})`,
      priceUsd: q.usd,
      priceIdr: q.idr,
      services: ["transfers"]
    });
  });

  els.clearSelectedBtn.addEventListener("click", () => {
    state.selectedInquiry = null;
    renderSelectedBanner();
  });

  els.inquireForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!els.guestName.value.trim()) {
      els.guestName.focus();
      toast(t("toasts.needName"));
      return;
    }
    window.open(waLink(composeMessage()), "_blank", "noopener,noreferrer");
  });

  els.copyInquiryBtn.addEventListener("click", async () => {
    const text = composeMessage();
    try {
      await navigator.clipboard.writeText(text);
      toast(t("toasts.copied"));
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      toast(t("toasts.copied"));
    }
  });

  els.lbPrev.addEventListener("click", () => {
    state.lbIndex -= 1;
    updateLightbox();
  });

  els.lbNext.addEventListener("click", () => {
    state.lbIndex += 1;
    updateLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (els.lightbox.classList.contains("is-open")) closeLightbox();
      else if (els.routeDrawer.classList.contains("is-open")) closeDrawer();
      else if (els.mobileMenu.classList.contains("is-open")) setMenuOpen(false);
    } else if (els.lightbox.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") {
        state.lbIndex -= 1;
        updateLightbox();
      } else if (e.key === "ArrowRight") {
        state.lbIndex += 1;
        updateLightbox();
      }
    }
  });

  const onScroll = () => {
    els.header.classList.toggle("is-solid", window.scrollY > 48);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  els.travelDate.min = new Date().toISOString().split("T")[0];
  const yr = $("#currentYear");
  if (yr) yr.textContent = String(new Date().getFullYear());

  renderAll();
})();
