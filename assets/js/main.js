/* ============================================================
   IBAAD BAIG | Portfolio interactions
   EDIT ME: add your real contact details below.
   ============================================================ */
const SITE_CONFIG = {
  email: "ibaadbaig777@gmail.com",
  whatsapp: "923265491606" // +92 326 5491606
};

(function () {
  "use strict";

  /* ---------- Theme switch ---------- */
  const themeToggle = document.getElementById("themeToggle");
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  function applyTheme(theme, save) {
    const dark = theme === "dark";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(dark));
      themeToggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
      themeToggle.title = dark ? "Switch to light theme" : "Switch to dark theme";
    }
    document.querySelectorAll(".wordmark-logo").forEach(function (logo) {
      logo.src = logo.src.replace(/logo-mark(-white)?\.svg/, dark ? "logo-mark-white.svg" : "logo-mark.svg");
    });
    if (themeMeta) themeMeta.setAttribute("content", dark ? "#0A0A0A" : "#000000");
    if (save) {
      try { localStorage.setItem("ibaad-theme", dark ? "dark" : "light"); } catch (e) {}
    }
  }
  applyTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light", false);
  /* Theme compare slider: drag to reveal the other theme with a soft
     jelly bend, colored text glitch and particles at the edge. */
  let themeSliderOpen = false;
  function openThemeSlider() {
    if (themeSliderOpen) return;
    themeSliderOpen = true;
    const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    const opposite = current === "dark" ? "light" : "dark";
    const overlay = document.createElement("div");
    overlay.className = "theme-slider";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-label", "Drag to switch theme");
    overlay.innerHTML =
      '<iframe class="theme-slider-frame" title="Theme preview" aria-hidden="true" tabindex="-1"></iframe>' +
      '<iframe class="theme-slider-glitch" title="" aria-hidden="true" tabindex="-1"></iframe>' +
      '<svg width="0" height="0" style="position:absolute"><defs><clipPath id="themeBendClip" clipPathUnits="userSpaceOnUse"><path id="themeBendPath"/></clipPath></defs></svg>' +
      '<div class="theme-slider-handle" aria-hidden="true">&#8596;</div>' +
      '<p class="theme-slider-hint">Drag to switch theme &middot; Esc to cancel</p>';
    document.body.appendChild(overlay);
    document.body.classList.add("theme-slider-lock");
    const frame = overlay.querySelector(".theme-slider-frame");
    const glitch = overlay.querySelector(".theme-slider-glitch");
    const handle = overlay.querySelector(".theme-slider-handle");
    const bendPath = overlay.querySelector("#themeBendPath");
    frame.style.clipPath = "url(#themeBendClip)";
    [frame, glitch].forEach(function (f) {
      f.src = window.location.href;
      f.addEventListener("load", function () {
        try {
          const doc = f.contentDocument;
          doc.documentElement.dataset.theme = opposite;
          const st = doc.createElement("style");
          st.textContent = "*{animation:none!important;transition:none!important}.reveal{opacity:1!important;transform:none!important}::-webkit-scrollbar{display:none}html{scrollbar-width:none}";
          doc.head.appendChild(st);
          doc.querySelectorAll(".wordmark-logo").forEach(function (logo) {
            logo.src = logo.src.replace(/logo-mark(-white)?\.svg/, opposite === "dark" ? "logo-mark-white.svg" : "logo-mark.svg");
          });
          f.contentWindow.scrollTo(0, window.scrollY);
        } catch (e) {}
      });
    });
    let target = 72, pos = 100, vel = 0, bend = 0, bendVel = 0;
    let dragging = false, moved = 0, startX = 0, lastDot = 0, closing = false, raf = 0;
    function spawnDots(x, n) {
      for (let i = 0; i < n; i++) {
        const d = document.createElement("span");
        d.className = "theme-slider-dot";
        const s = 3 + Math.random() * 5;
        d.style.width = s + "px"; d.style.height = s + "px";
        d.style.background = ["#C90500", "#00c8e0", "#F5F5F2", "#ff4b45"][Math.floor(Math.random() * 4)];
        d.style.left = x + "px";
        d.style.top = (30 + Math.random() * (window.innerHeight - 60)) + "px";
        overlay.appendChild(d);
        d.animate([
          { transform: "translate(0,0) scale(1)", opacity: 0.95 },
          { transform: "translate(" + ((Math.random() - 0.5) * 130) + "px," + ((Math.random() - 0.5) * 95) + "px) scale(0)", opacity: 0 }
        ], { duration: 750, easing: "cubic-bezier(.2,.8,.2,1)" }).onfinish = function () { d.remove(); };
      }
    }
    function close(switchTheme) {
      if (closing) return;
      closing = true;
      target = switchTheme ? 0 : 100;
      setTimeout(function () {
        cancelAnimationFrame(raf);
        overlay.remove();
        document.body.classList.remove("theme-slider-lock");
        themeSliderOpen = false;
        if (switchTheme) applyTheme(opposite, true);
      }, 620);
    }
    function loop() {
      vel += (target - pos) * (dragging ? 0.15 : 0.075);
      vel *= dragging ? 0.76 : 0.82;
      pos += vel;
      const bendTarget = Math.max(-18, Math.min(18, vel * 3.6));
      bendVel += (bendTarget - bend) * 0.11;
      bendVel *= 0.76;
      bend += bendVel;
      const W = window.innerWidth, H = window.innerHeight, x = pos / 100 * W;
      bendPath.setAttribute("d", "M " + x + " 0 Q " + (x + bend) + " " + (H / 2) + " " + x + " " + H + " L " + W + " " + H + " L " + W + " 0 Z");
      const strength = Math.min(1, Math.abs(vel) / 2.1);
      glitch.style.opacity = strength > 0.05 ? "0.85" : "0";
      const band = 3 * strength + 0.6;
      glitch.style.clipPath = "inset(0 " + Math.max(0, 100 - pos - band) + "% 0 " + Math.max(0, pos - band) + "%)";
      const gx = (2 + Math.random() * 5 * strength) * (Math.random() < 0.5 ? -1 : 1);
      glitch.style.filter = "drop-shadow(" + gx + "px 0 rgba(255,0,60,.8)) drop-shadow(" + (-gx) + "px 0 rgba(0,229,255,.8)) blur(.35px)";
      glitch.style.transform = "translateX(" + ((Math.random() - 0.5) * 7 * strength) + "px)";
      if (strength > 0.35 && performance.now() - lastDot > 70) { spawnDots(x + bend * 0.4, 3); lastDot = performance.now(); }
      const stretch = 1 + Math.min(0.1, Math.abs(vel) * 0.016);
      handle.style.left = (x + bend * 0.5) + "px";
      handle.style.transform = "translate(-50%,-50%) scaleX(" + stretch + ") scaleY(" + (1 / Math.sqrt(stretch)) + ")";
      raf = requestAnimationFrame(loop);
    }
    function pct(e) { return Math.max(0, Math.min(100, e.clientX / window.innerWidth * 100)); }
    overlay.addEventListener("pointerdown", function (e) {
      dragging = true; moved = 0; startX = e.clientX;
      overlay.setPointerCapture(e.pointerId);
      target = pct(e);
    });
    overlay.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      moved = Math.max(moved, Math.abs(e.clientX - startX));
      target = pct(e);
    });
    overlay.addEventListener("pointerup", function (e) {
      dragging = false;
      if (moved < 8) { target = pct(e); return; }
      close(target < 50);
    });
    document.addEventListener("keydown", function esc(e) {
      if (e.key === "Escape" && themeSliderOpen) { document.removeEventListener("keydown", esc); close(false); }
    });
    raf = requestAnimationFrame(loop);
  }
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark", true);
        return;
      }
      openThemeSlider();
    });
  }
  window.addEventListener("storage", function (e) {
    if (e.key === "ibaad-theme") applyTheme(e.newValue === "dark" ? "dark" : "light", false);
  });

  /* ---------- Handwritten heading note (tap support) ---------- */
  const noteWords = document.querySelectorAll(".note-word");
  const mobileNotes = [];
  noteWords.forEach(function (word) {
    const heading = word.closest("h1, h2");
    if (heading) {
      const mobileNote = document.createElement("p");
      mobileNote.className = "mobile-heading-note";
      mobileNote.textContent = word.getAttribute("data-note") || "";
      mobileNote.setAttribute("aria-hidden", "true");
      heading.insertAdjacentElement("afterend", mobileNote);
      word._mobileNote = mobileNote;
      mobileNotes.push(mobileNote);
    }
  });
  const closeNotes = function () {
    noteWords.forEach(function (word) { word.classList.remove("is-note-open"); });
    mobileNotes.forEach(function (note) { note.classList.remove("is-open"); });
  };
  noteWords.forEach(function (word) {
    word.addEventListener("click", function (e) {
      e.stopPropagation();
      const wasOpen = word.classList.contains("is-note-open");
      closeNotes();
      if (!wasOpen) {
        word.classList.add("is-note-open");
        if (word._mobileNote) word._mobileNote.classList.add("is-open");
      }
    });
  });
  document.addEventListener("click", closeNotes);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeNotes();
  });

  /* ---------- Click burst: red dot confetti ---------- */
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  document.addEventListener("click", function (e) {
    if (reduceMotion.matches) return;
    if (e.target.closest("input, textarea, select, [contenteditable]")) return;
    for (let i = 0; i < 18; i++) {
      const dot = document.createElement("span");
      const angle = (Math.PI * 2 * i / 18) + (Math.random() * 0.45 - 0.22);
      const distance = 38 + Math.random() * 58;
      const size = 4 + Math.random() * 6;
      dot.className = "burst-dot" + (i % 4 === 0 ? " is-ink" : "");
      dot.setAttribute("aria-hidden", "true");
      dot.style.left = e.clientX + "px";
      dot.style.top = e.clientY + "px";
      dot.style.width = size + "px";
      dot.style.height = size + "px";
      dot.style.setProperty("--burst-x", Math.cos(angle) * distance + "px");
      dot.style.setProperty("--burst-y", Math.sin(angle) * distance + "px");
      document.body.appendChild(dot);
      window.setTimeout(function () { dot.remove(); }, 840);
    }
  });

  /* ---------- Magnetic buttons (subtle, desktop only) ---------- */
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reduceMotion.matches) {
    document.querySelectorAll(".btn:not(.btn-submit)").forEach(function (btn) {
      btn.addEventListener("mousemove", function (e) {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
        const cappedX = Math.max(-10, Math.min(10, x));
        const cappedY = Math.max(-7, Math.min(7, y));
        btn.style.transform = "translate(" + cappedX + "px," + cappedY + "px)";
      });
      btn.addEventListener("mouseleave", function () {
        btn.style.transform = "";
      });
    });

    /* ---------- Project card tilt (subtle, desktop only) ---------- */
    document.querySelectorAll(".project-media").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = "rotateY(" + (x * 6) + "deg) rotateX(" + (-y * 6) + "deg) scale(1.015)";
      });
      card.addEventListener("mouseleave", function () {
        card.style.transform = "";
      });
    });
  }

  /* ---------- Footer outline name drawing itself ---------- */
  const footerGiant = document.querySelector(".footer-giant");
  if (footerGiant) {
    const svgNS = "http://www.w3.org/2000/svg";
    const nameParts = footerGiant.textContent.trim().split(/\s+/);
    const makeOutline = function (className, viewBox, lines) {
      const svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("class", className);
      svg.setAttribute("viewBox", viewBox);
      svg.setAttribute("aria-hidden", "true");
      svg.setAttribute("focusable", "false");
      lines.forEach(function (line) {
        const text = document.createElementNS(svgNS, "text");
        text.setAttribute("x", "500");
        text.setAttribute("y", line.y);
        text.setAttribute("text-anchor", "middle");
        if (line.textLength) {
          text.setAttribute("textLength", line.textLength);
          text.setAttribute("lengthAdjust", "spacingAndGlyphs");
        }
        text.textContent = line.text;
        svg.appendChild(text);
      });
      return svg;
    };
    const desktopSvg = makeOutline("footer-giant-svg footer-giant-desktop", "0 0 1000 148", [
      { text: nameParts.join(" "), y: "118", textLength: "972" }
    ]);
    desktopSvg.setAttribute("preserveAspectRatio", "none");
    const mobileSvg = makeOutline("footer-giant-svg footer-giant-mobile", "0 0 1000 390", [
      { text: nameParts[0], y: "152" },
      { text: nameParts.slice(1).join(" "), y: "332" }
    ]);
    const outlineWrap = document.createElement("div");
    outlineWrap.className = "footer-giant-wrap";
    outlineWrap.appendChild(desktopSvg);
    outlineWrap.appendChild(mobileSvg);
    footerGiant.replaceWith(outlineWrap);
    const outlineSvgs = [desktopSvg, mobileSvg];
    if ("IntersectionObserver" in window && !reduceMotion.matches) {
      const outlineObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          outlineSvgs.forEach(function (svg) { svg.classList.remove("is-drawing"); });
          if (entry.isIntersecting) {
            void outlineWrap.getBoundingClientRect();
            outlineSvgs.forEach(function (svg) { svg.classList.add("is-drawing"); });
          }
        });
      }, { threshold: 0.35 });
      outlineObserver.observe(outlineWrap);
    } else {
      outlineSvgs.forEach(function (svg) { svg.classList.add("is-drawing"); });
    }
  }

  /* ---------- Contact placeholders ---------- */
  document.querySelectorAll("[data-placeholder]").forEach(function (link) {
    const key = link.getAttribute("data-placeholder");
    const value = SITE_CONFIG[key];
    if (!value) {
      link.addEventListener("click", function (e) { e.preventDefault(); });
      return;
    }
    link.removeAttribute("data-placeholder");
    if (key === "email") {
      link.href = "mailto:" + value;
      link.textContent = value;
    } else if (key === "whatsapp") {
      link.href = "https://wa.me/" + value.replace(/\D/g, "");
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "+" + value.replace(/\D/g, "");
    }
  });

  /* ---------- Header + progress ---------- */
  const header = document.querySelector(".site-header");
  const progress = document.getElementById("progressBar");
  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 10);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  toggle.addEventListener("click", function () {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  nav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- Active nav link (per page) ---------- */
  let currentPage = window.location.pathname.split("/").pop() || "";
  currentPage = currentPage.replace(/\.html$/, "");
  if (currentPage === "index") currentPage = "";
  if (window.location.pathname.indexOf("/projects/") !== -1) currentPage = "work";
  nav.querySelectorAll(".nav-link").forEach(function (link) {
    let href = (link.getAttribute("href") || "").replace(/^\.\//, "").replace(/^\.\.\//, "").replace(/\.html$/, "");
    if (href === "./" || href === "index") href = "";
    link.classList.toggle("is-active", href === currentPage);
  });

  /* ---------- Scroll reveal ---------- */
  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(function (el) { revealObserver.observe(el); });

  /* ---------- Work filters ---------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projects = document.querySelectorAll(".project");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      const filter = btn.getAttribute("data-filter");
      projects.forEach(function (project) {
        const show = filter === "all" || project.getAttribute("data-category") === filter;
        project.classList.toggle("is-hidden", !show);
        if (show) project.classList.add("is-visible");
      });
    });
  });

  /* ---------- Lightbox ---------- */
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbTitle = document.getElementById("lightboxTitle");
  const lbDesc = document.getElementById("lightboxDesc");
  const lbCategory = document.getElementById("lightboxCategory");
  const lbYear = document.getElementById("lightboxYear");
  const lbClose = document.getElementById("lightboxClose");
  let lastFocused = null;
  let lbItems = [];
  let lbIndex = 0;

  /* Prev / next controls, added here so every page gets them */
  const lbPrev = document.createElement("button");
  lbPrev.className = "lightbox-nav lightbox-prev";
  lbPrev.setAttribute("aria-label", "Previous image");
  lbPrev.innerHTML = "&#8592;";
  const lbNext = document.createElement("button");
  lbNext.className = "lightbox-nav lightbox-next";
  lbNext.setAttribute("aria-label", "Next image");
  lbNext.innerHTML = "&#8594;";
  const lbCount = document.createElement("p");
  lbCount.className = "lightbox-count";
  lbCount.setAttribute("aria-live", "polite");
  if (lightbox) {
    lightbox.appendChild(lbPrev);
    lightbox.appendChild(lbNext);
    lightbox.appendChild(lbCount);
  }

  function showLightboxItem() {
    const button = lbItems[lbIndex];
    if (!button) return;
    const img = button.querySelector("img");
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbTitle.textContent = button.getAttribute("data-title");
    lbDesc.textContent = button.getAttribute("data-desc");
    lbCategory.textContent = button.getAttribute("data-category-label");
    lbYear.textContent = button.getAttribute("data-year");
    lbCount.textContent = (lbIndex + 1) + " / " + lbItems.length;
    const single = lbItems.length < 2;
    lbPrev.hidden = single;
    lbNext.hidden = single;
    lbCount.hidden = single;
    /* Preload neighbours so arrows feel instant */
    [lbIndex - 1, lbIndex + 1].forEach(function (i) {
      const near = lbItems[(i + lbItems.length) % lbItems.length];
      if (near) { const pre = new Image(); pre.src = near.querySelector("img").src; }
    });
  }
  function stepLightbox(dir) {
    if (lbItems.length < 2) return;
    lbIndex = (lbIndex + dir + lbItems.length) % lbItems.length;
    showLightboxItem();
  }
  function openLightbox(button) {
    /* Only the images visible on this page right now (respects filters) */
    lbItems = Array.prototype.filter.call(
      document.querySelectorAll("[data-lightbox]"),
      function (b) { return b.getClientRects().length > 0; }
    );
    lbIndex = Math.max(0, lbItems.indexOf(button));
    lastFocused = button;
    showLightboxItem();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lbClose.focus();
  }
  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  }
  document.querySelectorAll("[data-lightbox]").forEach(function (button) {
    button.addEventListener("click", function () { openLightbox(button); });
  });
  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  lbPrev.addEventListener("click", function () { stepLightbox(-1); });
  lbNext.addEventListener("click", function () { stepLightbox(1); });
  if (lightbox) lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", function (e) {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });
  let touchX = null;
  if (lightbox) lightbox.addEventListener("touchstart", function (e) { touchX = e.changedTouches[0].clientX; }, { passive: true });
  if (lightbox) lightbox.addEventListener("touchend", function (e) {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 48) stepLightbox(dx < 0 ? 1 : -1);
    touchX = null;
  }, { passive: true });

  /* ---------- Services accordion ---------- */
  document.querySelectorAll(".service").forEach(function (service) {
    const head = service.querySelector(".service-head");
    head.addEventListener("click", function () {
      const wasOpen = service.classList.contains("is-open");
      document.querySelectorAll(".service.is-open").forEach(function (s) {
        s.classList.remove("is-open");
        s.querySelector(".service-head").setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) {
        service.classList.add("is-open");
        head.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ---------- Contact form: sends straight to Ibaad's email ---------- */

  function showFormPopup(ok, title, text) {
    const popup = document.getElementById("formPopup");
    if (!popup) return;
    popup.classList.toggle("is-error", !ok);
    document.getElementById("popupTitle").textContent = title;
    document.getElementById("popupText").textContent = text;
    document.getElementById("popupIcon").innerHTML = ok
      ? '<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>'
      : '<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M12 5v9"/><circle cx="12" cy="18.5" r="1" fill="currentColor"/></svg>';
    popup.hidden = false;
    document.body.style.overflow = "hidden";
    popup.querySelector("[data-popup-close].btn, button[data-popup-close]").focus();
  }
  document.querySelectorAll("[data-popup-close]").forEach(function (el) {
    el.addEventListener("click", function () {
      document.getElementById("formPopup").hidden = true;
      document.body.style.overflow = "";
    });
  });
  document.addEventListener("keydown", function (e) {
    const popup = document.getElementById("formPopup");
    if (e.key === "Escape" && popup && !popup.hidden) {
      popup.hidden = true;
      document.body.style.overflow = "";
    }
  });
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("fieldName").value.trim();
    const email = document.getElementById("fieldEmail").value.trim();
    const subject = document.getElementById("fieldSubject").value;
    const message = document.getElementById("fieldMessage").value.trim();
    const btn = document.getElementById("submitBtn");

    if (!name || !email || !message || email.indexOf("@") === -1) {
      note.textContent = "Please add your name, a valid email and a few words about the project.";
      note.classList.add("is-error");
      return;
    }
    note.classList.remove("is-error");
    btn.disabled = true;
    btn.textContent = "Sending...";
    note.textContent = "";

    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        access_key: "61c01003-b74b-4b0a-be86-85fc4888c72a",
        name: name,
        email: email,
        project_type: subject,
        message: message,
        replyto: email,
        subject: "New project enquiry: " + subject,
        from_name: "Ibaad Baig Portfolio"
      })
    })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (data.success === true) {
          note.textContent = "";
          form.reset();
          showFormPopup(true, "Message sent successfully",
            "Thank you, " + name.split(" ")[0] + ". Your message has been sent to Ibaad Baig. He will reply to your email soon.");
        } else {
          note.textContent = "";
          showFormPopup(false, "Message could not be sent",
            "Sorry, something went wrong. Please email me directly at " + SITE_CONFIG.email + " or message me on WhatsApp.");
        }
      })
      .catch(function () {
        note.textContent = "";
        showFormPopup(false, "Message could not be sent",
          "Sorry, something went wrong. Please email me directly at " + SITE_CONFIG.email + " or message me on WhatsApp.");
      })
      .then(function () {
        btn.disabled = false;
        btn.textContent = "Send Message";
      });
  });
  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();

/* Back to top: always scroll to the very top */
document.querySelectorAll(".back-top").forEach(function (link) {
  link.addEventListener("click", function (event) {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
