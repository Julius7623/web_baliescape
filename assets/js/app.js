/* ==========================================================================
   Bali Escape — Interactive Controller (Deo Visual Swiss UX Engine)
   ========================================================================== */
(() => {
  "use strict";

  const DATA = window.BALI_ESCAPE_DATA;
  if (!DATA) return;

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const el = (tag, o = {}, kids = []) => {
    const e = document.createElement(tag);
    for (const a in o) {
      if (a === "text") e.textContent = o[a];
      else if (a === "className") e.className = o[a];
      else e.setAttribute(a, o[a]);
    }
    [].concat(kids).forEach((c) => c && e.append(c));
    return e;
  };
  const ic = (id, cls = "ic-s") => {
    const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("class", cls);
    s.setAttribute("aria-hidden", "true");
    const u = document.createElementNS("http://www.w3.org/2000/svg", "use");
    u.setAttribute("href", "#" + id);
    s.append(u);
    return s;
  };

  const NB = "\u00A0";
  const HR_ID = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const BL_ID = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  const HR_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const BL_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const state = {
    lang: (() => { try { return localStorage.getItem("be_lang") === "id" ? "id" : "en"; } catch { return "en"; } })(),
    curr: (() => { try { return localStorage.getItem("be_curr") === "IDR" ? "IDR" : "USD"; } catch { return "USD"; } })(),
    galIdx: 0,
    pkgIdx: 0,
    subIdx: {},
    selectedPkg: null // { catId, catTitleEn, catTitleId, sumEn, sumId, usd, idr }
  };

  const t = (path) => {
    let cur = DATA.i18n[state.lang];
    for (const p of path.split(".")) {
      if (cur == null) return path;
      cur = cur[p];
    }
    return cur ?? path;
  };
  const loc = (v) => (v == null ? "" : typeof v === "string" ? v : v[state.lang] ?? v.en ?? "");

  const fmtPrice = (usd, idr) => {
    if (state.curr === "IDR") {
      if (idr >= 1000000) {
        const m = idr / 1000000;
        const str = Number.isInteger(m) ? String(m) : m.toFixed(2).replace(/0$/, "").replace(".", ",");
        return "Rp" + NB + str + NB + "jt";
      }
      return "Rp" + NB + Math.round(idr / 1000) + NB + "rb";
    }
    return "$" + Math.round(usd).toLocaleString("en-US");
  };

  const fmtDate = (d) => {
    const m = (d || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return d;
    const dt = new Date(+m[1], +m[2] - 1, +m[3]);
    if (state.lang === "id") return `${HR_ID[dt.getDay()]}, ${+m[3]} ${BL_ID[+m[2] - 1]} ${m[1]}`;
    return `${HR_EN[dt.getDay()]}, ${+m[3]} ${BL_EN[+m[2] - 1]} ${m[1]}`;
  };

  const S = DATA.settings;
  const num = String(S.whatsapp || "").replace(/\D/g, "");
  const wa = (txt) => `https://wa.me/${num}?text=${encodeURIComponent(txt)}`;
  const fmtPhone = (n) => (n ? "+" + n.replace(/^(\d{2})(\d{3})(\d{4})(\d+)$/, "$1 $2-$3-$4") : "");
  const igHandle = (u) => {
    const m = String(u || "").match(/instagram\.com\/([^/?#]+)/i);
    return m ? "@" + m[1] : "Instagram";
  };

  // Toast
  let toastTm;
  const toast = (msg, type = "ok") => {
    const box = $("#toast");
    if (!box) return;
    box.replaceChildren(ic(type === "err" ? "ic-alert" : "ic-check", "ic-s"), el("span", { text: msg }));
    box.classList.toggle("is-err", type === "err");
    box.classList.add("show");
    clearTimeout(toastTm);
    toastTm = setTimeout(() => box.classList.remove("show"), 2800);
  };

  // Inline field error with gentle shake
  const setErr = (field, msg) => {
    const box = field && field.closest(".fld");
    if (!box) return;
    const errEl = box.querySelector(".f-err");
    if (msg) {
      field.classList.add("bad");
      field.classList.remove("ok");
      field.setAttribute("aria-invalid", "true");
      if (errEl) errEl.replaceChildren(ic("ic-alert", "ic-s"), el("span", { text: msg }));
      box.classList.remove("shake");
      void box.offsetWidth;
      box.classList.add("shake");
    } else {
      field.classList.remove("bad");
      field.removeAttribute("aria-invalid");
      if (errEl) errEl.replaceChildren();
    }
  };

  // Image helper & preloader
  const warmed = new Map();
  const warm = (u) => {
    if (!u || warmed.has(u)) return;
    const im = new Image();
    im.decoding = "async";
    im.src = u;
    warmed.set(u, im);
  };
  const ready = (u) => {
    const im = warmed.get(u);
    return !!(im && im.complete && im.naturalWidth);
  };
  const reduced = () => matchMedia("(prefers-reduced-motion:reduce)").matches;

  const mkImg = (src, alt, eager) => {
    const i = el("img", {
      className: "im",
      src: src || "",
      alt: alt || "",
      loading: eager ? "eager" : "lazy",
      decoding: "async"
    });
    i.setAttribute("fetchpriority", eager ? "high" : "low");
    i.onerror = () => i.classList.add("er");
    return i;
  };

  // Sliding underline segmented tabs (identical to Deo Visual)
  const SEGS = new Set();
  addEventListener("resize", () =>
    SEGS.forEach((s) => {
      if (s.box.isConnected) s.fn();
      else SEGS.delete(s);
    })
  );

  const seg = (box, names, fn, first = 0) => {
    SEGS.forEach((s) => { if (s.box === box) SEGS.delete(s); });
    box.replaceChildren();
    box.classList.remove("ready", "fade-l", "fade-r");
    box.setAttribute("role", "tablist");
    const th = el("i", { className: "th" });
    box.append(th);

    const fade = () => {
      const max = box.scrollWidth - box.clientWidth;
      box.classList.toggle("fade-l", max > 2 && box.scrollLeft > 2);
      box.classList.toggle("fade-r", max > 2 && box.scrollLeft < max - 2);
    };
    const mv = () => {
      const b = box.querySelector("button.on");
      if (b) {
        th.style.width = b.offsetWidth + "px";
        th.style.transform = `translateX(${b.offsetLeft}px)`;
      }
      fade();
    };
    const btns = [];
    const pick = (i, user) => {
      btns.forEach((x, k) => {
        x.classList.toggle("on", k === i);
        x.setAttribute("aria-selected", String(k === i));
        x.tabIndex = k === i ? 0 : -1;
      });
      mv();
      requestAnimationFrame(mv);
      if (user) {
        const b = btns[i];
        box.scrollTo({ left: b.offsetLeft - (box.clientWidth - b.offsetWidth) / 2, behavior: "smooth" });
        fn(i, false);
      }
    };
    names.forEach((n, i) => {
      const b = el("button", { type: "button", role: "tab", text: n });
      b.onclick = () => {
        if (!b.classList.contains("on")) pick(i, true);
      };
      btns.push(b);
      box.append(b);
    });
    box.onkeydown = (e) => {
      const k = btns.findIndex((x) => x.classList.contains("on"));
      let j = -1;
      if (e.key === "ArrowRight") j = (k + 1) % btns.length;
      if (e.key === "ArrowLeft") j = (k - 1 + btns.length) % btns.length;
      if (e.key === "Home") j = 0;
      if (e.key === "End") j = btns.length - 1;
      if (j >= 0) {
        e.preventDefault();
        pick(j, true);
        btns[j].focus({ preventScroll: true });
      }
    };
    box.addEventListener("scroll", fade, { passive: true });
    pick(first, false);
    fn(first, true);
    requestAnimationFrame(() => {
      mv();
      requestAnimationFrame(() => box.classList.add("ready"));
    });
    SEGS.add({ box, fn: mv });
  };

  // Smooth height-animated content swap (safe for nested sub-tabs)
  const swap = (box, fn) => {
    clearTimeout(box._a);
    clearTimeout(box._b);
    const parentSw = box.parentElement && box.parentElement.closest(".sw");
    if (parentSw) {
      clearTimeout(parentSw._b);
      parentSw.style.height = "";
      parentSw.style.overflow = "";
    }
    const h = box.offsetHeight;
    if (!h) {
      box.classList.remove("out");
      fn();
      return;
    }
    box.style.height = h + "px";
    box.style.overflow = "hidden";
    box.classList.add("out");
    box._a = setTimeout(() => {
      fn();
      box.style.height = "auto";
      const nh = box.offsetHeight;
      box.style.height = h + "px";
      void box.offsetHeight;
      box.style.height = nh + "px";
      box.classList.remove("out");
      box._b = setTimeout(() => {
        box.style.height = "";
        box.style.overflow = "";
      }, 300);
    }, 120);
  };

  // Scroll-reveal
  const rvIO =
    "IntersectionObserver" in window && !reduced()
      ? new IntersectionObserver(
          (es) => {
            es.forEach((e) => {
              if (e.isIntersecting) {
                e.target.classList.add("in");
                rvIO.unobserve(e.target);
              }
            });
          },
          { rootMargin: "0px 0px 40px 0px", threshold: 0.01 }
        )
      : null;

  const reveal = (nodes, stagger = false) => {
    if (!rvIO) return;
    [].concat(nodes)
      .filter(Boolean)
      .forEach((n, i) => {
        if (n.classList.contains("rv") || n.classList.contains("in")) return;
        const r = n.getBoundingClientRect();
        if (r.top < innerHeight * 0.96) return;
        n.classList.add("rv");
        if (stagger) {
          const st = i % 3;
          if (st) n.dataset.st = String(st);
        }
        rvIO.observe(n);
      });
  };

  // Lightbox with View Transitions + Swipe + Keyboard
  let lbList = [];
  let lbBtns = [];
  let lbCur = 0;
  let onLbState = null;

  const lb = $("#lb");
  const FOC = 'button,[href],[tabindex]:not([tabindex="-1"])';
  const INERT = ["main", "#hd", "footer"];
  let opener = null;
  let lbHist = false;
  let lbTm;

  const setInert = (on) => INERT.forEach((s) => { const n = $(s); if (n) n.inert = on; });
  const tagVt = (n) => { if (n) { n.style.viewTransitionName = "ph"; n.setAttribute("data-vt", ""); } };
  const morph = (fn) => {
    if (!document.startViewTransition || reduced()) return fn();
    const root = document.documentElement;
    lb.classList.add("vt");
    root.classList.add("vt-photo");
    const tr = document.startViewTransition(fn);
    const done = () => {
      lb.classList.remove("vt");
      root.classList.remove("vt-photo");
      $$("[data-vt]").forEach((n) => {
        n.style.viewTransitionName = "";
        n.removeAttribute("data-vt");
      });
    };
    tr.finished.then(done, done);
  };

  const preLb = (n) => {
    const i = lbList[(n + lbList.length) % lbList.length];
    if (i) warm(i.image);
  };

  function showLb(n, dir = 0) {
    clearTimeout(lbTm);
    const first = !lb.classList.contains("on");
    if (first) {
      opener = document.activeElement;
      if (onLbState) onLbState(true);
    }
    lbCur = (n + lbList.length) % lbList.length;
    const item = lbList[lbCur];
    const im = el("img", { src: item.image, alt: loc(item.title) });
    if (dir) im.classList.add(dir > 0 ? "sl-r" : "sl-l");
    const caption =
      loc(item.title) +
      " · " +
      loc(item.cat) +
      (lbList.length > 1 ? ` · ${lbCur + 1} / ${lbList.length}` : "");
    $("#lbc").replaceChildren(im, el("p", { id: "lbt", text: caption }));
    lb.classList.toggle("one", lbList.length < 2);
    if (first) {
      lb.classList.add("open");
      if (!lb.classList.contains("vt")) void lb.offsetWidth;
    }
    lb.classList.add("on");
    document.body.classList.add("lock");
    setInert(true);
    if (first) {
      if (!lbHist) {
        history.pushState({ lb: 1 }, "");
        lbHist = true;
      }
      setTimeout(() => lb.classList.contains("on") && lb.querySelector(".x").focus({ preventScroll: true }), 40);
    }
    if (lbList.length > 1) {
      preLb(lbCur + 1);
      preLb(lbCur - 1);
    }
  }

  function openLb(k, btn) {
    const item = lbList[k];
    const th = btn && (btn.querySelector("img.is-cur") || btn.querySelector("img"));
    if (th && ready(item.image) && th.getClientRects().length) {
      tagVt(th);
      morph(() => {
        th.style.viewTransitionName = "";
        showLb(k, 0);
        tagVt($("#lbc img"));
      });
    } else {
      showLb(k, 0);
    }
  }

  const closeNow = (pop) => {
    if (!lb.classList.contains("on")) return;
    clearTimeout(lbTm);
    lb.classList.remove("on");
    document.body.classList.remove("lock");
    setInert(false);
    if (onLbState) onLbState(false);
    if (lbHist) {
      lbHist = false;
      if (pop !== true) history.back();
    }
    if (opener && opener.isConnected) opener.focus({ preventScroll: true });
    opener = null;
    if (lb.classList.contains("vt") || reduced()) {
      lb.classList.remove("open");
      $("#lbc").replaceChildren();
    } else {
      lbTm = setTimeout(() => {
        if (!lb.classList.contains("on")) {
          lb.classList.remove("open");
          $("#lbc").replaceChildren();
        }
      }, 300);
    }
  };

  const closeLb = (pop) => {
    if (!lb.classList.contains("on")) return;
    const li = $("#lbc img");
    const btn = lbBtns[lbCur];
    const th = btn && (btn.querySelector("img.is-cur") || btn.querySelector("img"));
    const r = th && th.getBoundingClientRect();
    if (li && r && r.bottom > 0 && r.top < innerHeight) {
      tagVt(li);
      morph(() => {
        li.style.viewTransitionName = "";
        closeNow(pop);
        tagVt(th);
      });
    } else {
      closeNow(pop);
    }
  };

  addEventListener("popstate", () => closeLb(true));
  lb.onclick = (e) => {
    const b = e.target.closest("button");
    if (e.target.id === "lb" || b?.classList.contains("x")) closeLb();
    else if (b?.classList.contains("pv")) showLb(lbCur - 1, -1);
    else if (b?.classList.contains("nx")) showLb(lbCur + 1, 1);
  };
  let tx = 0;
  let ty = 0;
  lb.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - tx;
    const dy = e.changedTouches[0].clientY - ty;
    if (dy > 85 && Math.abs(dy) > Math.abs(dx) * 1.3) { closeLb(); return; }
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) && lbList.length > 1) showLb(lbCur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  });
  addEventListener("keydown", (e) => {
    if (!lb.classList.contains("on")) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft" && lbList.length > 1) showLb(lbCur - 1, -1);
    if (e.key === "ArrowRight" && lbList.length > 1) showLb(lbCur + 1, 1);
    if (e.key === "Tab") {
      const f = [...lb.querySelectorAll(FOC)].filter((x) => !x.disabled && x.getClientRects().length);
      const a = document.activeElement;
      const i = f.indexOf(a);
      if (!f.length) return;
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && (i < 0 || i === f.length - 1)) { e.preventDefault(); f[0].focus(); }
    }
  });

  // Hero Interactive Slideshow Stage (exact Deo Visual cadence & pause logic)
  const featured = DATA.works.filter((w) => w.hero);
  const hv = $("#hv");
  let heroTitleEl = null;
  let heroCatEl = null;
  let heroIdx = 0;

  if (featured.length && hv) {
    const SLIDE_MS = 5000;
    let timer = 0;
    let cleanTm = 0;
    let loadToken = 0;
    let startedAt = 0;
    let rem = SLIDE_MS;
    let pHover = false, pFocus = false, pTouch = false, pVis = document.hidden, pView = false, pLb = false;

    const frame = el("button", { type: "button", className: "hv-frame", "aria-label": "Preview featured photo" });
    const cue = el("span", { className: "exp-cue", "aria-hidden": "true" }, [ic("ic-expand", "ic-s")]);
    frame.append(cue);

    heroTitleEl = el("span", { className: "hv-title" });
    heroCatEl = el("span", { className: "hv-cat" });
    const metaEl = el("div", { className: "hv-meta" }, [heroTitleEl, heroCatEl]);
    const idxEl = el("span", { className: "hv-idx" });
    const prevBtn = el("button", { type: "button", "aria-label": "Previous slide" }, [ic("ic-left", "ic-s")]);
    const nextBtn = el("button", { type: "button", "aria-label": "Next slide" }, [ic("ic-right", "ic-s")]);
    const ctrl = el("div", { className: "hv-ctrl" }, [idxEl, prevBtn, nextBtn]);
    const bar = el("div", { className: "hv-bar" }, [metaEl, ctrl]);

    const dots = [];
    const prog = el(
      "div",
      { className: "hv-prog", role: "group", "aria-label": "Choose featured slide" },
      featured.map((_, i) => {
        const d = el("button", { type: "button", className: "hv-seg", "aria-label": `Slide ${i + 1} of ${featured.length}` }, [el("i")]);
        d.onclick = () => { if (i !== heroIdx) goHero(i, false); };
        dots.push(d);
        return d;
      })
    );

    const isPaused = () => featured.length < 2 || reduced() || pHover || pFocus || pTouch || pVis || pView || pLb;

    const syncProg = (reset) => {
      dots.forEach((d, k) => {
        d.classList.toggle("done", k < heroIdx);
        if (k === heroIdx) {
          if (reset) { d.classList.remove("run"); void d.offsetWidth; }
          d.classList.add("run");
          d.setAttribute("aria-current", "true");
        } else {
          d.classList.remove("run");
          d.removeAttribute("aria-current");
        }
      });
    };

    const syncPlay = () => {
      clearTimeout(timer);
      timer = 0;
      const paused = isPaused();
      hv.classList.toggle("paused", paused);
      if (paused) {
        if (startedAt) { rem = Math.max(400, rem - (Date.now() - startedAt)); startedAt = 0; }
        return;
      }
      startedAt = Date.now();
      timer = setTimeout(() => {
        if (!isPaused()) goHero(heroIdx + 1, false);
      }, rem);
    };

    const mountImg = (it, animate) => {
      const tok = ++loadToken;
      const pic = mkImg(it.image, loc(it.title), true);
      pic.classList.add("is-cur");
      const prevImgs = [...frame.querySelectorAll("img")];
      if (!animate || !prevImgs.length || reduced()) {
        clearTimeout(cleanTm);
        prevImgs.forEach((x) => x.remove());
        frame.insertBefore(pic, cue);
        return;
      }
      prevImgs.slice(0, -1).forEach((x) => x.remove());
      prevImgs.forEach((x) => { x.classList.remove("is-cur", "hv-enter", "hv-live"); x.classList.add("hv-old"); });
      pic.classList.add("hv-enter");
      frame.insertBefore(pic, cue);
      const revealPic = () => {
        if (tok !== loadToken || !pic.isConnected) return;
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            if (tok !== loadToken || !pic.isConnected) return;
            pic.classList.add("hv-live");
            clearTimeout(cleanTm);
            cleanTm = setTimeout(() => {
              if (tok !== loadToken) return;
              frame.querySelectorAll("img.hv-old").forEach((x) => x.remove());
              pic.classList.remove("hv-enter", "hv-live");
            }, 760);
          })
        );
      };
      if (pic.complete && pic.naturalWidth) revealPic();
      else {
        pic.addEventListener("load", revealPic, { once: true });
        pic.addEventListener("error", revealPic, { once: true });
      }
    };

    const goHero = (n, isInit) => {
      heroIdx = (n + featured.length) % featured.length;
      const it = featured[heroIdx];
      mountImg(it, !isInit);
      heroTitleEl.textContent = loc(it.title);
      heroCatEl.textContent = loc(it.cat);
      if (!isInit && !reduced()) {
        metaEl.classList.remove("hv-fade");
        void metaEl.offsetWidth;
        metaEl.classList.add("hv-fade");
      }
      idxEl.textContent = `${heroIdx + 1} / ${featured.length}`;
      warm(featured[(heroIdx + 1) % featured.length].image);
      rem = SLIDE_MS;
      startedAt = 0;
      syncProg(true);
      syncPlay();
    };

    frame.onclick = () => {
      lbList = featured;
      lbBtns = featured.map((_, idx) => (idx === heroIdx ? frame : null));
      openLb(heroIdx, frame);
    };
    prevBtn.onclick = () => goHero(heroIdx - 1, false);
    nextBtn.onclick = () => goHero(heroIdx + 1, false);

    hv.setAttribute("role", "region");
    hv.setAttribute("aria-roledescription", "carousel");
    hv.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { pHover = true; syncPlay(); } });
    hv.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") { pHover = false; syncPlay(); } });
    hv.addEventListener("focusin", (e) => { if (e.target && e.target.matches && e.target.matches(":focus-visible")) { pFocus = true; syncPlay(); } });
    hv.addEventListener("focusout", (e) => { if (!hv.contains(e.relatedTarget)) { pFocus = false; syncPlay(); } });
    document.addEventListener("visibilitychange", () => { pVis = document.hidden; syncPlay(); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((es) => { pView = !es[0].isIntersecting; syncPlay(); }, { threshold: 0.15 }).observe(hv);
    }
    onLbState = (open) => { pLb = open; syncPlay(); };

    let hx = 0, hy = 0;
    frame.addEventListener("touchstart", (e) => { hx = e.touches[0].clientX; hy = e.touches[0].clientY; pTouch = true; syncPlay(); }, { passive: true });
    frame.addEventListener("touchcancel", () => { pTouch = false; syncPlay(); }, { passive: true });
    frame.addEventListener("touchend", (e) => {
      pTouch = false;
      const dx = e.changedTouches[0].clientX - hx;
      const dy = e.changedTouches[0].clientY - hy;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) { e.preventDefault(); goHero(heroIdx + (dx < 0 ? 1 : -1), false); }
      else syncPlay();
    });

    hv.append(frame, prog, bar);
    goHero(0, true);
  }

  // Booking DOM refs
  const pkgChip = $("#pkg-chip");
  const pkgVal = $("#pkg-val");
  const pkgClr = $("#pkg-clr");
  const ev = $("#ev");
  const fn = $("#fn");
  const dt = $("#dt");
  const px = $("#px");
  const locInp = $("#loc-inp");
  const fm = $("#fm");
  const dw = $("#dw");
  const dh = $("#dh");
  const dcl = $("#dcl");
  const wapTxt = $("#wap-txt");
  let evTouched = false;

  const buildWaMsg = () => {
    const name = fn.value.trim();
    const serviceVal = ev.value;
    const dateVal = dt.value;
    const guestsVal = px.value;
    const areaVal = locInp.value.trim();
    const noteVal = fm.value.trim();

    let line =
      state.lang === "id"
        ? name
          ? `Halo ${S.brand}, saya ${name}. Saya ingin menanyakan jadwal & booking untuk ${serviceVal}`
          : `Halo ${S.brand}, saya ingin menanyakan jadwal & booking untuk ${serviceVal}`
        : name
        ? `Hello ${S.brand}, I'm ${name}. I'd like to inquire about availability & booking for ${serviceVal}`
        : `Hello ${S.brand}, I'd like to inquire about availability & booking for ${serviceVal}`;

    if (state.selectedPkg) {
      const sTxt = state.lang === "id" ? state.selectedPkg.sumId : state.selectedPkg.sumEn;
      const pTxt = fmtPrice(state.selectedPkg.usd, state.selectedPkg.idr);
      line += ` — ${sTxt} (${pTxt})`;
    }
    if (dateVal) line += (state.lang === "id" ? " pada " : " on ") + fmtDate(dateVal);
    line += ".";

    const extras = [];
    if (guestsVal) extras.push((state.lang === "id" ? "Peserta: " : "Travelers: ") + guestsVal);
    if (areaVal) extras.push((state.lang === "id" ? "Hotel / Area: " : "Hotel / Area: ") + areaVal);
    if (noteVal) extras.push((state.lang === "id" ? "Catatan: " : "Notes: ") + noteVal);
    if (extras.length) line += "\n" + extras.join("\n");
    return line;
  };

  const syncPreview = () => {
    if (wapTxt) wapTxt.textContent = buildWaMsg();
  };

  const renderPkgChip = () => {
    if (!state.selectedPkg) {
      pkgChip.hidden = true;
      pkgVal.textContent = "";
      return;
    }
    const cTitle = state.lang === "id" ? state.selectedPkg.catTitleId : state.selectedPkg.catTitleEn;
    const sum = state.lang === "id" ? state.selectedPkg.sumId : state.selectedPkg.sumEn;
    pkgVal.textContent = `${cTitle} · ${sum} (${fmtPrice(state.selectedPkg.usd, state.selectedPkg.idr)})`;
    pkgChip.hidden = false;
  };

  const applyPkg = (catObj, sumEn, sumId, usd, idr) => {
    state.selectedPkg = {
      catId: catObj.id,
      catTitleEn: catObj.title.en,
      catTitleId: catObj.title.id,
      sumEn,
      sumId,
      usd,
      idr
    };
    const desired = loc(catObj.title);
    if ([...ev.options].some((o) => o.value === desired)) ev.value = desired;
    renderPkgChip();
    syncPreview();
    toast(t("toast.pkgPicked"));
    $("#kontak").scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => { if (!fn.value.trim()) fn.focus({ preventScroll: true }); }, 520);
  };

  const clearPkg = (silent) => {
    state.selectedPkg = null;
    renderPkgChip();
    syncPreview();
    if (!silent) toast(t("toast.pkgCleared"));
  };
  if (pkgClr) pkgClr.onclick = () => clearPkg(false);

  // Gallery renderer
  const drawGallery = (idx) => {
    state.galIdx = idx;
    const cat = DATA.galleryCats[idx];
    const g = $("#grid");
    g.replaceChildren();
    const fl = cat.id === "all" ? DATA.works : DATA.works.filter((w) => w.catId === cat.id);
    const btns = [];

    if (!fl.length) {
      g.append(el("p", { className: "empty", text: t("gallery.empty") }));
      g.dataset.n = "0";
      return;
    }

    fl.forEach((item, k) => {
      const cue = el("span", { className: "exp-cue", "aria-hidden": "true" }, [ic("ic-expand", "ic-s")]);
      const ph = el("div", { className: "ph" }, [mkImg(item.image, loc(item.title), k < 3), cue]);
      const cap = el("div", { className: "item-cap" }, [el("b", { text: loc(item.title) }), el("small", { text: loc(item.sub) })]);
      const b = el("button", { className: "item", type: "button", "aria-label": loc(item.title) }, [ph, cap]);
      btns[k] = b;
      b.onclick = () => {
        lbList = fl;
        lbBtns = btns;
        openLb(k, b);
      };
      b.addEventListener("pointerenter", () => warm(item.image), { once: true });
      g.append(b);
    });

    // Keep All view crisp at 6 initially with smooth toggle for remaining works
    const extra = cat.id === "all" ? [...g.querySelectorAll(":scope>.item")].slice(6) : [];
    if (extra.length) {
      extra.forEach((x) => (x.hidden = true));
      const m = el("button", { type: "button", className: "btn ghost more-ph", text: t("gallery.showMore") });
      m.onclick = () => {
        const open = extra[0].hidden;
        const y = m.getBoundingClientRect().top;
        extra.forEach((x) => (x.hidden = !open));
        m.textContent = open ? t("gallery.showLess") : t("gallery.showMore");
        m.classList.toggle("quiet", open);
        m.classList.toggle("ghost", !open);
        if (!open) scrollBy({ top: m.getBoundingClientRect().top - y, behavior: "instant" });
      };
      g.append(m);
    }

    g.dataset.n = String(Math.min(fl.length, 6));
  };

  // Pricing & Packages renderer (cards with radio rows, sub-tabs, and rate lists)
  const renderCardsView = (catObj, cards, variantObj) => {
    const g = el("div", { className: "cards dyn" });
    cards.forEach((card) => {
      const opts = card.options || [];
      let picked = Math.max(0, opts.findIndex((o) => o.default));
      const rowsBox = el("div", { className: "pc-rows", role: "radiogroup", "aria-label": loc(card.title) });
      const rowBtns = [];
      const ctaBtn = el("button", { type: "button", className: "btn ghost pc-go" });

      const syncCard = () => {
        rowBtns.forEach((rb, idx) => {
          rb.classList.toggle("sel", idx === picked);
          rb.setAttribute("aria-checked", String(idx === picked));
        });
        const opt = opts[picked];
        const pTxt = fmtPrice(opt.usd, opt.idr);
        ctaBtn.replaceChildren(el("span", { text: `${t("packages.choose")} ${loc(opt.label)} · ${pTxt}` }));
      };

      opts.forEach((opt, i) => {
        const rb = el("button", { type: "button", role: "radio", className: "pr-opt", "aria-checked": String(i === picked) }, [
          el("span", { className: "rad", "aria-hidden": "true" }),
          ic(opt.icon || "ic-cam", "ic-opt"),
          el("div", { className: "pr-k" }, [el("span", { text: loc(opt.label) })]),
          el("b", { text: fmtPrice(opt.usd, opt.idr) })
        ]);
        rb.onclick = () => { picked = i; syncCard(); };
        rowBtns.push(rb);
        rowsBox.append(rb);
      });

      ctaBtn.onclick = () => {
        const opt = opts[picked];
        const prefEn = variantObj ? variantObj.name.en + " · " : "";
        const prefId = variantObj ? variantObj.name.id + " · " : "";
        applyPkg(catObj, `${prefEn}${card.title.en} · ${opt.label.en}`, `${prefId}${card.title.id} · ${opt.label.id}`, opt.usd, opt.idr);
      };
      syncCard();

      const top = el("div", { className: "pc-top" }, [
        card.meta ? el("span", { className: "pc-meta", text: loc(card.meta) }) : null,
        el("h4", { text: loc(card.title) }),
        card.desc ? el("p", { className: "pc-desc", text: loc(card.desc) }) : null
      ]);
      g.append(el("div", { className: "pc" }, [top, rowsBox, ctaBtn]));
    });
    g.dataset.n = String(cards.length === 4 ? 2 : Math.min(cards.length, 3));
    return g;
  };

  const renderListView = (catObj, rows, variantObj) => {
    const wrap = el("div");
    if (variantObj && variantObj.sub) wrap.append(el("p", { className: "pn-sub", text: loc(variantObj.sub) }));
    const l = el("div", { className: "ls" });
    rows.forEach((r) => {
      const pTxt = fmtPrice(r.usd, r.idr);
      const b = el("button", { type: "button", className: "btn sm ghost", text: t("packages.chooseShort") });
      b.onclick = () => {
        const prefEn = variantObj ? variantObj.name.en + " · " : "";
        const prefId = variantObj ? variantObj.name.id + " · " : "";
        applyPkg(catObj, `${prefEn}${r.title.en}`, `${prefId}${r.title.id}`, r.usd, r.idr);
      };
      const main = el("div", { className: "li-main" }, [
        el("span", { text: loc(r.title) }),
        r.sub ? el("small", { text: loc(r.sub) }) : null
      ]);
      l.append(el("div", { className: "li" }, [main, el("b", { text: pTxt }), b]));
    });
    wrap.append(l);
    return wrap;
  };

  const showPkgCat = (n) => {
    state.pkgIdx = n;
    const c = DATA.packages[n];
    const pb = $("#pb");
    if (!evTouched && !state.selectedPkg && c) {
      ev.value = loc(c.title);
      syncPreview();
    }
    pb.replaceChildren(c.subtitle ? el("p", { className: "pn-sub", text: loc(c.subtitle) }) : null);

    if (c.mode === "cards") {
      pb.append(renderCardsView(c, c.cards, null));
    } else if (c.mode === "list") {
      pb.append(renderListView(c, c.rows, null));
    } else if (c.mode === "subtabs" || c.mode === "subtabs-list") {
      const sg = el("div", { className: "seg sg" });
      const box = el("div", { className: "sw" });
      pb.append(sg, box);
      const savedSub = state.subIdx[c.id] || 0;
      const drawSub = (k) => {
        state.subIdx[c.id] = k;
        const v = c.variants[k];
        const node = c.mode === "subtabs" ? renderCardsView(c, v.cards, v) : renderListView(c, v.rows, v);
        box.replaceChildren(node);
      };
      seg(
        sg,
        c.variants.map((v) => loc(v.name)),
        (k, init) => (init ? drawSub(k) : swap(box, () => drawSub(k))),
        savedSub
      );
    }

    if (c.note) pb.append(el("p", { className: "cn", text: loc(c.note) }));
  };

  // Contact ledger & footer links
  const renderContactsAndFooter = () => {
    const cgl = $("#cgl");
    if (cgl) {
      cgl.replaceChildren();
      const addRow = (k, nodes) => cgl.append(el("div", { className: "cg-row" }, [el("dt", { text: k }), el("dd", {}, nodes)]));
      if (num) {
        const cpBtn = el("button", { type: "button", className: "cp-btn", "aria-label": "Copy WhatsApp number", title: "Copy number" }, [ic("ic-copy", "ic-s")]);
        cpBtn.onclick = async () => {
          try {
            await navigator.clipboard.writeText("+" + num);
            cpBtn.replaceChildren(ic("ic-check", "ic-s"));
            cpBtn.classList.add("done");
            toast(t("toast.copiedWa"));
            setTimeout(() => {
              cpBtn.replaceChildren(ic("ic-copy", "ic-s"));
              cpBtn.classList.remove("done");
            }, 1800);
          } catch {
            toast(t("toast.copyErr"), "err");
          }
        };
        addRow("WhatsApp", [el("a", { href: wa(t("hero.waGreeting")), target: "_blank", rel: "noopener noreferrer", text: fmtPhone(num) }), cpBtn]);
      }
      if (S.instagram) addRow("Instagram", [el("a", { href: S.instagram, target: "_blank", rel: "noopener noreferrer", text: igHandle(S.instagram) })]);
      if (S.email) addRow("Email", [el("a", { href: "mailto:" + S.email, text: S.email })]);
      addRow(t("booking.hours"), [document.createTextNode(loc(S.hours))]);
      addRow(t("booking.location"), [document.createTextNode(S.locationFull)]);
    }

    const fts = $("#fts");
    if (fts) {
      fts.replaceChildren();
      if (num) fts.append(el("a", { href: wa(t("hero.waGreeting")), target: "_blank", rel: "noopener noreferrer", text: "WhatsApp" }));
      if (S.instagram) fts.append(el("a", { href: S.instagram, target: "_blank", rel: "noopener noreferrer", text: "Instagram" }));
      if (S.email) fts.append(el("a", { href: "mailto:" + S.email, text: "Email" }));
    }

    $("#ft").textContent = `© ${new Date().getFullYear()} ${S.brand} · Explore Bali. Capture Memories.`;
    $("#hwa").href = wa(t("hero.waGreeting"));
    $("#ig").href = S.instagram;
  };

  // Sync static i18n, dropdown options, hero tags, and dynamic views
  const renderAll = () => {
    document.documentElement.lang = state.lang;
    $$("[data-i18n]").forEach((node) => {
      const val = t(node.dataset.i18n);
      if (typeof val === "string") node.textContent = val;
    });

    $("#langBtn").textContent = state.lang.toUpperCase();
    $("#currBtn").textContent = state.curr;

    const tagBox = $("#tag");
    tagBox.replaceChildren(...t("hero.tags").map((txt) => el("span", { text: txt })));

    fn.placeholder = t("booking.namePh");
    locInp.placeholder = t("booking.areaPh");
    fm.placeholder = t("booking.notesPh");

    // Populate Service select preserving current index
    const prevEvIdx = Math.max(0, ev.selectedIndex);
    ev.replaceChildren(
      ...DATA.packages.map((c) => el("option", { value: loc(c.title), text: loc(c.title) })),
      el("option", { value: t("booking.other"), text: t("booking.other") })
    );
    ev.selectedIndex = Math.min(prevEvIdx, ev.options.length - 1);

    // Populate Travelers select preserving current index
    const prevPxIdx = px.selectedIndex >= 0 ? px.selectedIndex : 1;
    px.replaceChildren(...t("guestsList").map((g) => el("option", { value: g, text: g })));
    px.selectedIndex = Math.min(prevPxIdx, px.options.length - 1);

    // Sync Hero slide caption text
    if (heroTitleEl && featured[heroIdx]) {
      heroTitleEl.textContent = loc(featured[heroIdx].title);
      heroCatEl.textContent = loc(featured[heroIdx].cat);
    }

    // Re-render segmented filters & pricing
    seg(
      $("#flt"),
      DATA.galleryCats.map((c) => loc(c.label)),
      (i, init) => (init ? drawGallery(i) : swap($("#grid"), () => drawGallery(i))),
      state.galIdx
    );

    seg(
      $("#hp"),
      DATA.packages.map((c) => loc(c.title)),
      (i, init) => (init ? showPkgCat(i) : swap($("#pb"), () => showPkgCat(i))),
      state.pkgIdx
    );

    renderContactsAndFooter();
    renderPkgChip();
    syncDate();
    syncThemeLabel();
    syncPreview();
  };

  // Language & Currency Switchers
  $("#langBtn").onclick = () => {
    state.lang = state.lang === "en" ? "id" : "en";
    try { localStorage.setItem("be_lang", state.lang); } catch {}
    renderAll();
  };

  $("#currBtn").onclick = () => {
    state.curr = state.curr === "USD" ? "IDR" : "USD";
    try { localStorage.setItem("be_curr", state.curr); } catch {}
    renderAll();
  };

  // 1-Frame Synced Theme Toggle (exact Deo Visual implementation)
  const root = document.documentElement;
  const tbtn = $("#tt");
  const syncThemeLabel = () => {
    const light = root.dataset.theme === "light";
    if (tbtn) {
      const lab = light ? t("theme.toDark") : t("theme.toLight");
      tbtn.setAttribute("aria-label", lab);
      tbtn.title = lab;
    }
  };
  let txRaf = 0, txRaf2 = 0;
  const setTheme = (mode, save, pop) => {
    if (root.dataset.theme === mode) return;
    cancelAnimationFrame(txRaf);
    cancelAnimationFrame(txRaf2);
    root.classList.add("no-tx");
    root.dataset.theme = mode;
    if (save) { try { localStorage.setItem("be_theme", mode); } catch {} }
    syncThemeLabel();
    SEGS.forEach((s) => { if (s.box.isConnected) s.fn(); });
    void root.offsetWidth;
    if (pop && tbtn) {
      tbtn.classList.remove("pop");
      void tbtn.offsetWidth;
      tbtn.classList.add("pop");
    }
    txRaf = requestAnimationFrame(() => {
      txRaf2 = requestAnimationFrame(() => {
        txRaf = txRaf2 = 0;
        root.classList.remove("no-tx");
      });
    });
  };
  if (tbtn) tbtn.onclick = () => setTheme(root.dataset.theme === "light" ? "dark" : "light", true, true);

  // Date field & Form interactions
  const t0 = new Date();
  const syncDate = () => {
    const has = !!dt.value;
    dw.classList.toggle("has", has);
    dh.textContent = has ? fmtDate(dt.value) : t("booking.dateOpt");
    if (dcl) dcl.hidden = !has;
    syncPreview();
  };
  dt.onchange = syncDate;
  dt.oninput = syncDate;
  dt.min = `${t0.getFullYear()}-${String(t0.getMonth() + 1).padStart(2, "0")}-${String(t0.getDate()).padStart(2, "0")}`;
  if (dw) dw.addEventListener("click", (e) => { if (e.target.closest(".dcl")) return; try { if (dt.showPicker) dt.showPicker(); } catch {} });
  if (dcl) dcl.onclick = (e) => { e.preventDefault(); e.stopPropagation(); dt.value = ""; syncDate(); };

  ev.addEventListener("change", () => {
    evTouched = true;
    if (state.selectedPkg && ev.value !== loc({ en: state.selectedPkg.catTitleEn, id: state.selectedPkg.catTitleId })) clearPkg(true);
    syncPreview();
  });
  px.addEventListener("change", syncPreview);
  locInp.addEventListener("input", syncPreview);
  fn.addEventListener("input", () => {
    const v = fn.value.trim();
    if (v.length >= 2) { setErr(fn, ""); fn.classList.add("ok"); }
    else fn.classList.remove("ok");
    syncPreview();
  });
  fm.addEventListener("input", syncPreview);

  $("#f").onsubmit = (e) => {
    e.preventDefault();
    const v = fn.value.trim();
    if (!v) { setErr(fn, t("err.nameEmpty")); fn.focus(); return; }
    if (v.length < 2) { setErr(fn, t("err.nameShort")); fn.focus(); return; }
    setErr(fn, "");
    const sb = $("#sb");
    const st = sb.querySelector("span");
    window.open(wa(buildWaMsg()), "_blank", "noopener,noreferrer");
    st.textContent = t("booking.opening");
    toast(t("toast.waReady"));
    setTimeout(() => (st.textContent = t("booking.submit")), 2400);
  };

  // Auto-grow textarea with character counter
  const grow = (ta) => {
    if (!ta.getClientRects().length) return;
    ta.style.height = "auto";
    ta.style.height = ta.scrollHeight + ta.offsetHeight - ta.clientHeight + "px";
  };
  const max = +fm.maxLength;
  const cc = el("small", { className: "cc" }, [el("span"), el("span", { className: "cn2" })]);
  const cnt = cc.lastChild;
  const updCc = () => {
    const l = fm.value.length;
    cnt.textContent = `${l}/${max}`;
    cc.classList.toggle("near", l >= max * 0.9 && l < max);
    cc.classList.toggle("full", l >= max);
    grow(fm);
  };
  fm.addEventListener("input", updCc);
  fm.after(cc);
  updCc();

  // Header sticky shadow & Desktop Scroll-Spy
  const hd = $("#hd");
  let tk = 0;
  const onScr = () => { tk = 0; hd.classList.toggle("s", scrollY > 12); };
  addEventListener("scroll", () => { if (!tk) { tk = 1; requestAnimationFrame(onScr); } }, { passive: true });
  onScr();

  const navLinks = $$("#nv a");
  const secIds = ["galeri", "harga", "kontak"];
  let curId = null, lockSpy = 0, spyRaf = 0, prefId = null;
  const setSpy = (id) => {
    if (id === curId) return;
    curId = id;
    navLinks.forEach((l) => {
      if (id && l.hash === "#" + id) l.setAttribute("aria-current", "true");
      else l.removeAttribute("aria-current");
    });
  };
  const runSpy = () => {
    spyRaf = 0;
    if (lockSpy) return;
    if (prefId) {
      const s = $("#" + prefId);
      const top = s ? s.getBoundingClientRect().top : -999;
      if (top > -40 && top < innerHeight * 0.6) { setSpy(prefId); return; }
      prefId = null;
    }
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) { setSpy("kontak"); return; }
    const y = scrollY + Math.max(0, hd.getBoundingClientRect().bottom) + 48;
    let found = null;
    secIds.forEach((id) => {
      const s = $("#" + id);
      if (s && s.offsetParent !== null && s.getBoundingClientRect().top + scrollY <= y) found = id;
    });
    setSpy(found);
  };
  const scheduleSpy = () => { if (!spyRaf) spyRaf = requestAnimationFrame(runSpy); };
  const unlockSpy = () => { if (lockSpy) { lockSpy = 0; scheduleSpy(); } };
  navLinks.forEach((l) =>
    l.addEventListener("click", () => {
      const id = l.hash.slice(1);
      setSpy(id);
      prefId = id;
      lockSpy = 1;
      setTimeout(unlockSpy, 1200);
    })
  );
  ["wheel", "touchstart", "keydown"].forEach((evName) => addEventListener(evName, () => { lockSpy = 0; prefId = null; }, { passive: true }));
  addEventListener("scroll", scheduleSpy, { passive: true });
  addEventListener("resize", scheduleSpy);

  // Initial render
  renderAll();
  reveal($$("#galeri .item"), true);
  reveal($$("#pb .pc"), true);
  reveal([$("#kontak .cg-info"), $("#f")], true);
  scheduleSpy();
})();
