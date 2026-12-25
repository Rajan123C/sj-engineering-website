/**
 * SJ Engineering — Interactive Catalogue & Inquiry Application
 */

(function () {
  'use strict';

  const COMPANY_EMAIL = 'sjengineering23526@gmail.com';

  /**
   * Static Serverless Form Configuration (No Custom Backend Needed)
   * ----------------------------------------------------------------
   * Option A — Formspree (default placeholder below):
   *   Create a free form at https://formspree.io and replace YOUR_FORM_ID.
   *
   * Option B — Web3Forms:
   *   Get a free access key at https://web3forms.com and paste it below.
   *   When set, requests automatically post to https://api.web3forms.com/submit.
   *
   * While left as placeholders, the form validates cleanly and offers a
   * one-click mailto: fallback directly to sjengineering23526@gmail.com.
   */
  const FORM_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';
  const WEB3FORMS_ACCESS_KEY = '';

  const products = window.SJ_PRODUCTS || [];
  let activeCategory = 'all';
  let lastSubmittedMailto = '';

  /* ------------------------------------------------------------------------
     Utility: Render Lucide Icons Safely
  ------------------------------------------------------------------------ */
  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  /* ------------------------------------------------------------------------
     Utility: Escape HTML
  ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ------------------------------------------------------------------------
     Render Product Grid
  ------------------------------------------------------------------------ */
  function renderProducts(category) {
    const grid = document.getElementById('products-grid');
    if (!grid) return;

    const filtered =
      category === 'all'
        ? products
        : products.filter((p) => p.category === category);

    grid.innerHTML = filtered
      .map((product, index) => {
        const delayClass = `reveal-delay-${(index % 3) + 1}`;
        const keySpecList = product.features
          .slice(0, 3)
          .map(
            (feat) => `
            <li class="flex items-start gap-2.5 text-sm text-[#4A5568] leading-snug">
              <i data-lucide="check-circle-2" class="w-4 h-4 text-[#00A8CC] shrink-0 mt-0.5"></i>
              <span>${escapeHtml(feat)}</span>
            </li>`
          )
          .join('');

        const docPills = product.docs
          .map(
            (doc) =>
              `<span class="inline-flex items-center px-2 py-0.5 rounded bg-[#F4F6F9] border border-slate-200 font-mono-tech text-[11px] font-medium text-[#0F2C59]">${escapeHtml(
                doc
              )}</span>`
          )
          .join('');

        return `
        <article class="product-card reveal is-visible ${delayClass} group bg-white rounded-2xl border border-slate-200/90 overflow-hidden flex flex-col h-full shadow-[0_6px_24px_-16px_rgba(15,44,89,0.2)]">
          <!-- Equipment Image Slot (Easy swap via website/assets/*.png) -->
          <div class="relative aspect-[4/3] bg-gradient-to-br from-[#F8FAFC] via-[#F1F5F9] to-[#E8EFF6] border-b border-slate-200/70 overflow-hidden cursor-pointer" data-open-product="${escapeHtml(product.id)}" role="button" tabindex="0" aria-label="View full specifications for ${escapeHtml(product.title)}">
            <img
              src="${escapeHtml(product.image)}"
              alt="${escapeHtml(product.imageAlt)}"
              loading="lazy"
              class="product-img w-full h-full object-cover"
            />
            <!-- Subtle top overlay badges -->
            <div class="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
              <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/92 backdrop-blur-sm border border-slate-200/80 shadow-sm font-mono-tech text-[10px] font-semibold tracking-wider text-[#0F2C59] uppercase">
                ${escapeHtml(product.categoryLabel)}
              </span>
              <span class="inline-flex items-center px-2.5 py-1 rounded-full bg-[#0F2C59]/92 backdrop-blur-sm text-white font-mono-tech text-[11px] font-semibold shadow-sm">
                ${escapeHtml(product.capacityBadge)}
              </span>
            </div>
            <!-- Hover cue -->
            <div class="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#091C3A]/55 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-3.5 pointer-events-none">
              <span class="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                <i data-lucide="maximize-2" class="w-3.5 h-3.5"></i>
                Inspect Specs
              </span>
            </div>
          </div>

          <!-- Card Content -->
          <div class="p-6 flex flex-col flex-1">
            <p class="font-mono-tech text-[11px] font-semibold tracking-wider text-[#00A8CC] uppercase mb-1.5">
              ${escapeHtml(product.code)}
            </p>
            <h3 class="font-display text-xl font-bold text-[#0F2C59] leading-snug mb-2">
              <button type="button" data-open-product="${escapeHtml(product.id)}" class="text-left hover:text-[#0089A7] transition-colors">
                ${escapeHtml(product.title)}
              </button>
            </h3>
            <p class="text-sm text-[#4A5568] leading-relaxed mb-4">
              ${escapeHtml(product.summary)}
            </p>

            <!-- Feature highlights -->
            <ul class="space-y-2 mb-5">
              ${keySpecList}
            </ul>

            <!-- Bottom docs & CTAs -->
            <div class="mt-auto pt-4 border-t border-slate-100">
              <div class="flex items-center justify-between gap-2 mb-4">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Docs</span>
                <div class="flex flex-wrap justify-end gap-1.5">
                  ${docPills}
                </div>
              </div>
              <div class="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  data-open-product="${escapeHtml(product.id)}"
                  class="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white hover:border-[#0F2C59] hover:bg-[#F4F6F9] text-[#0F2C59] text-sm font-semibold transition-colors"
                >
                  <i data-lucide="file-text" class="w-4 h-4"></i>
                  Full Specs
                </button>
                <button
                  type="button"
                  data-inquire-product="${escapeHtml(product.inquiryValue)}"
                  class="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-[#00A8CC] hover:bg-[#0089A7] text-white text-sm font-semibold shadow-sm transition-colors"
                >
                  Send Inquiry
                  <i data-lucide="arrow-right" class="w-4 h-4"></i>
                </button>
              </div>
            </div>
          </div>
        </article>`;
      })
      .join('');

    refreshIcons();
  }

  /* ------------------------------------------------------------------------
     Category Filter Wiring
  ------------------------------------------------------------------------ */
  function initFilters() {
    const filterButtons = document.querySelectorAll('[data-filter]');
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const category = btn.getAttribute('data-filter');
        if (category === activeCategory) return;
        activeCategory = category;

        filterButtons.forEach((b) => {
          const isActive = b.getAttribute('data-filter') === category;
          b.classList.toggle('active', isActive);
          b.setAttribute('aria-pressed', String(isActive));
        });

        renderProducts(category);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Product Detail Modal
  ------------------------------------------------------------------------ */
  const productModal = document.getElementById('product-modal');
  const productModalContent = document.getElementById('product-modal-content');

  function openProductModal(productId) {
    const product = products.find((p) => p.id === productId);
    if (!product || !productModal || !productModalContent) return;

    const highlightCards = (product.highlightSpecs || [])
      .map(
        (item) => `
        <div class="rounded-xl bg-[#F4F6F9] border border-slate-200/90 p-3.5">
          <p class="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#0089A7] mb-1">${escapeHtml(
            item.label
          )}</p>
          <p class="font-display text-xs sm:text-sm font-bold text-[#0F2C59] leading-snug">${escapeHtml(
            item.value
          )}</p>
        </div>`
      )
      .join('');

    const specsRows = product.specs
      .map(
        (row, i) => `
        <tr class="${i % 2 === 0 ? 'bg-white' : 'bg-[#F4F6F9]/75'} border-b border-slate-200/70 last:border-b-0">
          <th scope="row" class="py-3 px-4 text-left text-xs sm:text-sm font-semibold text-[#0F2C59] w-[42%] align-top">
            ${escapeHtml(row.label)}
          </th>
          <td class="py-3 px-4 text-xs sm:text-sm text-[#4A5568] align-top">
            ${escapeHtml(row.value)}
          </td>
        </tr>`
      )
      .join('');

    const featuresList = product.features
      .map(
        (feat) => `
        <li class="flex items-start gap-2.5 text-sm text-[#4A5568]">
          <i data-lucide="check-circle-2" class="w-4 h-4 text-[#00A8CC] shrink-0 mt-0.5"></i>
          <span>${escapeHtml(feat)}</span>
        </li>`
      )
      .join('');

    const processFlow = product.processSteps
      .map(
        (s, idx) => `
        <div class="relative bg-[#F4F6F9] rounded-xl p-3.5 border border-slate-200/80">
          <div class="flex items-center justify-between mb-1.5">
            <span class="font-mono-tech text-[11px] font-bold text-[#00A8CC]">STEP ${escapeHtml(s.step)}</span>
            ${
              idx < product.processSteps.length - 1
                ? '<i data-lucide="arrow-right" class="w-3.5 h-3.5 text-slate-400 hidden lg:block"></i>'
                : '<i data-lucide="check" class="w-3.5 h-3.5 text-[#00A8CC]"></i>'
            }
          </div>
          <p class="font-display text-sm font-bold text-[#0F2C59] leading-tight mb-1">${escapeHtml(s.label)}</p>
          <p class="text-xs text-[#4A5568] leading-snug">${escapeHtml(s.detail)}</p>
        </div>`
      )
      .join('');

    const standardBadges = product.standards
      .map(
        (st) =>
          `<span class="inline-flex items-center px-2.5 py-1 rounded-md bg-[#E6F7FB] border border-[#B3E8F3] font-mono-tech text-xs font-medium text-[#0F2C59]">${escapeHtml(
            st
          )}</span>`
      )
      .join('');

    const docBadges = product.docs
      .map(
        (doc) =>
          `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#0F2C59] text-white font-mono-tech text-xs font-semibold">
            <i data-lucide="file-check-2" class="w-3 h-3 text-[#00A8CC]"></i>
            ${escapeHtml(doc)}
          </span>`
      )
      .join('');

    productModalContent.innerHTML = `
      <!-- Modal Sticky Top Bar -->
      <div class="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div>
          <p class="font-mono-tech text-[11px] font-semibold tracking-wider text-[#00A8CC] uppercase">
            ${escapeHtml(product.code)}
          </p>
          <h3 id="product-modal-title" class="font-display text-lg sm:text-xl font-bold text-[#0F2C59] leading-snug">
            ${escapeHtml(product.title)}
          </h3>
        </div>
        <button type="button" data-close-modal="product-modal" class="p-2 rounded-lg text-slate-500 hover:text-[#0F2C59] hover:bg-slate-100 transition-colors shrink-0" aria-label="Close product details">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <!-- Modal Scroll Body -->
      <div class="p-6 sm:p-8 space-y-8">
        <!-- Top overview split -->
        <div class="grid md:grid-cols-12 gap-6 items-start">
          <div class="md:col-span-5">
            <div class="relative rounded-xl overflow-hidden border border-slate-200 bg-[#F4F6F9] aspect-[4/3]">
              <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.imageAlt)}" class="w-full h-full object-cover" />
              <span class="absolute bottom-3 left-3 inline-flex items-center px-3 py-1 rounded-full bg-[#0F2C59]/92 text-white font-mono-tech text-xs font-semibold shadow-sm">
                ${escapeHtml(product.capacityBadge)}
              </span>
            </div>
            <div class="mt-3.5 flex flex-wrap gap-1.5">
              ${standardBadges}
            </div>
          </div>

          <div class="md:col-span-7 space-y-4">
            <p class="text-sm font-medium text-[#0089A7]">${escapeHtml(product.subtitle)}</p>
            <p class="text-[15px] text-[#4A5568] leading-relaxed">
              ${escapeHtml(product.fullDescription)}
            </p>
            <div class="pt-2">
              <h4 class="font-display text-sm font-bold text-[#0F2C59] uppercase tracking-wider mb-3">Key Features</h4>
              <ul class="space-y-2.5">
                ${featuresList}
              </ul>
            </div>
            <div class="pt-2 flex flex-wrap items-center gap-2">
              <span class="text-xs font-semibold uppercase tracking-wider text-slate-500 mr-1">Documentation:</span>
              ${docBadges}
            </div>
          </div>
        </div>

        <!-- At-a-Glance Technical Highlights -->
        ${
          highlightCards
            ? `<div>
                <h4 class="font-display text-sm font-bold text-[#0F2C59] uppercase tracking-wider mb-3 flex items-center gap-2">
                  <i data-lucide="gauge" class="w-4 h-4 text-[#00A8CC]"></i>
                  Quick Technical Overview
                </h4>
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  ${highlightCards}
                </div>
              </div>`
            : ''
        }

        <!-- Process Flow -->
        <div>
          <h4 class="font-display text-sm font-bold text-[#0F2C59] uppercase tracking-wider mb-3 flex items-center gap-2">
            <i data-lucide="workflow" class="w-4 h-4 text-[#00A8CC]"></i>
            Process Overview
          </h4>
          <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            ${processFlow}
          </div>
        </div>

        <!-- Technical Specifications Table -->
        <div>
          <h4 class="font-display text-sm font-bold text-[#0F2C59] uppercase tracking-wider mb-3 flex items-center gap-2">
            <i data-lucide="sliders-horizontal" class="w-4 h-4 text-[#00A8CC]"></i>
            Technical Specification Summary
          </h4>
          <div class="rounded-xl border border-slate-200 overflow-hidden">
            <table class="w-full border-collapse">
              <tbody>${specsRows}</tbody>
            </table>
          </div>
        </div>

        <!-- Footnote Disclaimer -->
        <div class="rounded-xl bg-[#F4F6F9] border border-slate-200/80 p-4 flex items-start gap-3">
          <i data-lucide="info" class="w-4 h-4 text-[#0F2C59] shrink-0 mt-0.5"></i>
          <p class="text-xs text-[#4A5568] leading-relaxed">
            Product configurations, capacities, automation features and documentation are subject to project specifications and confirmation during technical discussions.
            ${product.id === 'cip-sip' ? ' *Documentation scope (including qualification protocols) is finalized per project URS and technical discussion.' : ''}
          </p>
        </div>
      </div>

      <!-- Modal Footer CTA -->
      <div class="sticky bottom-0 z-10 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 px-6 py-4 bg-[#F4F6F9] border-t border-slate-200">
        <span class="text-xs text-slate-500">Need custom capacity or P&amp;ID guidance?</span>
        <div class="flex flex-wrap md:flex-nowrap items-center gap-2 shrink-0">
          <button type="button" data-close-modal="product-modal" class="px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-[#0F2C59] hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0">
            Close
          </button>
          <button type="button" data-inquire-product="${escapeHtml(product.inquiryValue)}" data-inquire-mode="spec" class="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#0F2C59] bg-white hover:bg-[#0F2C59] text-[#0F2C59] hover:text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0">
            <i data-lucide="file-down" class="w-4 h-4 shrink-0"></i>
            Request Spec Sheet
          </button>
          <button type="button" data-inquire-product="${escapeHtml(product.inquiryValue)}" class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#00A8CC] hover:bg-[#0089A7] text-white text-sm font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0">
            Send Inquiry
            <i data-lucide="send" class="w-4 h-4 shrink-0"></i>
          </button>
        </div>
      </div>`;

    openModal(productModal);
    refreshIcons();
  }

  /* ------------------------------------------------------------------------
     Modal Open / Close Helpers
  ------------------------------------------------------------------------ */
  function openModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.add('open');
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.remove('open');
    modalEl.setAttribute('aria-hidden', 'true');
    const anyOpen = document.querySelector('.modal-backdrop.open');
    if (!anyOpen) {
      document.body.style.overflow = '';
    }
  }

  function closeAllModals() {
    document.querySelectorAll('.modal-backdrop.open').forEach((m) => closeModal(m));
  }

  /* ------------------------------------------------------------------------
     Route User to Contact Form with Product Pre-Selected
  ------------------------------------------------------------------------ */
  function navigateToInquiry(productValue, mode) {
    closeAllModals();

    const contactSection = document.getElementById('contact');
    const selectEl = document.getElementById('inquiry-product');
    const messageEl = document.getElementById('inquiry-message');
    const nameEl = document.getElementById('inquiry-name');
    const formWrapper = document.getElementById('inquiry-form-card');
    const successPanel = document.getElementById('inquiry-success');

    // Reset success state if user starts a fresh product inquiry
    if (successPanel && !successPanel.classList.contains('hidden')) {
      successPanel.classList.add('hidden');
      const formEl = document.getElementById('inquiry-form');
      if (formEl) formEl.classList.remove('hidden');
    }

    if (selectEl && productValue) {
      selectEl.value = productValue;
      selectEl.classList.remove('has-error');
    }

    if (messageEl && productValue) {
      if (mode === 'spec') {
        messageEl.value = `Please share the detailed technical specification sheet (capacities, design standards, PLC automation & qualification docs) for ${productValue}.`;
      } else if (messageEl.value.trim() === '') {
        if (productValue === 'AMC Support') {
          messageEl.value =
            'We would like to enquire about Annual Maintenance Contract (AMC) plans for our process equipment.';
        } else if (productValue !== 'General Inquiry') {
          messageEl.value = `Please share technical specifications, indicative lead time, and a quotation for ${productValue}.`;
        }
      }
    }

    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    if (formWrapper) {
      formWrapper.classList.add('ring-2', 'ring-[#00A8CC]');
      setTimeout(() => formWrapper.classList.remove('ring-2', 'ring-[#00A8CC]'), 1800);
    }

    setTimeout(() => {
      if (nameEl) nameEl.focus({ preventScroll: true });
    }, 550);
  }

  /* ------------------------------------------------------------------------
     Reusable Inquiry Form Validation & Submission Handler
  ------------------------------------------------------------------------ */
  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
  }

  function validatePhone(phone) {
    const cleaned = phone.trim();
    if (!cleaned) return true; // Optional phone number
    return /^[+]?[\d\s\-()]{7,18}$/.test(cleaned);
  }

  function setFieldError(inputEl, errorEl, message) {
    if (!inputEl) return;
    if (message) {
      inputEl.classList.add('has-error');
      inputEl.setAttribute('aria-invalid', 'true');
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.classList.remove('hidden');
      }
    } else {
      inputEl.classList.remove('has-error');
      inputEl.removeAttribute('aria-invalid');
      if (errorEl) {
        errorEl.textContent = '';
        errorEl.classList.add('hidden');
      }
    }
  }

  function attachInquiryForm(prefix) {
    const form = document.getElementById(`${prefix}-form`);
    const successEl = document.getElementById(`${prefix}-success`);
    const summaryEl = document.getElementById(`${prefix}-success-summary`);
    const mailtoBtn = document.getElementById(`${prefix}-mailto-btn`);
    const resetBtn = document.getElementById(`${prefix}-reset-btn`);

    if (!form) return;

    const fields = {
      name: document.getElementById(`${prefix}-name`),
      company: document.getElementById(`${prefix}-company`),
      email: document.getElementById(`${prefix}-email`),
      phone: document.getElementById(`${prefix}-phone`),
      product: document.getElementById(`${prefix}-product`),
      message: document.getElementById(`${prefix}-message`)
    };

    const errors = {
      name: document.getElementById(`${prefix}-name-error`),
      company: document.getElementById(`${prefix}-company-error`),
      email: document.getElementById(`${prefix}-email-error`),
      phone: document.getElementById(`${prefix}-phone-error`),
      product: document.getElementById(`${prefix}-product-error`),
      message: document.getElementById(`${prefix}-message-error`)
    };

    // Clear error live on input
    Object.keys(fields).forEach((key) => {
      const el = fields[key];
      if (!el) return;
      el.addEventListener('input', () => setFieldError(el, errors[key], ''));
      el.addEventListener('change', () => setFieldError(el, errors[key], ''));
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      let isValid = true;

      if (!fields.name.value.trim() || fields.name.value.trim().length < 2) {
        setFieldError(fields.name, errors.name, 'Please enter your full name.');
        isValid = false;
      } else {
        setFieldError(fields.name, errors.name, '');
      }

      if (!fields.company.value.trim()) {
        setFieldError(fields.company, errors.company, 'Please enter your company or organisation name.');
        isValid = false;
      } else {
        setFieldError(fields.company, errors.company, '');
      }

      if (!fields.email.value.trim() || !validateEmail(fields.email.value)) {
        setFieldError(fields.email, errors.email, 'Please enter a valid business email address.');
        isValid = false;
      } else {
        setFieldError(fields.email, errors.email, '');
      }

      if (!validatePhone(fields.phone.value)) {
        setFieldError(fields.phone, errors.phone, 'Please enter a valid phone number.');
        isValid = false;
      } else {
        setFieldError(fields.phone, errors.phone, '');
      }

      if (!fields.product.value) {
        setFieldError(fields.product, errors.product, 'Please select a product or service.');
        isValid = false;
      } else {
        setFieldError(fields.product, errors.product, '');
      }

      if (!fields.message.value.trim() || fields.message.value.trim().length < 10) {
        setFieldError(fields.message, errors.message, 'Please share a brief description of your requirement (at least 10 characters).');
        isValid = false;
      } else {
        setFieldError(fields.message, errors.message, '');
      }

      if (!isValid) {
        const firstInvalid = form.querySelector('.has-error');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const data = {
        name: fields.name.value.trim(),
        company: fields.company.value.trim(),
        email: fields.email.value.trim(),
        phone: fields.phone.value.trim() || 'Not provided',
        product: fields.product.value,
        message: fields.message.value.trim()
      };

      const subject = encodeURIComponent(`Technical Inquiry: ${data.product} — ${data.company}`);
      const body = encodeURIComponent(
        `Hello SJ Engineering Team,\n\n` +
          `I would like to submit an inquiry with the following details:\n\n` +
          `Name: ${data.name}\n` +
          `Company: ${data.company}\n` +
          `Email: ${data.email}\n` +
          `Phone: ${data.phone}\n` +
          `Product / Service: ${data.product}\n\n` +
          `Requirement Details:\n${data.message}\n\n` +
          `Best regards,\n${data.name}`
      );
      lastSubmittedMailto = `mailto:${COMPANY_EMAIL}?subject=${subject}&body=${body}`;

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
      const hasWeb3Key = Boolean(WEB3FORMS_ACCESS_KEY && !WEB3FORMS_ACCESS_KEY.includes('YOUR_'));
      const hasFormspreeEndpoint = Boolean(FORM_ENDPOINT && !FORM_ENDPOINT.includes('YOUR_FORM_ID'));

      let sentOnline = false;
      let sendFailed = false;

      if (hasWeb3Key || hasFormspreeEndpoint) {
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.classList.add('opacity-75', 'cursor-not-allowed');
          submitBtn.textContent = 'Sending inquiry...';
        }

        try {
          const endpoint = hasWeb3Key ? 'https://api.web3forms.com/submit' : FORM_ENDPOINT;
          const payload = hasWeb3Key
            ? {
                access_key: WEB3FORMS_ACCESS_KEY,
                subject: `Technical Inquiry: ${data.product} — ${data.company}`,
                from_name: 'SJ Engineering Website',
                ...data
              }
            : {
                _subject: `Technical Inquiry: ${data.product} — ${data.company}`,
                ...data
              };

          const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json'
            },
            body: JSON.stringify(payload)
          });

          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
          }
          sentOnline = true;
        } catch (err) {
          sendFailed = true;
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.classList.remove('opacity-75', 'cursor-not-allowed');
            submitBtn.innerHTML = originalBtnHtml;
            refreshIcons();
          }
        }
      }

      // Dynamic confirmation heading & helper text based on live vs fallback mode
      const titleEl = document.getElementById(`${prefix}-success-title`);
      const copyEl = document.getElementById(`${prefix}-success-copy`);

      if (sentOnline) {
        if (titleEl) titleEl.textContent = 'Inquiry Submitted Successfully';
        if (copyEl) {
          copyEl.innerHTML = `Thank you for contacting SJ Engineering. Your inquiry has been sent to <span class="font-medium text-[#0F2C59]">${COMPANY_EMAIL}</span>. You can also open a copy in your email client below.`;
        }
      } else if (sendFailed) {
        if (titleEl) titleEl.textContent = 'Direct Email Dispatch Ready';
        if (copyEl) {
          copyEl.innerHTML = `We couldn't reach the form service right now, so please click <strong class="text-[#0F2C59]">Open in Email Client</strong> to send your inquiry directly to <span class="font-medium text-[#0F2C59]">${COMPANY_EMAIL}</span>.`;
        }
      } else {
        if (titleEl) titleEl.textContent = prefix === 'quote' ? 'Quote Request Ready' : 'Inquiry Ready & Recorded';
        if (copyEl) {
          copyEl.innerHTML = `Thank you for reaching out to SJ Engineering. Your details are verified below. Click <strong class="text-[#0F2C59]">Open in Email Client</strong> to dispatch directly to <span class="font-medium text-[#0F2C59]">${COMPANY_EMAIL}</span>.`;
        }
      }

      // Show confirmation view
      if (summaryEl) {
        summaryEl.innerHTML = `
          <div class="grid sm:grid-cols-2 gap-x-4 gap-y-2 text-xs text-left">
            <div><span class="text-slate-400 block">Name</span><strong class="text-[#0F2C59]">${escapeHtml(data.name)}</strong></div>
            <div><span class="text-slate-400 block">Company</span><strong class="text-[#0F2C59]">${escapeHtml(data.company)}</strong></div>
            <div><span class="text-slate-400 block">Email</span><strong class="text-[#0F2C59] break-all">${escapeHtml(data.email)}</strong></div>
            <div><span class="text-slate-400 block">Selected Solution</span><strong class="text-[#0089A7]">${escapeHtml(data.product)}</strong></div>
          </div>`;
      }

      if (mailtoBtn) {
        mailtoBtn.setAttribute('href', lastSubmittedMailto);
      }

      form.classList.add('hidden');
      if (successEl) {
        successEl.classList.remove('hidden');
      }
      refreshIcons();
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        form.reset();
        Object.keys(fields).forEach((key) => setFieldError(fields[key], errors[key], ''));
        if (successEl) successEl.classList.add('hidden');
        form.classList.remove('hidden');
        if (fields.name) fields.name.focus();
      });
    }
  }

  /* ------------------------------------------------------------------------
     Copy-to-Clipboard Buttons
  ------------------------------------------------------------------------ */
  function initCopyButtons() {
    document.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const value = btn.getAttribute('data-copy');
        const label = btn.querySelector('.copy-label');
        const originalText = label ? label.textContent : '';

        try {
          await navigator.clipboard.writeText(value);
        } catch (err) {
          const temp = document.createElement('textarea');
          temp.value = value;
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }

        if (label) {
          label.textContent = 'Copied!';
          btn.classList.add('text-[#00A8CC]');
          setTimeout(() => {
            label.textContent = originalText;
            btn.classList.remove('text-[#00A8CC]');
          }, 1800);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Sticky Header Scroll State, Progress Bar, FABs & Active Section Spy
  ------------------------------------------------------------------------ */
  function initHeaderAndScrollSpy() {
    const header = document.getElementById('site-header');
    const progressBar = document.getElementById('scroll-progress');
    const backToTop = document.getElementById('back-to-top');
    const mobileQuoteFab = document.getElementById('mobile-quote-fab');
    const navLinks = document.querySelectorAll('.nav-link[data-section]');
    const sections = ['home', 'about', 'products', 'standards', 'amc', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    function onScroll() {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;

      if (progressBar) {
        progressBar.style.transform = `scaleX(${progress})`;
      }

      if (header) {
        header.classList.toggle('scrolled', scrollY > 40);
      }

      const showFabs = scrollY > 420;
      if (backToTop) backToTop.classList.toggle('visible', showFabs);
      if (mobileQuoteFab) mobileQuoteFab.classList.toggle('visible', showFabs);

      const probeY = scrollY + 150;
      let currentId = 'home';
      sections.forEach((sec) => {
        if (probeY >= sec.offsetTop) {
          currentId = sec.id;
        }
      });

      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('data-section') === currentId);
      });
    }

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------------------------------------
     Animated Count-Up Stats Strip
  ------------------------------------------------------------------------ */
  function initStatCounters() {
    const strip = document.getElementById('stats-strip');
    if (!strip) return;

    const counters = strip.querySelectorAll('[data-count-to]');
    if (!counters.length) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function formatNum(val) {
      return Math.round(val).toLocaleString('en-US');
    }

    function animateCounter(el) {
      const target = Number(el.getAttribute('data-count-to') || '0');
      const prefix = el.getAttribute('data-count-prefix') || '';
      const suffix = el.getAttribute('data-count-suffix') || '';

      if (prefersReduced) {
        el.textContent = `${prefix}${formatNum(target)}${suffix}`;
        return;
      }

      const duration = 1250;
      const startTime = performance.now();

      function tick(now) {
        const elapsed = now - startTime;
        const t = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3); // Ease-out cubic
        const current = target * eased;
        el.textContent = `${prefix}${formatNum(current)}${suffix}`;
        if (t < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = `${prefix}${formatNum(target)}${suffix}`;
        }
      }

      requestAnimationFrame(tick);
    }

    let triggered = false;
    function triggerAll() {
      if (triggered) return;
      triggered = true;
      counters.forEach((el) => animateCounter(el));
    }

    if (!('IntersectionObserver' in window)) {
      triggerAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            triggerAll();
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(strip);
  }

  /* ------------------------------------------------------------------------
     Accessible FAQ Accordion
  ------------------------------------------------------------------------ */
  function initFaqAccordion() {
    const items = document.querySelectorAll('.faq-item');
    if (!items.length) return;

    items.forEach((item) => {
      const btn = item.querySelector('.faq-trigger');
      if (!btn) return;

      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');

        // Close sibling FAQs for crisp scanning
        items.forEach((other) => {
          if (other !== item) {
            other.classList.remove('open');
            const otherBtn = other.querySelector('.faq-trigger');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          }
        });

        item.classList.toggle('open', !isOpen);
        btn.setAttribute('aria-expanded', String(!isOpen));
      });
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
  ------------------------------------------------------------------------ */
  function initMobileMenu() {
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const menuEl = document.getElementById('mobile-menu');
    const iconOpen = document.getElementById('menu-icon-open');
    const iconClose = document.getElementById('menu-icon-close');

    if (!toggleBtn || !menuEl) return;

    function setMenu(open) {
      menuEl.classList.toggle('hidden', !open);
      toggleBtn.setAttribute('aria-expanded', String(open));
      if (iconOpen) iconOpen.classList.toggle('hidden', open);
      if (iconClose) iconClose.classList.toggle('hidden', !open);
    }

    toggleBtn.addEventListener('click', () => {
      const isOpen = !menuEl.classList.contains('hidden');
      setMenu(!isOpen);
    });

    menuEl.querySelectorAll('a, button').forEach((item) => {
      item.addEventListener('click', () => setMenu(false));
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Animations (Hardware-accelerated)
  ------------------------------------------------------------------------ */
  function initRevealObserver() {
    const items = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    if (!('IntersectionObserver' in window) || items.length === 0) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -28px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     Global Event Delegation (Modals & Inquiry Buttons)
  ------------------------------------------------------------------------ */
  function initDelegation() {
    const quoteModal = document.getElementById('quote-modal');

    document.addEventListener('click', (e) => {
      const openProdBtn = e.target.closest('[data-open-product]');
      if (openProdBtn) {
        openProductModal(openProdBtn.getAttribute('data-open-product'));
        return;
      }

      const inquireBtn = e.target.closest('[data-inquire-product]');
      if (inquireBtn) {
        navigateToInquiry(
          inquireBtn.getAttribute('data-inquire-product'),
          inquireBtn.getAttribute('data-inquire-mode')
        );
        return;
      }

      const openQuoteBtn = e.target.closest('[data-open-quote]');
      if (openQuoteBtn) {
        const preselect = openQuoteBtn.getAttribute('data-quote-product');
        const quoteSelect = document.getElementById('quote-product');
        const quoteForm = document.getElementById('quote-form');
        const quoteSuccess = document.getElementById('quote-success');
        if (quoteSuccess && !quoteSuccess.classList.contains('hidden')) {
          quoteSuccess.classList.add('hidden');
          if (quoteForm) quoteForm.classList.remove('hidden');
        }
        if (quoteSelect && preselect) {
          quoteSelect.value = preselect;
        }
        openModal(quoteModal);
        refreshIcons();
        return;
      }

      const closeBtn = e.target.closest('[data-close-modal]');
      if (closeBtn) {
        const targetId = closeBtn.getAttribute('data-close-modal');
        closeModal(document.getElementById(targetId));
        return;
      }

      // Close modal on clicking backdrop
      if (e.target.classList.contains('modal-backdrop')) {
        closeModal(e.target);
      }
    });

    // Keyboard support for opening cards & closing modals with Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllModals();
        return;
      }
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-open-product][role="button"]')) {
        e.preventDefault();
        openProductModal(e.target.getAttribute('data-open-product'));
      }
    });
  }

  /* ------------------------------------------------------------------------
     Boot
  ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    renderProducts('all');
    initFilters();
    initDelegation();
    attachInquiryForm('inquiry');
    attachInquiryForm('quote');
    initCopyButtons();
    initHeaderAndScrollSpy();
    initStatCounters();
    initFaqAccordion();
    initMobileMenu();
    initRevealObserver();
    refreshIcons();
  });
})();
