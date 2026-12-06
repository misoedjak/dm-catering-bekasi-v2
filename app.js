// DM Catering Bekasi — Opsi 2 Interactive Controller (Google Sites Content + Flagship UX)

(function () {
  "use strict";

  const data = window.DM_V2;
  if (!data) return;

  const formatIDR = (amount) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(amount);

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  // 1. Tentang Kami, Visi, Misi & Rekanan Vendor
  function renderAbout() {
    const whyEl = document.getElementById("why-us-grid");
    const visEl = document.getElementById("vision-text");
    const misEl = document.getElementById("mission-list");
    const muaEl = document.getElementById("mua-partners");
    const phoEl = document.getElementById("photo-partners");

    if (whyEl) {
      whyEl.innerHTML = data.whyUs
        .map(
          (w) => `
          <div class="why-item">
            <strong>${escapeHtml(w.title)}</strong>
            <p>${escapeHtml(w.desc)}</p>
          </div>
        `
        )
        .join("");
    }
    if (visEl) visEl.textContent = data.vision;
    if (misEl) {
      misEl.innerHTML = data.missions.map((m) => `<li>${escapeHtml(m)}</li>`).join("");
    }
    if (muaEl) {
      muaEl.innerHTML = data.partnerVendors.mua
        .map((v) => `<a class="vendor-chip" href="${escapeHtml(v.url)}" target="_blank" rel="noopener">${escapeHtml(v.handle)}</a>`)
        .join("");
    }
    if (phoEl) {
      phoEl.innerHTML = data.partnerVendors.photo
        .map((v) => `<a class="vendor-chip" href="${escapeHtml(v.url)}" target="_blank" rel="noopener">${escapeHtml(v.handle)}</a>`)
        .join("");
    }
  }

  // 2. Wedding Organizer Panels
  function renderWeddingOrganizer() {
    const bonusEl = document.getElementById("wo-bekasi-bonus");
    const bekasiGrid = document.getElementById("wo-bekasi-grid");
    const nonVenueEl = document.getElementById("wo-nonvenue-list");
    const extraGrid = document.getElementById("wo-extra-grid");

    if (bonusEl) {
      const isDesktop = window.innerWidth > 680;
      bonusEl.innerHTML = `
        <details class="bonus-stalls-details" ${isDesktop ? "open" : ""}>
          <summary class="bonus-stalls-summary">
            <div>
              <strong>Bonus Stall All-In Bekasi 500 Pax (Semua Charge Gedung Ditanggung DM Catering)</strong>
              <span>8 bonus stall + dekorasi + catering 500 pax + rias busana + dokumentasi + entertainment</span>
            </div>
            <span class="bonus-toggle-pill">Rincian</span>
          </summary>
          <div class="bonus-stalls-list">
            ${data.woBekasiBonusStalls.map((s) => `<span class="stall-chip">${escapeHtml(s)}</span>`).join("")}
          </div>
        </details>
      `;
    }

    if (bekasiGrid) {
      bekasiGrid.innerHTML = data.woVenuesBekasi500
        .map((v) => {
          const label = `All-In Bekasi 500 Pax: ${v.name} (${formatIDR(v.price)})`;
          return `
            <article class="venue-card">
              <div class="venue-card-top">
                <div>
                  <div class="venue-card-name">${escapeHtml(v.name)}</div>
                  <div class="venue-card-region">${escapeHtml(v.note)}</div>
                </div>
                <a class="venue-map-mini" href="${escapeHtml(v.map)}" target="_blank" rel="noopener">Maps &rarr;</a>
              </div>
              <div class="venue-card-bottom">
                <span class="venue-price-cell">${formatIDR(v.price)}</span>
                <button type="button" class="btn-table-action" data-open-booking="${escapeHtml(label)}">Reservasi</button>
              </div>
            </article>
          `;
        })
        .join("");
    }

    if (nonVenueEl) {
      nonVenueEl.innerHTML = data.woNonVenue
        .map((pkg) => {
          const label = `${pkg.name} (${pkg.pax}, ${formatIDR(pkg.price)})`;
          return `
            <article class="nonvenue-row ${pkg.featured ? "is-featured" : ""}">
              <div class="nonvenue-identity">
                <span class="nonvenue-tier">${escapeHtml(pkg.badge)} · ${escapeHtml(pkg.pax)}</span>
                <h3>${escapeHtml(pkg.name)}</h3>
                <p class="nonvenue-summary">${escapeHtml(pkg.extra)}</p>
              </div>
              <div class="nonvenue-stalls">
                ${pkg.bonus.map((b) => `<span class="nonvenue-stall-tag">${escapeHtml(b)}</span>`).join("")}
              </div>
              <div class="nonvenue-price-col">
                <span class="nonvenue-price">${formatIDR(pkg.price)}</span>
                <span class="nonvenue-pax-label">Tanpa Venue</span>
                <button type="button" class="btn ${pkg.featured ? "btn-gold" : "btn-burgundy"}" data-open-booking="${escapeHtml(label)}">
                  Reservasi Paket
                </button>
              </div>
            </article>
          `;
        })
        .join("");
    }

    if (extraGrid) {
      extraGrid.innerHTML = data.woExtraPackages
        .map((ex) => {
          const label = `${ex.category}: ${ex.name} (${formatIDR(ex.price)})`;
          return `
            <article class="vanda-card">
              <div>
                <span class="nonvenue-tier">${escapeHtml(ex.category)}</span>
                <h3>${escapeHtml(ex.name)}</h3>
                <div class="vanda-rate" style="margin-top:12px">
                  <strong>${formatIDR(ex.price)}</strong>
                </div>
                <ul class="terms-list" style="margin-top:0">
                  ${ex.details.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}
                </ul>
              </div>
              <button type="button" class="btn btn-burgundy btn-full" data-open-booking="${escapeHtml(label)}">
                Konsultasi Paket Ini
              </button>
            </article>
          `;
        })
        .join("");
    }
  }

  // 3. Catering Prasmanan, Nasi Box & Food Stall
  function renderCatering() {
    const bestEl = document.getElementById("cat-bestseller-grid");
    const bufEl = document.getElementById("cat-buffet-grid");
    const boxEl = document.getElementById("cat-nasibox-grid");
    const stallEl = document.getElementById("cat-stalls-grid");
    const transEl = document.getElementById("transport-addon-band");

    if (bestEl) {
      bestEl.innerHTML = data.cateringBestSeller
        .map(
          (p) => `
          <article class="vanda-card ${p.featured ? "is-featured" : ""}">
            <div>
              <h3>${escapeHtml(p.name)}</h3>
              <p class="vanda-sub">${escapeHtml(p.subtitle)}</p>
              <div class="tier-list">
                ${p.tiers.map((t) => `<div class="tier-row"><span>${escapeHtml(t.label)}</span><strong>${escapeHtml(t.price)}</strong></div>`).join("")}
              </div>
              <p class="card-bonus-note">${escapeHtml(p.notes)}</p>
              <p class="card-bonus-note"><strong>Bonus:</strong> ${escapeHtml(p.bonus)}</p>
            </div>
            <button type="button" class="btn ${p.featured ? "btn-gold" : "btn-burgundy"} btn-full" data-open-booking="Catering Best Seller: ${escapeHtml(p.name)}">
              Reservasi ${escapeHtml(p.name)}
            </button>
          </article>
        `
        )
        .join("");
    }

    if (bufEl) {
      bufEl.innerHTML = data.cateringBuffet
        .map(
          (b, i) => `
          <article class="vanda-card ${i === 2 ? "is-featured" : ""}">
            <div>
              <h3>${escapeHtml(b.name)}</h3>
              <p class="vanda-sub">Durasi pelayanan 5 jam · Termasuk pramusaji &amp; alat makan</p>
              <div class="tier-list">
                ${b.tiers.map((t) => `<div class="tier-row"><span>${escapeHtml(t.label)}</span><strong>${escapeHtml(t.price)}</strong></div>`).join("")}
              </div>
              <p class="card-bonus-note">${escapeHtml(b.bonus)}</p>
            </div>
            <button type="button" class="btn ${i === 2 ? "btn-gold" : "btn-burgundy"} btn-full" data-open-booking="Catering Buffet: ${escapeHtml(b.name)}">
              Reservasi ${escapeHtml(b.name)}
            </button>
          </article>
        `
        )
        .join("");
    }

    if (boxEl) {
      boxEl.innerHTML = data.nasiBox
        .map(
          (nb) => `
          <article class="vanda-card ${nb.featured ? "is-featured" : ""}">
            <div>
              <span class="nonvenue-tier">${escapeHtml(nb.minOrder)}</span>
              <h3>${escapeHtml(nb.name)}</h3>
              <div class="vanda-rate" style="margin-top:10px">
                <strong>${formatIDR(nb.price)}</strong><span>/ box</span>
              </div>
              <ul class="vanda-dishes">
                ${nb.items.map((it) => `<li>${escapeHtml(it)}</li>`).join("")}
              </ul>
            </div>
            <button type="button" class="btn ${nb.featured ? "btn-gold" : "btn-burgundy"} btn-full" data-open-booking="${escapeHtml(nb.name)} (${formatIDR(nb.price)}/box, ${nb.minOrder})">
              Reservasi ${escapeHtml(nb.name)}
            </button>
          </article>
        `
        )
        .join("");
    }

    if (stallEl) {
      const cols = [
        { title: "Indonesian Stall (Min. 50 Pax)", items: data.foodStalls.indonesian },
        { title: "Asian & Western Stall", items: data.foodStalls.asianWestern },
        { title: "Dessert & Drink Stall", items: data.foodStalls.dessertDrink }
      ];
      stallEl.innerHTML = cols
        .map(
          (col) => `
          <div class="stall-cat-card">
            <h3>${escapeHtml(col.title)}</h3>
            <ul class="stall-price-list">
              ${col.items.map((i) => `<li><span>${escapeHtml(i.name)}</span><strong>${escapeHtml(i.price)}</strong></li>`).join("")}
            </ul>
          </div>
        `
        )
        .join("");
    }

    if (transEl) {
      transEl.innerHTML = `
        <div>
          <h4>Tarif Transportasi (dari Dapur Jatibening)</h4>
          <div class="bonus-stalls-list" style="border:none;padding:0;margin:0">
            ${data.transportRates.map((r) => `<span class="stall-chip">${escapeHtml(r.range)} <em>${escapeHtml(r.cost)}</em></span>`).join("")}
          </div>
        </div>
        <div>
          <h4>Add-On Tambahan Lauk per Pax</h4>
          <div class="bonus-stalls-list" style="border:none;padding:0;margin:0">
            ${data.addOnLauk.map((a) => `<span class="stall-chip">${escapeHtml(a)}</span>`).join("")}
          </div>
        </div>
      `;
    }
  }

  // 4. Menu Catering (Prasmanan ★ & Nasi Box)
  function renderMenus() {
    const pEl = document.getElementById("menu-prasmanan-grid");
    const nEl = document.getElementById("menu-nasibox-grid");

    const buildGrid = (list) =>
      list
        .map(
          (g) => `
          <div class="menu-cat-card">
            <h3>${escapeHtml(g.cat)}</h3>
            <ul>
              ${g.items
                .map((item) => `<li class="${item.includes("★") ? "is-star" : ""}">${escapeHtml(item)}</li>`)
                .join("")}
            </ul>
          </div>
        `
        )
        .join("");

    if (pEl) pEl.innerHTML = buildGrid(data.menuPrasmanan);
    if (nEl) nEl.innerHTML = buildGrid(data.menuNasiBox);
  }

  // 5. Reels & Gallery
  function renderMedia() {
    const rGrid = document.getElementById("reels-grid");
    const gGrid = document.getElementById("real-gallery-grid");

    if (rGrid) {
      rGrid.innerHTML = data.reels
        .map(
          (reel) => `
          <article class="reel-card">
            <div class="reel-stage">
              <img src="${escapeHtml(reel.poster)}" alt="${escapeHtml(reel.title)}" loading="lazy" />
              <button type="button" class="reel-play-btn" data-play-reel="${escapeHtml(reel.code)}" aria-label="Tonton Reel: ${escapeHtml(reel.title)}">
                <span class="reel-play-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="8,5 20,12 8,19" /></svg>
                </span>
                <span class="reel-play-label">Tonton Reel</span>
              </button>
            </div>
            <div class="reel-meta">
              <h3>${escapeHtml(reel.title)}</h3>
              <div class="reel-foot">
                <span>${escapeHtml(reel.date)}</span>
                <a href="${escapeHtml(reel.url)}" target="_blank" rel="noopener">Instagram</a>
              </div>
            </div>
          </article>
        `
        )
        .join("");
    }

    if (gGrid) {
      gGrid.innerHTML = data.gallery
        .map(
          (item, idx) => `
          <figure class="doc-photo-card">
            <button type="button" class="doc-photo-trigger" data-open-lightbox="${idx}" aria-label="Perbesar foto: ${escapeHtml(item.title)}">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" />
            </button>
            <figcaption>
              <strong>${escapeHtml(item.title)}</strong>
              <span>${escapeHtml(item.meta)}</span>
            </figcaption>
          </figure>
        `
        )
        .join("");
    }
  }

  // 6. Testimoni & Syarat Ketentuan
  function renderReviewsAndTerms() {
    const revEl = document.getElementById("review-showcase");
    const termsEl = document.getElementById("terms-list");
    const infoEl = document.getElementById("important-info-list");

    if (revEl) {
      const r = data.featuredReview;
      revEl.innerHTML = `
        <article class="review-feature-card">
          <div class="review-stars" aria-label="Rating 5 dari 5 bintang">★★★★★</div>
          <blockquote>“${escapeHtml(r.quote)}”</blockquote>
          <div class="review-author">
            <strong>${escapeHtml(r.name)}</strong>
            <span>${escapeHtml(r.time)}</span>
          </div>
        </article>
        <div class="reviewers-box">
          <h3>Ulasan 5 Bintang Pelanggan Kami</h3>
          <p>Ratusan pasangan dan keluarga telah mempercayakan hari bahagianya kepada DM Catering Bekasi sejak 2017:</p>
          <div class="reviewer-pills">
            ${data.verifiedReviewers.map((name) => `<span class="reviewer-pill">★ ${escapeHtml(name)}</span>`).join("")}
          </div>
        </div>
      `;
    }

    if (termsEl) {
      termsEl.innerHTML = data.terms.map((t) => `<li>${escapeHtml(t)}</li>`).join("");
    }
    if (infoEl) {
      infoEl.innerHTML = data.importantInfo.map((t) => `<li>${escapeHtml(t)}</li>`).join("");
    }
  }

  // Modals, Drawer, Overlay Mobile Menu & Tab Switching
  function openWhatsApp(phone, lines) {
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(lines.filter(Boolean).join("\n"))}`, "_blank", "noopener");
  }

  const drawer = document.getElementById("booking-drawer");
  const drawerLabel = document.getElementById("drawer-selected-label");
  const drawerPkg = document.getElementById("d-package");
  const drawerName = document.getElementById("d-name");
  let lastFocused = null;

  function openDrawer(text) {
    lastFocused = document.activeElement;
    drawerLabel.textContent = text;
    drawerPkg.value = text;
    drawer.hidden = false;
    document.body.style.overflow = "hidden";
    if (drawerName) drawerName.focus();
  }
  function closeDrawer() {
    if (!drawer || drawer.hidden) return;
    drawer.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  const lightbox = document.getElementById("photo-lightbox");
  function openLightbox(idx) {
    const item = data.gallery[idx];
    if (!item || !lightbox) return;
    lastFocused = document.activeElement;
    document.getElementById("lightbox-img").src = item.image;
    document.getElementById("lightbox-img").alt = item.title;
    document.getElementById("lightbox-title").textContent = item.title;
    document.getElementById("lightbox-meta").textContent = item.meta;
    document.getElementById("lightbox-ig-link").href = item.link;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  const reelModal = document.getElementById("reel-modal");
  const reelStage = document.getElementById("reel-modal-stage");
  function openReelModal(code) {
    const reel = data.reels.find((r) => r.code === code);
    if (!reel || !reelModal) return;
    lastFocused = document.activeElement;
    document.getElementById("reel-modal-title").textContent = reel.title;
    document.getElementById("reel-modal-date").textContent = `${reel.date} · @dmcatering.bks`;
    document.getElementById("reel-modal-link").href = reel.url;
    reelStage.innerHTML = `
      <video id="active-reel-video" src="${escapeHtml(reel.video)}" poster="${escapeHtml(reel.poster)}" controls autoplay playsinline preload="auto"></video>
      <audio id="active-reel-audio" src="${escapeHtml(reel.audio)}" preload="auto"></audio>
    `;
    const v = document.getElementById("active-reel-video");
    const a = document.getElementById("active-reel-audio");
    if (v && a) {
      const sync = () => { if (Math.abs(a.currentTime - v.currentTime) > 0.25) a.currentTime = v.currentTime; };
      v.addEventListener("play", () => { sync(); a.muted = v.muted; a.volume = v.volume; a.play().catch(() => {}); });
      v.addEventListener("pause", () => a.pause());
      v.addEventListener("seeking", sync);
      v.addEventListener("seeked", sync);
      v.addEventListener("volumechange", () => { a.muted = v.muted; a.volume = v.volume; });
      v.addEventListener("ended", () => { a.pause(); a.currentTime = 0; });
      v.play().catch(() => {});
    }
    reelModal.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeReelModal() {
    if (!reelModal || reelModal.hidden) return;
    const v = document.getElementById("active-reel-video");
    const a = document.getElementById("active-reel-audio");
    if (v) v.pause();
    if (a) a.pause();
    reelModal.hidden = true;
    reelStage.innerHTML = "";
    document.body.style.overflow = "";
  }

  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  function setMobileMenu(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    mobileDrawer.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  }
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => setMobileMenu(menuToggle.getAttribute("aria-expanded") !== "true"));
    mobileDrawer.addEventListener("click", (e) => {
      if (e.target === mobileDrawer || e.target.closest("a, button")) setMobileMenu(false);
    });
  }

  function switchCatTab(tabName) {
    document.querySelectorAll("[data-cat-tab]").forEach((btn) => {
      const active = btn.getAttribute("data-cat-tab") === tabName;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    ["bestseller", "buffet", "nasibox", "stalls"].forEach((id) => {
      const panel = document.getElementById(`cat-panel-${id}`);
      if (panel) panel.hidden = id !== tabName;
    });
  }

  document.addEventListener("click", (e) => {
    const jumpCat = e.target.closest("[data-jump-catering]");
    if (jumpCat) switchCatTab(jumpCat.getAttribute("data-jump-catering"));

    const woTab = e.target.closest("[data-wo-tab]");
    if (woTab) {
      const val = woTab.getAttribute("data-wo-tab");
      document.querySelectorAll("[data-wo-tab]").forEach((b) => {
        const a = b === woTab;
        b.classList.toggle("is-active", a);
        b.setAttribute("aria-selected", String(a));
      });
      ["bekasi", "nonvenue", "extra"].forEach((id) => {
        const p = document.getElementById(`wo-panel-${id}`);
        if (p) p.hidden = id !== val;
      });
      return;
    }

    const catTab = e.target.closest("[data-cat-tab]");
    if (catTab) { switchCatTab(catTab.getAttribute("data-cat-tab")); return; }

    const menuTab = e.target.closest("[data-menu-tab]");
    if (menuTab) {
      const val = menuTab.getAttribute("data-menu-tab");
      document.querySelectorAll("[data-menu-tab]").forEach((b) => {
        const a = b === menuTab;
        b.classList.toggle("is-active", a);
        b.setAttribute("aria-selected", String(a));
      });
      document.getElementById("menu-prasmanan-grid").hidden = val !== "prasmanan";
      document.getElementById("menu-nasibox-grid").hidden = val !== "nasibox";
      return;
    }

    const playBtn = e.target.closest("[data-play-reel]");
    if (playBtn) { openReelModal(playBtn.getAttribute("data-play-reel")); return; }

    const lbBtn = e.target.closest("[data-open-lightbox]");
    if (lbBtn) { openLightbox(Number(lbBtn.getAttribute("data-open-lightbox"))); return; }

    const bookBtn = e.target.closest("[data-open-booking]");
    if (bookBtn) { openDrawer(bookBtn.getAttribute("data-open-booking")); return; }
  });

  document.getElementById("drawer-close")?.addEventListener("click", closeDrawer);
  drawer?.addEventListener("click", (e) => { if (e.target === drawer) closeDrawer(); });
  document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
  document.getElementById("reel-modal-close")?.addEventListener("click", closeReelModal);
  reelModal?.addEventListener("click", (e) => { if (e.target === reelModal) closeReelModal(); });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { setMobileMenu(false); closeDrawer(); closeLightbox(); closeReelModal(); }
  });

  // Forms
  const inlineForm = document.getElementById("inline-quote-form");
  inlineForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const err = document.getElementById("inline-form-error");
    const name = inlineForm.name.value.trim();
    if (!name) { err.textContent = "Mohon isi nama calon pengantin atau PIC terlebih dahulu."; err.hidden = false; inlineForm.name.focus(); return; }
    err.hidden = true;
    openWhatsApp(inlineForm.admin.value, [
      "Halo Admin DM Catering Bekasi,",
      `Perkenalkan saya ${name}. Saya ingin konsultasi & meminta brosur terbaru untuk:`,
      `• Layanan: ${inlineForm.service.value}`,
      `• Estimasi Tamu/Box: ${inlineForm.pax.value || "-"}`,
      `• Rencana Tanggal: ${inlineForm.date.value || "Belum ditentukan"}`,
      inlineForm.note.value.trim() ? `• Catatan: ${inlineForm.note.value.trim()}` : "",
      "Terima kasih."
    ]);
  });

  const drawerForm = document.getElementById("drawer-quote-form");
  drawerForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const err = document.getElementById("drawer-form-error");
    const name = drawerForm.name.value.trim();
    if (!name) { err.textContent = "Mohon masukkan nama Anda terlebih dahulu."; err.hidden = false; drawerForm.name.focus(); return; }
    err.hidden = true;
    openWhatsApp(drawerForm.admin.value, [
      "Halo Admin DM Catering Bekasi,",
      `Saya ${name}, tertarik dengan paket berikut:`,
      `• Paket Pilihan: ${drawerForm.package.value}`,
      `• Rencana Tanggal: ${drawerForm.date.value || "Belum ditentukan"}`,
      drawerForm.note.value.trim() ? `• Pertanyaan: ${drawerForm.note.value.trim()}` : "",
      "Mohon info ketersediaan tanggal & detail brosur resminya. Terima kasih."
    ]);
    closeDrawer();
  });

  // Initial Render
  renderAbout();
  renderWeddingOrganizer();
  renderCatering();
  renderMenus();
  renderMedia();
  renderReviewsAndTerms();
})();
