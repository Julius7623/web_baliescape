/* ==========================================================================
   Bali Escape — Interactive UX & Concierge Controller
   ========================================================================== */

(() => {
  "use strict";

  const DATA = window.BALI_ESCAPE_DATA;
  if (!DATA) return;

  // Persistent Application State
  const state = {
    lang: localStorage.getItem("be_lang") === "id" ? "id" : "en",
    currency: localStorage.getItem("be_currency") === "IDR" ? "IDR" : "USD",
    tourCategory: "all",
    visualTab: "photo",
    galleryFilter: "all",
    transferDirection: "pickup",
    transferZone: "ubud",
    transferVehicle: "mpv",
    selectedServices: new Set(["tours", "photo"]),
    planItems: [], // { id, category, nameEn, nameId, detailEn, detailId, priceUsd, priceIdr }
    activeModalTourId: null,
    activeModalAddon: "none",
    lightboxIndex: 0
  };

  // DOM Cache
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const els = {
    header: $("#siteHeader"),
    scrollProgress: $("#scrollProgress"),
    menuToggle: $("#menuToggle"),
    mobileDrawer: $("#mobileDrawer"),
    planCountBadge: $("#planCountBadge"),
    floatingConcierge: $("#floatingConcierge"),
    tourFilters: $("#tourFilters"),
    toursGrid: $("#toursGrid"),
    experiencesGrid: $("#experiencesGrid"),
    studioAudiences: $("#studioAudiences"),
    visualTabs: $("#visualTabs"),
    visualPackagesGrid: $("#visualPackagesGrid"),
    galleryFilters: $("#galleryFilters"),
    galleryGrid: $("#galleryGrid"),
    transferInclusionsList: $("#transferInclusionsList"),
    transferDirection: $("#transferDirection"),
    transferZoneGroup: $("#transferZoneGroup"),
    transferZoneSelect: $("#transferZoneSelect"),
    vehicleOptions: $("#vehicleOptions"),
    transferResultMeta: $("#transferResultMeta"),
    transferResultPrice: $("#transferResultPrice"),
    reserveTransferBtn: $("#reserveTransferBtn"),
    storiesGrid: $("#storiesGrid"),
    serviceChips: $("#serviceChips"),
    planItemsList: $("#planItemsList"),
    planTotalRow: $("#planTotalRow"),
    planTotalAmount: $("#planTotalAmount"),
    clearPlanBtn: $("#clearPlanBtn"),
    conciergeForm: $("#conciergeForm"),
    guestName: $("#guestName"),
    guestCount: $("#guestCount"),
    travelDate: $("#travelDate"),
    hotelArea: $("#hotelArea"),
    tripNotes: $("#tripNotes"),
    copyBriefBtn: $("#copyBriefBtn"),
    faqList: $("#faqList"),
    tourModal: $("#tourModal"),
    tourModalBody: $("#tourModalBody"),
    lightbox: $("#lightbox"),
    lightboxImg: $("#lightboxImg"),
    lightboxTitle: $("#lightboxTitle"),
    lightboxMeta: $("#lightboxMeta"),
    lightboxPrev: $("#lightboxPrev"),
    lightboxNext: $("#lightboxNext"),
    toast: $("#toast")
  };

  // Helpers
  const t = (path) => {
    const parts = path.split(".");
    let cur = DATA.i18n[state.lang];
    for (const p of parts) {
      if (cur == null) return path;
      cur = cur[p];
    }
    return cur ?? path;
  };

  const loc = (obj) => {
    if (obj == null) return "";
    return typeof obj === "string" ? obj : obj[state.lang] ?? obj.en ?? "";
  };

  const formatPrice = (usd, idr) => {
    if (state.currency === "IDR") {
      const rounded = Math.round(idr / 10000) * 10000;
      return "Rp " + rounded.toLocaleString("id-ID");
    }
    return "$" + Math.round(usd).toLocaleString("en-US");
  };

  const escapeHtml = (str) =>
    String(str).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

  let toastTimer = null;
  const showToast = (msg) => {
    els.toast.textContent = msg;
    els.toast.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove("is-show"), 2800);
  };

  const buildWaUrl = (message) => {
    const cleanPhone = String(DATA.brand.whatsapp).replace(/\D/g, "");
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  };

  const syncBrandLinks = () => {
    const defaultMsg = DATA.i18n[state.lang].waTemplate.greeting;
    $$(".js-direct-wa").forEach((a) => {
      a.href = buildWaUrl(defaultMsg);
    });
    $$(".js-ig-link").forEach((a) => {
      a.href = DATA.brand.instagram;
    });
    $$(".js-email-link").forEach((a) => {
      a.href = `mailto:${DATA.brand.email}`;
      a.textContent = DATA.brand.email;
    });
  };

  // Plan Management
  const isInPlan = (id) => state.planItems.some((item) => item.id === id);

  const upsertPlanItem = (item) => {
    const idx = state.planItems.findIndex((x) => x.id === item.id);
    if (idx >= 0) {
      state.planItems[idx] = item;
    } else {
      state.planItems.push(item);
    }
    if (item.category) state.selectedServices.add(item.category);
    renderPlanSummary();
    renderServiceChips();
    renderTours();
    renderExperiences();
    renderVisualPackages();
    showToast(t("toasts.added"));
  };

  const removePlanItem = (id) => {
    state.planItems = state.planItems.filter((x) => x.id !== id);
    renderPlanSummary();
    renderTours();
    renderExperiences();
    renderVisualPackages();
    showToast(t("toasts.removed"));
  };

  // Apply Static i18n Attributes
  const applyStaticTranslations = () => {
    document.documentElement.lang = state.lang;
    $$("[data-i18n]").forEach((el) => {
      const val = t(el.dataset.i18n);
      if (typeof val === "string") el.textContent = val;
    });
    $$("[data-i18n-placeholder]").forEach((el) => {
      const val = t(el.dataset.i18nPlaceholder);
      if (typeof val === "string") el.placeholder = val;
    });

    // Update toggle buttons active state
    $$("[data-lang]").forEach((btn) => {
      const active = btn.dataset.lang === state.lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    $$("[data-currency]").forEach((btn) => {
      const active = btn.dataset.currency === state.currency;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    // Update guest count option wording
    const guestOpts = {
      en: [
        ["1", "1 Guest — Solo"],
        ["2", "2 Guests — Couple / Duo"],
        ["3-4", "3–4 Guests — Family / Friends"],
        ["5-7", "5–7 Guests — Small Group"],
        ["8+", "8+ Guests — Private Group"]
      ],
      id: [
        ["1", "1 Peserta — Solo"],
        ["2", "2 Peserta — Pasangan"],
        ["3-4", "3–4 Peserta — Keluarga"],
        ["5-7", "5–7 Peserta — Grup Kecil"],
        ["8+", "8+ Peserta — Rombongan"]
      ]
    };
    const prevVal = els.guestCount.value || "2";
    els.guestCount.innerHTML = guestOpts[state.lang]
      .map(([v, label]) => `<option value="${v}">${escapeHtml(label)}</option>`)
      .join("");
    els.guestCount.value = prevVal;

    syncBrandLinks();
  };

  // Renderers
  const renderTourFilters = () => {
    els.tourFilters.innerHTML = DATA.tourCategories
      .map((cat) => {
        const active = cat.id === state.tourCategory;
        return `<button type="button" role="tab" aria-selected="${active}" class="filter-pill ${active ? "is-active" : ""}" data-tour-cat="${cat.id}">${escapeHtml(loc(cat.label))}</button>`;
      })
      .join("");
  };

  const renderTours = () => {
    const items =
      state.tourCategory === "all"
        ? DATA.tours
        : DATA.tours.filter((item) => item.category === state.tourCategory);

    els.toursGrid.innerHTML = items
      .map((tour, idx) => {
        const inPlan = isInPlan(`tour-${tour.id}`);
        const unitLabel = tour.unitType === "group" ? t("tours.perGroup") : t("tours.perCar");
        const loadingAttr = idx < 3 ? 'decoding="async"' : 'loading="lazy" decoding="async"';
        return `
          <article class="tour-card">
            <div class="tour-media">
              <img src="${tour.image}" alt="${escapeHtml(loc(tour.title))}" ${loadingAttr}>
              <div class="tour-badges">
                <span class="badge-glass">${escapeHtml(loc(tour.duration))}</span>
                <span class="badge-accent">${escapeHtml(t("tours.photoAddonBadge"))}</span>
              </div>
            </div>
            <div class="tour-body">
              <p class="tour-region">${escapeHtml(loc(tour.region))}</p>
              <h3 class="tour-title">${escapeHtml(loc(tour.title))}</h3>
              <p class="tour-desc">${escapeHtml(loc(tour.desc))}</p>
              <div class="tour-highlights">
                ${loc(tour.highlights).map((h) => `<span>${escapeHtml(h)}</span>`).join("")}
              </div>
              <div class="tour-footer">
                <div class="price-block">
                  <span class="price-label">${escapeHtml(t("tours.from"))}</span>
                  <span class="price-value">${formatPrice(tour.priceUsd, tour.priceIdr)} <span class="price-unit">${escapeHtml(unitLabel)}</span></span>
                </div>
                <button type="button" class="btn ${inPlan ? "btn-primary" : "btn-outline"} btn-sm" data-open-tour="${tour.id}">
                  ${escapeHtml(inPlan ? t("tours.addedBtn") : t("tours.viewBtn"))}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  };

  const renderExperiences = () => {
    els.experiencesGrid.innerHTML = DATA.experiences
      .map((exp) => {
        const planId = `exp-${exp.id}`;
        const inPlan = isInPlan(planId);
        return `
          <article class="exp-card">
            <div class="exp-media">
              <img src="${exp.image}" alt="${escapeHtml(loc(exp.title))}" loading="lazy">
            </div>
            <div class="exp-body">
              <div class="exp-meta">
                <span>${escapeHtml(loc(exp.tag))}</span>
                <span>${escapeHtml(loc(exp.duration))}</span>
              </div>
              <h3 class="exp-title">${escapeHtml(loc(exp.title))}</h3>
              <p class="exp-desc">${escapeHtml(loc(exp.desc))}</p>
              <div class="exp-footer">
                <div class="price-block">
                  <span class="price-label">${escapeHtml(t("tours.from"))}</span>
                  <span class="price-value">${formatPrice(exp.priceUsd, exp.priceIdr)}</span>
                </div>
                <button type="button" class="btn ${inPlan ? "btn-primary" : "btn-outline"} btn-sm" data-toggle-exp="${exp.id}">
                  ${escapeHtml(inPlan ? t("experiences.addedBtn") : t("experiences.addBtn"))}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  };

  const renderStudioAudiences = () => {
    const tags = DATA.i18n[state.lang].visuals.audiences;
    els.studioAudiences.innerHTML = tags
      .map((label) => `<span class="audience-tag">${escapeHtml(label)}</span>`)
      .join("");
  };

  const renderVisualTabs = () => {
    els.visualTabs.innerHTML = DATA.visualTabs
      .map((tab) => {
        const active = tab.id === state.visualTab;
        return `<button type="button" role="tab" aria-selected="${active}" class="studio-tab ${active ? "is-active" : ""}" data-visual-tab="${tab.id}">${escapeHtml(loc(tab.label))}</button>`;
      })
      .join("");
  };

  const renderVisualPackages = () => {
    const list = DATA.visualPackages[state.visualTab] || [];
    els.visualPackagesGrid.innerHTML = list
      .map((pkg) => {
        const planId = `visual-${pkg.id}`;
        const inPlan = isInPlan(planId);
        const badgeText = pkg.badge === "popular" ? t("visuals.popular") : pkg.badge === "signature" ? t("visuals.signature") : "";
        const btnClass = pkg.featured ? "btn-gold" : inPlan ? "btn-gold" : "btn-outline-light";
        return `
          <article class="pkg-card ${pkg.featured ? "is-featured" : ""}">
            <div class="pkg-top">
              <span class="pkg-duration">${escapeHtml(loc(pkg.duration))}</span>
              ${badgeText ? `<span class="pkg-pill">${escapeHtml(badgeText)}</span>` : ""}
            </div>
            <h3 class="pkg-name">${escapeHtml(loc(pkg.name))}</h3>
            <p class="pkg-desc">${escapeHtml(loc(pkg.desc))}</p>
            <div class="pkg-price">${formatPrice(pkg.priceUsd, pkg.priceIdr)}<span>${escapeHtml(loc(pkg.unit))}</span></div>
            <ul class="pkg-list">
              ${loc(pkg.features).map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
            </ul>
            <button type="button" class="btn ${btnClass} btn-full" data-toggle-visual="${pkg.id}">
              ${escapeHtml(inPlan ? t("visuals.selectedBtn") : t("visuals.selectBtn"))}
            </button>
          </article>
        `;
      })
      .join("");
  };

  const getFilteredGallery = () =>
    state.galleryFilter === "all"
      ? DATA.gallery
      : DATA.gallery.filter((item) => item.category === state.galleryFilter);

  const renderGalleryFilters = () => {
    els.galleryFilters.innerHTML = DATA.galleryFilters
      .map((f) => {
        const active = f.id === state.galleryFilter;
        return `<button type="button" role="tab" aria-selected="${active}" class="gallery-filter ${active ? "is-active" : ""}" data-gallery-cat="${f.id}">${escapeHtml(loc(f.label))}</button>`;
      })
      .join("");
  };

  const renderGallery = () => {
    const items = getFilteredGallery();
    const useEditorialLayout = state.galleryFilter === "all";
    els.galleryGrid.innerHTML = items
      .map((item, idx) => {
        const layoutClass = useEditorialLayout && item.layout ? `gallery-item--${item.layout}` : "";
        return `
          <button type="button" class="gallery-item ${layoutClass}" data-open-lightbox="${idx}" aria-label="${escapeHtml(loc(item.title))}">
            <img src="${item.src}" alt="${escapeHtml(loc(item.title))}" loading="lazy">
            <span class="gallery-overlay">
              <strong>${escapeHtml(loc(item.title))}</strong>
              <span>${escapeHtml(loc(item.meta))}</span>
            </span>
          </button>
        `;
      })
      .join("");
  };

  const getTransferQuote = () => {
    const zone = DATA.transfers.zones.find((z) => z.id === state.transferZone) || DATA.transfers.zones[0];
    const vehicle = DATA.transfers.vehicles.find((v) => v.id === state.transferVehicle) || DATA.transfers.vehicles[0];

    if (state.transferDirection === "charter") {
      return {
        usd: vehicle.charterUsd,
        idr: vehicle.charterIdr,
        meta: t("transfers.charterMeta"),
        zone,
        vehicle
      };
    }

    return {
      usd: Math.round(zone.mpvUsd * vehicle.multiplier),
      idr: Math.round((zone.mpvIdr * vehicle.multiplier) / 10000) * 10000,
      meta: t("transfers.oneWayMeta"),
      zone,
      vehicle
    };
  };

  const renderTransfers = () => {
    const inc = DATA.i18n[state.lang].transfers.inclusions;
    els.transferInclusionsList.innerHTML = inc.map((line) => `<li>${escapeHtml(line)}</li>`).join("");

    els.transferDirection.innerHTML = DATA.transfers.directions
      .map((d) => {
        const active = d.id === state.transferDirection;
        return `<button type="button" class="seg-btn ${active ? "is-active" : ""}" data-transfer-dir="${d.id}">${escapeHtml(loc(d.label))}</button>`;
      })
      .join("");

    els.transferZoneGroup.hidden = state.transferDirection === "charter";
    els.transferZoneSelect.innerHTML = DATA.transfers.zones
      .map((z) => `<option value="${z.id}">${escapeHtml(loc(z.name))}</option>`)
      .join("");
    els.transferZoneSelect.value = state.transferZone;

    els.vehicleOptions.innerHTML = DATA.transfers.vehicles
      .map((v) => {
        const active = v.id === state.transferVehicle;
        return `
          <button type="button" class="vehicle-card ${active ? "is-active" : ""}" data-transfer-vehicle="${v.id}">
            <strong>${escapeHtml(loc(v.name))}</strong>
            <span>${escapeHtml(loc(v.detail))}</span>
          </button>
        `;
      })
      .join("");

    const quote = getTransferQuote();
    els.transferResultMeta.textContent = quote.meta;
    els.transferResultPrice.textContent = formatPrice(quote.usd, quote.idr);
  };

  const renderStories = () => {
    els.storiesGrid.innerHTML = DATA.stories
      .map(
        (s) => `
        <article class="story-card reveal is-revealed">
          <div class="story-stars" aria-label="5 out of 5 stars">★★★★★</div>
          <p class="story-quote">&ldquo;${escapeHtml(loc(s.quote))}&rdquo;</p>
          <div class="story-author">
            <strong>${escapeHtml(s.author)}</strong>
            <span>${escapeHtml(loc(s.meta))}</span>
          </div>
        </article>
      `
      )
      .join("");
  };

  const renderServiceChips = () => {
    els.serviceChips.innerHTML = DATA.serviceChips
      .map((chip) => {
        const selected = state.selectedServices.has(chip.id);
        return `<button type="button" class="service-chip ${selected ? "is-selected" : ""}" data-service-chip="${chip.id}" aria-pressed="${selected}">${escapeHtml(loc(chip.label))}</button>`;
      })
      .join("");
  };

  const renderPlanSummary = () => {
    const count = state.planItems.length;
    els.planCountBadge.hidden = count === 0;
    els.planCountBadge.textContent = String(count);
    els.clearPlanBtn.hidden = count === 0;
    els.planTotalRow.hidden = count === 0;

    if (count === 0) {
      els.planItemsList.innerHTML = `<p class="plan-empty">${escapeHtml(t("concierge.emptyPlan"))}</p>`;
      return;
    }

    let totalUsd = 0;
    let totalIdr = 0;

    els.planItemsList.innerHTML = state.planItems
      .map((item) => {
        totalUsd += item.priceUsd;
        totalIdr += item.priceIdr;
        const name = state.lang === "id" ? item.nameId : item.nameEn;
        const detail = state.lang === "id" ? item.detailId : item.detailEn;
        return `
          <div class="plan-item">
            <div class="plan-item-info">
              <strong>${escapeHtml(name)}</strong>
              ${detail ? `<span>${escapeHtml(detail)}</span>` : ""}
            </div>
            <div class="plan-item-right">
              <span class="plan-item-price">${formatPrice(item.priceUsd, item.priceIdr)}</span>
              <button type="button" class="plan-remove" data-remove-plan="${escapeHtml(item.id)}" aria-label="Remove item">&times;</button>
            </div>
          </div>
        `;
      })
      .join("");

    els.planTotalAmount.textContent = formatPrice(totalUsd, totalIdr);
  };

  const renderFaq = () => {
    els.faqList.innerHTML = DATA.faqs
      .map(
        (item, i) => `
        <div class="faq-item ${i === 0 ? "is-open" : ""}">
          <button type="button" class="faq-trigger" aria-expanded="${i === 0}" data-faq-toggle>
            <span>${escapeHtml(loc(item.q))}</span>
            <span class="faq-icon" aria-hidden="true">+</span>
          </button>
          <div class="faq-panel">
            <div class="faq-panel-inner">
              <p>${escapeHtml(loc(item.a))}</p>
            </div>
          </div>
        </div>
      `
      )
      .join("");
  };

  // Tour Modal
  const renderTourModal = () => {
    const tour = DATA.tours.find((x) => x.id === state.activeModalTourId);
    if (!tour) return;

    const hasPhotoAddon = tour.photoAddonUsd > 0;
    const addonUsd =
      state.activeModalAddon === "photo"
        ? tour.photoAddonUsd
        : state.activeModalAddon === "both"
        ? tour.bothAddonUsd
        : 0;
    const addonIdr =
      state.activeModalAddon === "photo"
        ? tour.photoAddonIdr
        : state.activeModalAddon === "both"
        ? tour.bothAddonIdr
        : 0;

    const finalUsd = tour.priceUsd + addonUsd;
    const finalIdr = tour.priceIdr + addonIdr;

    els.tourModalBody.innerHTML = `
      <div class="modal-hero">
        <img src="${tour.image}" alt="${escapeHtml(loc(tour.title))}">
        <div class="modal-hero-overlay">
          <p class="eyebrow eyebrow--gold">${escapeHtml(loc(tour.region))} • ${escapeHtml(loc(tour.duration))}</p>
          <h2 id="modalTourTitle">${escapeHtml(loc(tour.title))}</h2>
        </div>
      </div>

      <div class="modal-content">
        <p class="tour-desc" style="margin:0">${escapeHtml(loc(tour.desc))}</p>

        <div>
          <h4 class="field-label">${escapeHtml(t("modal.itineraryTitle"))}</h4>
          <div class="itinerary-list">
            ${loc(tour.itinerary)
              .map(
                (step) => `
              <div class="itinerary-step">
                <div class="itinerary-time">${escapeHtml(step.time)}</div>
                <p>${escapeHtml(step.text)}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </div>

        <div>
          <h4 class="field-label">${escapeHtml(t("modal.includedTitle"))}</h4>
          <ul class="check-list">
            ${loc(tour.included).map((inc) => `<li>${escapeHtml(inc)}</li>`).join("")}
          </ul>
        </div>

        <div class="modal-addon-box">
          <h4>${escapeHtml(t("modal.addonTitle"))}</h4>
          <div class="addon-options">
            <button type="button" class="addon-opt ${state.activeModalAddon === "none" ? "is-active" : ""}" data-modal-addon="none">
              <strong>${escapeHtml(t("modal.addonNone"))}</strong>
              <span>${escapeHtml(t("modal.addonNoneSub"))}</span>
            </button>
            ${
              hasPhotoAddon
                ? `<button type="button" class="addon-opt ${state.activeModalAddon === "photo" ? "is-active" : ""}" data-modal-addon="photo">
                    <strong>${escapeHtml(t("modal.addonPhoto"))}</strong>
                    <span>+${formatPrice(tour.photoAddonUsd, tour.photoAddonIdr)}</span>
                  </button>`
                : ""
            }
            <button type="button" class="addon-opt ${state.activeModalAddon === "both" ? "is-active" : ""}" data-modal-addon="both">
              <strong>${escapeHtml(t("modal.addonBoth"))}</strong>
              <span>+${formatPrice(tour.bothAddonUsd, tour.bothAddonIdr)}</span>
            </button>
          </div>
        </div>

        <div class="modal-cta-bar">
          <div class="price-block">
            <span class="price-label">${escapeHtml(t("modal.estLabel"))}</span>
            <span class="result-price">${formatPrice(finalUsd, finalIdr)}</span>
          </div>
          <button type="button" class="btn btn-primary btn-lg" id="confirmTourPlanBtn">
            ${escapeHtml(t("modal.addToPlan"))}
          </button>
        </div>
      </div>
    `;
  };

  const openTourModal = (tourId) => {
    state.activeModalTourId = tourId;
    state.activeModalAddon = "none";
    renderTourModal();
    els.tourModal.classList.add("is-open");
    els.tourModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  };

  const closeTourModal = () => {
    els.tourModal.classList.remove("is-open");
    els.tourModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  };

  // Lightbox
  const updateLightbox = () => {
    const items = getFilteredGallery();
    if (!items.length) return;
    const item = items[(state.lightboxIndex + items.length) % items.length];
    els.lightboxImg.src = item.src;
    els.lightboxImg.alt = loc(item.title);
    els.lightboxTitle.textContent = loc(item.title);
    els.lightboxMeta.textContent = loc(item.meta);
  };

  const openLightbox = (index) => {
    state.lightboxIndex = index;
    updateLightbox();
    els.lightbox.classList.add("is-open");
    els.lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  };

  const closeLightbox = () => {
    els.lightbox.classList.remove("is-open");
    els.lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  };

  // Mobile Drawer
  const setDrawerOpen = (open) => {
    els.mobileDrawer.classList.toggle("is-open", open);
    els.mobileDrawer.setAttribute("aria-hidden", String(!open));
    els.menuToggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("no-scroll", open);
  };

  // Concierge Inquiry Formatting
  const buildInquiryText = () => {
    const tpl = DATA.i18n[state.lang].waTemplate;
    const name = els.guestName.value.trim() || "-";
    const guests = els.guestCount.options[els.guestCount.selectedIndex]?.text || els.guestCount.value;
    const date = els.travelDate.value || tpl.tbd;
    const area = els.hotelArea.value.trim() || tpl.tbd;
    const notes = els.tripNotes.value.trim();

    const interests = Array.from(state.selectedServices)
      .map((id) => {
        const chip = DATA.serviceChips.find((c) => c.id === id);
        return chip ? loc(chip.label) : id;
      })
      .join(", ");

    const lines = [
      tpl.greeting,
      "",
      `• ${tpl.name}: ${name}`,
      `• ${tpl.travelers}: ${guests}`,
      `• ${tpl.date}: ${date}`,
      `• ${tpl.area}: ${area}`
    ];

    if (interests) lines.push(`• ${tpl.interests}: ${interests}`);

    if (state.planItems.length > 0) {
      lines.push("", `${tpl.selected}:`);
      let totalUsd = 0;
      let totalIdr = 0;
      state.planItems.forEach((item) => {
        totalUsd += item.priceUsd;
        totalIdr += item.priceIdr;
        const itemName = state.lang === "id" ? item.nameId : item.nameEn;
        const itemDetail = state.lang === "id" ? item.detailId : item.detailEn;
        lines.push(`  - ${itemName}${itemDetail ? ` (${itemDetail})` : ""} — ${formatPrice(item.priceUsd, item.priceIdr)}`);
      });
      lines.push(`${tpl.estTotal}: ${formatPrice(totalUsd, totalIdr)}`);
    }

    if (notes) lines.push("", `${tpl.notes}: ${notes}`);

    return lines.join("\n");
  };

  // Render Entire UI
  const renderAll = () => {
    applyStaticTranslations();
    renderTourFilters();
    renderTours();
    renderExperiences();
    renderStudioAudiences();
    renderVisualTabs();
    renderVisualPackages();
    renderGalleryFilters();
    renderGallery();
    renderTransfers();
    renderStories();
    renderServiceChips();
    renderPlanSummary();
    renderFaq();
    if (els.tourModal.classList.contains("is-open")) renderTourModal();
    if (els.lightbox.classList.contains("is-open")) updateLightbox();
  };

  // Global Event Delegation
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

    const tourCat = e.target.closest("[data-tour-cat]");
    if (tourCat) {
      state.tourCategory = tourCat.dataset.tourCat;
      renderTourFilters();
      renderTours();
      return;
    }

    const openTour = e.target.closest("[data-open-tour]");
    if (openTour) {
      openTourModal(openTour.dataset.openTour);
      return;
    }

    const modalAddon = e.target.closest("[data-modal-addon]");
    if (modalAddon) {
      state.activeModalAddon = modalAddon.dataset.modalAddon;
      renderTourModal();
      return;
    }

    if (e.target.closest("#confirmTourPlanBtn")) {
      const tour = DATA.tours.find((x) => x.id === state.activeModalTourId);
      if (tour) {
        const addon = state.activeModalAddon;
        const addUsd = addon === "photo" ? tour.photoAddonUsd : addon === "both" ? tour.bothAddonUsd : 0;
        const addIdr = addon === "photo" ? tour.photoAddonIdr : addon === "both" ? tour.bothAddonIdr : 0;
        const detailEn =
          addon === "photo"
            ? "+ Dedicated Photographer"
            : addon === "both"
            ? "+ Photographer & 4K Film"
            : tour.duration.en;
        const detailId =
          addon === "photo"
            ? "+ Fotografer Khusus"
            : addon === "both"
            ? "+ Fotografer & Video 4K"
            : tour.duration.id;

        if (addon === "photo" || addon === "both") state.selectedServices.add("photo");
        if (addon === "both") state.selectedServices.add("video");

        upsertPlanItem({
          id: `tour-${tour.id}`,
          category: "tours",
          nameEn: tour.title.en,
          nameId: tour.title.id,
          detailEn,
          detailId,
          priceUsd: tour.priceUsd + addUsd,
          priceIdr: tour.priceIdr + addIdr
        });
        closeTourModal();
        $("#concierge").scrollIntoView({ behavior: "smooth" });
      }
      return;
    }

    const expToggle = e.target.closest("[data-toggle-exp]");
    if (expToggle) {
      const exp = DATA.experiences.find((x) => x.id === expToggle.dataset.toggleExp);
      if (!exp) return;
      const planId = `exp-${exp.id}`;
      if (isInPlan(planId)) {
        removePlanItem(planId);
      } else {
        upsertPlanItem({
          id: planId,
          category: "experiences",
          nameEn: exp.title.en,
          nameId: exp.title.id,
          detailEn: exp.duration.en,
          detailId: exp.duration.id,
          priceUsd: exp.priceUsd,
          priceIdr: exp.priceIdr
        });
      }
      return;
    }

    const vTab = e.target.closest("[data-visual-tab]");
    if (vTab) {
      state.visualTab = vTab.dataset.visualTab;
      renderVisualTabs();
      renderVisualPackages();
      return;
    }

    const vToggle = e.target.closest("[data-toggle-visual]");
    if (vToggle) {
      const allVisuals = [
        ...DATA.visualPackages.photo,
        ...DATA.visualPackages.video,
        ...DATA.visualPackages.bundle
      ];
      const pkg = allVisuals.find((x) => x.id === vToggle.dataset.toggleVisual);
      if (!pkg) return;
      const planId = `visual-${pkg.id}`;
      if (isInPlan(planId)) {
        removePlanItem(planId);
      } else {
        const cat = pkg.id.startsWith("video-") ? "video" : "photo";
        if (pkg.id.startsWith("bundle-")) state.selectedServices.add("video");
        upsertPlanItem({
          id: planId,
          category: cat,
          nameEn: pkg.name.en,
          nameId: pkg.name.id,
          detailEn: pkg.duration.en,
          detailId: pkg.duration.id,
          priceUsd: pkg.priceUsd,
          priceIdr: pkg.priceIdr
        });
      }
      return;
    }

    const gCat = e.target.closest("[data-gallery-cat]");
    if (gCat) {
      state.galleryFilter = gCat.dataset.galleryCat;
      renderGalleryFilters();
      renderGallery();
      return;
    }

    const lbOpen = e.target.closest("[data-open-lightbox]");
    if (lbOpen) {
      openLightbox(Number(lbOpen.dataset.openLightbox));
      return;
    }

    const tDir = e.target.closest("[data-transfer-dir]");
    if (tDir) {
      state.transferDirection = tDir.dataset.transferDir;
      renderTransfers();
      return;
    }

    const tVeh = e.target.closest("[data-transfer-vehicle]");
    if (tVeh) {
      state.transferVehicle = tVeh.dataset.transferVehicle;
      renderTransfers();
      return;
    }

    const sChip = e.target.closest("[data-service-chip]");
    if (sChip) {
      const id = sChip.dataset.serviceChip;
      if (state.selectedServices.has(id)) {
        state.selectedServices.delete(id);
      } else {
        state.selectedServices.add(id);
      }
      renderServiceChips();
      return;
    }

    const remBtn = e.target.closest("[data-remove-plan]");
    if (remBtn) {
      removePlanItem(remBtn.dataset.removePlan);
      return;
    }

    const faqBtn = e.target.closest("[data-faq-toggle]");
    if (faqBtn) {
      const item = faqBtn.closest(".faq-item");
      const isOpen = item.classList.toggle("is-open");
      faqBtn.setAttribute("aria-expanded", String(isOpen));
      return;
    }

    if (e.target.closest("[data-close-modal]")) closeTourModal();
    if (e.target.closest("[data-close-lightbox]")) closeLightbox();
    if (e.target.closest("[data-close-drawer]")) setDrawerOpen(false);
  });

  // Specific Listeners
  els.menuToggle.addEventListener("click", () => {
    const isOpen = els.mobileDrawer.classList.contains("is-open");
    setDrawerOpen(!isOpen);
  });

  els.transferZoneSelect.addEventListener("change", (e) => {
    state.transferZone = e.target.value;
    renderTransfers();
  });

  els.reserveTransferBtn.addEventListener("click", () => {
    const q = getTransferQuote();
    const dirObj = DATA.transfers.directions.find((d) => d.id === state.transferDirection);
    const isCharter = state.transferDirection === "charter";
    upsertPlanItem({
      id: "transfer-selected",
      category: "transfers",
      nameEn: isCharter ? `10h Private Car (${q.vehicle.name.en})` : `${dirObj.label.en} • ${q.vehicle.name.en}`,
      nameId: isCharter ? `Sewa Mobil 10 Jam (${q.vehicle.name.id})` : `${dirObj.label.id} • ${q.vehicle.name.id}`,
      detailEn: isCharter ? "Driver & fuel included" : q.zone.name.en,
      detailId: isCharter ? "Termasuk driver & BBM" : q.zone.name.id,
      priceUsd: q.usd,
      priceIdr: q.idr
    });
    $("#concierge").scrollIntoView({ behavior: "smooth" });
  });

  els.clearPlanBtn.addEventListener("click", () => {
    state.planItems = [];
    renderPlanSummary();
    renderTours();
    renderExperiences();
    renderVisualPackages();
    showToast(t("toasts.cleared"));
  });

  els.conciergeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!els.guestName.value.trim()) {
      els.guestName.focus();
      showToast(t("toasts.needName"));
      return;
    }
    const text = buildInquiryText();
    window.open(buildWaUrl(text), "_blank", "noopener,noreferrer");
  });

  els.copyBriefBtn.addEventListener("click", async () => {
    const text = buildInquiryText();
    try {
      await navigator.clipboard.writeText(text);
      showToast(t("toasts.copied"));
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(t("toasts.copied"));
    }
  });

  els.lightboxPrev.addEventListener("click", () => {
    state.lightboxIndex -= 1;
    updateLightbox();
  });

  els.lightboxNext.addEventListener("click", () => {
    state.lightboxIndex += 1;
    updateLightbox();
  });

  // Keyboard Accessibility
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (els.lightbox.classList.contains("is-open")) closeLightbox();
      else if (els.tourModal.classList.contains("is-open")) closeTourModal();
      else if (els.mobileDrawer.classList.contains("is-open")) setDrawerOpen(false);
    } else if (els.lightbox.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") {
        state.lightboxIndex -= 1;
        updateLightbox();
      } else if (e.key === "ArrowRight") {
        state.lightboxIndex += 1;
        updateLightbox();
      }
    }
  });

  // Scroll Effects (Header State, Progress Bar, Smart Floating Pill)
  const conciergeSection = $("#concierge");
  const footerSection = $(".site-footer");

  const syncFloatingVisibility = () => {
    const vh = window.innerHeight || 800;
    const pastHero = window.scrollY > Math.max(620, vh * 0.85);
    const cRect = conciergeSection ? conciergeSection.getBoundingClientRect() : null;
    const fRect = footerSection ? footerSection.getBoundingClientRect() : null;
    const inConcierge = Boolean(cRect && cRect.top < vh - 40 && cRect.bottom > 40);
    const inFooter = Boolean(fRect && fRect.top < vh);
    els.floatingConcierge.classList.toggle("is-visible", pastHero && !inConcierge && !inFooter);
  };

  const onScroll = () => {
    const y = window.scrollY;
    els.header.classList.toggle("is-scrolled", y > 40);
    syncFloatingVisibility();

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (y / maxScroll) * 100)) : 0;
    els.scrollProgress.style.width = `${pct}%`;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", syncFloatingVisibility, { passive: true });
  onScroll();

  // Scroll Reveal Observer
  const setupReveal = () => {
    const targets = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-revealed"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    targets.forEach((el) => io.observe(el));
  };

  // Set min date for travel input & footer year
  const today = new Date().toISOString().split("T")[0];
  els.travelDate.min = today;
  const yearEl = $("#currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Initialize
  renderAll();
  setupReveal();
})();
