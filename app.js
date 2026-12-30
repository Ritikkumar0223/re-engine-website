(() => {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  const esc = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const getPath = (obj, path) =>
    path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);

  const buildWhatsAppUrl = (text) => {
    const digits = String(cfg.contact.whatsappNumber || "").replace(/\D/g, "");
    return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
  };

  const buildGmailUrl = (subject, body) =>
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(cfg.contact.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  /* ------------------------------------------------------------------------
   * 1. Bind global text & contact links from config.js
   * --------------------------------------------------------------------- */
  document.title = `${cfg.brand.fullName}`;

  document.querySelectorAll("[data-bind]").forEach((el) => {
    const val = getPath(cfg, el.getAttribute("data-bind"));
    if (val !== undefined) el.textContent = val;
  });

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  document.querySelectorAll("[data-phone-link]").forEach((el) => {
    el.setAttribute("href", `tel:${cfg.contact.phoneHref}`);
  });

  document.querySelectorAll("[data-email-link]").forEach((el) => {
    el.setAttribute("href", `mailto:${cfg.contact.email}`);
  });

  document.querySelectorAll("[data-maps-link]").forEach((el) => {
    el.setAttribute("href", cfg.contact.mapsUrl);
  });

  document.querySelectorAll("[data-whatsapp-link]").forEach((el) => {
    const msg = `Hi ${cfg.brand.name}! I'd like to ask about laser/automation repair or a refurbished machine.`;
    el.setAttribute("href", buildWhatsAppUrl(msg));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  /* ------------------------------------------------------------------------
   * 2. Sticky Header & Mobile Drawer
   * --------------------------------------------------------------------- */
  const header = document.getElementById("site-header");
  const updateHeader = () => {
    if (header) header.classList.toggle("scrolled", window.scrollY > 12);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const menuToggle = document.getElementById("menu-toggle");
  const menuClose = document.getElementById("menu-close");
  const drawer = document.getElementById("mobile-drawer");

  const setDrawer = (open) => {
    if (!drawer || !menuToggle) return;
    drawer.hidden = !open;
    menuToggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  menuToggle?.addEventListener("click", () => setDrawer(true));
  menuClose?.addEventListener("click", () => setDrawer(false));
  drawer?.addEventListener("click", (e) => {
    if (e.target === drawer) setDrawer(false);
  });
  drawer?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => setDrawer(false));
  });

  /* ------------------------------------------------------------------------
   * 3. Hero KPI Stats & Marquee
   * --------------------------------------------------------------------- */
  const statsEl = document.getElementById("hero-stats");
  if (statsEl) {
    statsEl.innerHTML = cfg.stats
      .map(
        (s) => `
        <div class="stat-item" role="listitem">
          <div class="stat-value">${esc(s.value)}</div>
          <span class="stat-label">${esc(s.label)}</span>
        </div>`
      )
      .join("");
  }

  const marqueeEl = document.getElementById("marquee-track");
  if (marqueeEl) {
    const itemsHtml = cfg.marqueeItems
      .map(
        (item) => `
        <span class="marquee-item">
          <span>${esc(item)}</span>
          <span class="marquee-sep" aria-hidden="true"></span>
        </span>`
      )
      .join("");
    // Duplicate twice for seamless infinite CSS scroll
    marqueeEl.innerHTML = itemsHtml + itemsHtml;
  }

  /* ------------------------------------------------------------------------
   * 4. Products, Category Filters & Native <dialog> Specs Modal
   * --------------------------------------------------------------------- */
  const filtersEl = document.getElementById("product-filters");
  const gridEl = document.getElementById("product-grid");
  const searchInput = document.getElementById("product-search");
  const countEl = document.getElementById("product-count");
  const dialog = document.getElementById("product-dialog");
  const dialogSku = document.getElementById("dialog-sku");
  const dialogBody = document.getElementById("dialog-body");
  const dialogClose = document.getElementById("dialog-close");

  let activeCategory = "all";
  let searchQuery = "";

  const categoryCount = (id) =>
    id === "all"
      ? cfg.products.length
      : cfg.products.filter((p) => p.category === id).length;

  const renderFilters = () => {
    if (!filtersEl) return;
    filtersEl.innerHTML = cfg.productCategories
      .map(
        (cat) => `
        <button
          type="button"
          class="filter-btn ${cat.id === activeCategory ? "is-active" : ""}"
          role="tab"
          aria-selected="${cat.id === activeCategory}"
          data-cat="${esc(cat.id)}"
        >${esc(cat.label)} (${categoryCount(cat.id)})</button>`
      )
      .join("");

    filtersEl.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-cat") || "all";
        renderFilters();
        renderProducts();
      });
    });
  };

  const openProductDialog = (product) => {
    if (!dialog || !dialogBody || !dialogSku) return;
    dialogSku.textContent = `SKU // ${product.id}  ·  ${product.grade}`;
    const waText = `Hi ${cfg.brand.fullName}! I'm interested in ${product.title} (${product.id}, listed at ${product.price}). Is it available?`;

    const emailSubject = `Product Enquiry: ${product.title} (${product.id})`;
    const emailBody = `Hi ${cfg.brand.fullName},\n\nI'm interested in:\nProduct: ${product.title}\nSKU: ${product.id}\nListed Price: ${product.price}\n\nPlease share stock availability, best price, and delivery details.\n\nThanks,`;

    dialogBody.innerHTML = `
      <div class="dialog-grid">
        <div>
          <div class="dialog-img-wrap">
            <img src="${esc(product.image)}" alt="${esc(product.title)}" decoding="async">
          </div>
          <div class="product-price-row" style="border-top:0;padding-top:16px;">
            <span class="product-price">${esc(product.price)}</span>
            ${product.originalPrice ? `<span class="product-orig">${esc(product.originalPrice)}</span>` : ""}
          </div>
          <span class="warranty-pill">${esc(product.warranty)}</span>
        </div>
        <div>
          <h3 class="dialog-title" id="dialog-title">${esc(product.title)}</h3>
          <p class="mono" style="margin:0;font-size:0.74rem;color:var(--accent);">${esc(product.shortSpec)}</p>
          <p class="dialog-desc">${esc(product.description)}</p>
          <table class="spec-table">
            <tbody>
              ${product.specs
                .map(
                  (row) => `
                  <tr>
                    <th scope="row">${esc(row.k)}</th>
                    <td>${esc(row.v)}</td>
                  </tr>`
                )
                .join("")}
            </tbody>
          </table>
          <div class="dialog-actions">
            <a class="btn btn-primary" href="${esc(buildGmailUrl(emailSubject, emailBody))}" target="_blank" rel="noopener">SEND VIA GMAIL</a>
            <a class="btn btn-whatsapp" href="${esc(buildWhatsAppUrl(waText))}" target="_blank" rel="noopener">ASK ON WHATSAPP</a>
          </div>
          <button type="button" class="btn btn-outline btn-block btn-sm" id="dialog-quote-btn" style="margin-top:10px;">FILL QUOTE FORM</button>
        </div>
      </div>`;

    dialogBody.querySelector("#dialog-quote-btn")?.addEventListener("click", () => {
      dialog.close();
      const typeSelect = document.getElementById("q-type");
      const deviceInput = document.getElementById("q-device");
      const msgInput = document.getElementById("q-message");
      if (typeSelect) typeSelect.value = "Laser Cutting Solutions";
      if (deviceInput) deviceInput.value = `${product.title} (${product.id})`;
      if (msgInput && !msgInput.value.trim()) {
        msgInput.value = `Interested in ${product.title} (${product.price}). Please confirm stock and best price.`;
      }
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      msgInput?.focus({ preventScroll: true });
    });

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  };

  dialogClose?.addEventListener("click", () => dialog?.close());
  dialog?.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });

  const renderProducts = () => {
    if (!gridEl) return;
    const q = searchQuery.trim().toLowerCase();
    const list = cfg.products.filter((p) => {
      const catOk = activeCategory === "all" || p.category === activeCategory;
      if (!catOk) return false;
      if (!q) return true;
      const hay = `${p.id} ${p.title} ${p.grade} ${p.shortSpec} ${p.description}`.toLowerCase();
      return hay.includes(q);
    });

    if (countEl) {
      countEl.textContent = `${list.length} ITEM${list.length === 1 ? "" : "S"}`;
    }

    if (!list.length) {
      gridEl.innerHTML = `
        <div class="empty-state">
          <p class="mono" style="margin:0 0 12px;">No matching items for "${esc(searchQuery)}".</p>
          <button type="button" class="btn btn-outline btn-sm" id="reset-catalog-btn">RESET FILTERS</button>
        </div>`;
      gridEl.querySelector("#reset-catalog-btn")?.addEventListener("click", () => {
        activeCategory = "all";
        searchQuery = "";
        if (searchInput) searchInput.value = "";
        renderFilters();
        renderProducts();
      });
      return;
    }

    gridEl.innerHTML = list
      .map(
        (p) => `
        <article class="product-card reveal is-visible">
          <div class="product-media">
            <img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy" decoding="async">
            <span class="grade-tag">${esc(p.grade)}</span>
            <span class="sku-tag">${esc(p.id)}</span>
          </div>
          <div class="product-body">
            <h3 class="product-title">${esc(p.title)}</h3>
            <p class="product-spec">${esc(p.shortSpec)}</p>
            <div class="product-price-row">
              <span class="product-price">${esc(p.price)}</span>
              ${p.originalPrice ? `<span class="product-orig">${esc(p.originalPrice)}</span>` : ""}
            </div>
            <div class="product-foot">
              <span class="warranty-pill">${esc(p.warranty)}</span>
              <button type="button" class="btn btn-outline btn-sm" data-open-sku="${esc(p.id)}">SPECS &amp; BUY</button>
            </div>
          </div>
        </article>`
      )
      .join("");

    gridEl.querySelectorAll("[data-open-sku]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const prod = cfg.products.find((item) => item.id === btn.getAttribute("data-open-sku"));
        if (prod) openProductDialog(prod);
      });
    });
  };

  searchInput?.addEventListener("input", () => {
    searchQuery = searchInput.value;
    renderProducts();
  });

  // Footer filter jump links
  document.querySelectorAll("[data-filter-jump]").forEach((link) => {
    link.addEventListener("click", () => {
      activeCategory = link.getAttribute("data-filter-jump") || "all";
      searchQuery = "";
      if (searchInput) searchInput.value = "";
      renderFilters();
      renderProducts();
    });
  });

  renderFilters();
  renderProducts();

  /* ------------------------------------------------------------------------
   * 5. Services, Process, QA Checklist, Gallery & FAQ
   * --------------------------------------------------------------------- */
  const serviceIcons = {
    retrofit: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>`,
    plc: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="14" rx="2"/><rect x="5" y="7" width="8" height="6" rx="1"/><circle cx="17" cy="9" r="1"/><circle cx="17" cy="12" r="1"/><path d="M8 21h8M12 18v3"/></svg>`,
    laser: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2h8v5l-2 4h-4L8 7V2Z"/><path d="M12 11v6"/><path d="M6 21h12"/><path d="M9 17l3 4 3-4"/></svg>`,
    cnc: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="14" height="16" rx="1.5"/><path d="M6 15h6M9 8v4"/><rect x="18" y="6" width="4" height="12" rx="1"/><path d="M19.5 10h1M19.5 13h1"/></svg>`,
    industrial: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 20V9l6 4V9l6 4V4h4v16H2Z"/><path d="M18 10h4v10h-4"/><path d="M6 17h2M11 17h2"/></svg>`,
    support: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 14v-3a9 9 0 0 1 18 0v3"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3v5Z"/><path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3v5Z"/></svg>`
  };

  const servicesEl = document.getElementById("services-grid");
  if (servicesEl) {
    servicesEl.innerHTML = cfg.services
      .map(
        (s) => `
        <article class="service-card reveal">
          <div class="service-top">
            <span class="service-icon">${serviceIcons[s.icon] || serviceIcons.retrofit}</span>
            <span class="service-index">// ${esc(s.index)}</span>
          </div>
          <h3 class="service-title">${esc(s.title)}</h3>
          <p class="service-desc">${esc(s.description)}</p>
        </article>`
      )
      .join("");
  }

  const processEl = document.getElementById("process-grid");
  if (processEl) {
    processEl.innerHTML = cfg.process
      .map(
        (p) => `
        <article class="process-card reveal">
          <span class="process-step">${esc(p.step)}</span>
          <h3 class="process-title">${esc(p.title)}</h3>
          <p class="process-text">${esc(p.text)}</p>
        </article>`
      )
      .join("");
  }

  const checklistEl = document.getElementById("qa-checklist");
  if (checklistEl) {
    checklistEl.innerHTML = cfg.checklist
      .map(
        (item) => `
        <li>
          <span class="check-icon" aria-hidden="true">&#10003;</span>
          <span>${esc(item)}</span>
        </li>`
      )
      .join("");
  }

  const galleryEl = document.getElementById("gallery-grid");
  if (galleryEl) {
    galleryEl.innerHTML = cfg.gallery
      .map(
        (g) => `
        <figure class="gallery-card reveal" style="margin:0;">
          <div class="gallery-media">
            <img src="${esc(g.image)}" alt="${esc(g.title)}" loading="lazy" decoding="async">
          </div>
          <figcaption class="gallery-body">
            <span class="gallery-tag">${esc(g.tag)}</span>
            <h3 class="gallery-title">${esc(g.title)}</h3>
            <p class="gallery-caption">${esc(g.caption)}</p>
          </figcaption>
        </figure>`
      )
      .join("");
  }

  const faqEl = document.getElementById("faq-list");
  if (faqEl) {
    faqEl.innerHTML = cfg.faqs
      .map(
        (f, i) => `
        <details class="faq-item" ${i === 0 ? "open" : ""}>
          <summary>
            <span>${esc(f.q)}</span>
            <span class="faq-icon" aria-hidden="true">+</span>
          </summary>
          <p class="faq-answer">${esc(f.a)}</p>
        </details>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
   * 6. Working Quote / Repair Request Form (WhatsApp Dispatch + Copy)
   * --------------------------------------------------------------------- */
  const form = document.getElementById("quote-form");
  const statusEl = document.getElementById("form-status");
  const waBtn = document.getElementById("btn-send-whatsapp");
  const copyBtn = document.getElementById("btn-copy-summary");

  const collectAndValidate = () => {
    const name = document.getElementById("q-name");
    const phone = document.getElementById("q-phone");
    const type = document.getElementById("q-type");
    const device = document.getElementById("q-device");
    const message = document.getElementById("q-message");

    const fields = [
      { el: name, ok: name.value.trim().length >= 2 },
      { el: phone, ok: phone.value.replace(/\D/g, "").length >= 7 },
      { el: message, ok: message.value.trim().length >= 6 }
    ];

    let valid = true;
    fields.forEach(({ el, ok }) => {
      el.closest(".field")?.classList.toggle("has-error", !ok);
      if (!ok) valid = false;
    });

    if (!valid) {
      fields.find((f) => !f.ok)?.el.focus();
      return null;
    }

    const requestType = type.value;
    const summary = [
      `New Enquiry — ${cfg.brand.fullName}`,
      `Name: ${name.value.trim()}`,
      `Phone: ${phone.value.trim()}`,
      `Request: ${requestType}`,
      device.value.trim() ? `Machine/Model: ${device.value.trim()}` : null,
      `Details: ${message.value.trim()}`
    ]
      .filter(Boolean)
      .join("\n");

    const subject = `${cfg.brand.name} Enquiry: ${requestType}${device.value.trim() ? ` (${device.value.trim()})` : ""}`;
    return { summary, subject, name: name.value.trim() };
  };

  const showStatus = (htmlText) => {
    if (!statusEl) return;
    statusEl.innerHTML = htmlText;
    statusEl.hidden = false;
  };

  form?.querySelectorAll("input, textarea").forEach((el) => {
    el.addEventListener("input", () => {
      el.closest(".field")?.classList.remove("has-error");
    });
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = collectAndValidate();
    if (!data) return;

    const gmailUrl = buildGmailUrl(data.subject, data.summary);
    const mailtoUrl = `mailto:${cfg.contact.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(data.summary)}`;
    window.open(gmailUrl, "_blank", "noopener");
    showStatus(
      `Thanks ${esc(data.name)}! Gmail opened with your message ready to send to <strong>${esc(cfg.contact.email)}</strong>. ` +
      `Prefer a mail app? <a href="${esc(mailtoUrl)}" style="color:var(--accent);text-decoration:underline;">Open default mail app</a>.`
    );
  });

  waBtn?.addEventListener("click", () => {
    const data = collectAndValidate();
    if (!data) return;
    window.open(buildWhatsAppUrl(data.summary), "_blank", "noopener");
    showStatus(`Thanks ${esc(data.name)}! WhatsApp opened with your enquiry addressed to <strong>${esc(cfg.contact.phoneDisplay)}</strong>.`);
  });

  copyBtn?.addEventListener("click", async () => {
    const data = collectAndValidate();
    if (!data) return;
    try {
      await navigator.clipboard.writeText(data.summary);
      showStatus(`Enquiry text copied! Paste it into Gmail (<strong>${esc(cfg.contact.email)}</strong>) or WhatsApp.`);
    } catch {
      showStatus(`Could not auto-copy. Please send directly to <strong>${esc(cfg.contact.email)}</strong> or ${esc(cfg.contact.phoneDisplay)}.`);
    }
  });

  /* ------------------------------------------------------------------------
   * 7. Scroll Reveal Animation
   * --------------------------------------------------------------------- */
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveals = document.querySelectorAll(".reveal");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  }
})();
