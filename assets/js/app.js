/* ==========================================================================
   ATSCARE INTERACTIVE UI CONTROLLER
   Accessible Menu, Font-Size A11y, Smart Medical Lookup, Filtering,
   Pricing Switcher, Lightbox Gallery, Sinus Quiz & Printable Booking Modal
   ========================================================================== */

(function () {
  'use strict';

  /* 1. Accessibility Font Size Control */
  const htmlEl = document.documentElement;
  const savedFont = localStorage.getItem('atscare_font_size') || 'md';
  function applyFontSize(size) {
    htmlEl.classList.remove('font-lg', 'font-xl');
    if (size === 'lg') htmlEl.classList.add('font-lg');
    if (size === 'xl') htmlEl.classList.add('font-xl');
    localStorage.setItem('atscare_font_size', size);
    document.querySelectorAll('[data-font-size]').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.fontSize === size ? 'true' : 'false');
    });
  }
  applyFontSize(savedFont);
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-font-size]');
    if (btn) applyFontSize(btn.dataset.fontSize);
  });

  /* 2. Mobile Drawer Navigation */
  const menuOpenBtn = document.querySelector('[data-menu-open]');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const menuCloseBtn = document.querySelector('[data-menu-close]');

  function toggleMobileDrawer(open) {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle('open', open);
    mobileDrawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (menuOpenBtn) menuOpenBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
    if (open && menuCloseBtn) menuCloseBtn.focus();
  }

  if (menuOpenBtn) menuOpenBtn.addEventListener('click', () => toggleMobileDrawer(true));
  if (menuCloseBtn) menuCloseBtn.addEventListener('click', () => toggleMobileDrawer(false));
  if (mobileDrawer) {
    mobileDrawer.addEventListener('click', (e) => {
      if (e.target === mobileDrawer) toggleMobileDrawer(false);
    });
  }

  /* 3. Smart Medical Symptom & Knowledge Lookup (Home Page) */
  const lookupForm = document.getElementById('medicalLookupForm');
  const lookupInput = document.getElementById('medicalLookupInput');
  const lookupResult = document.getElementById('medicalLookupResult');

  function renderLookup(query) {
    if (!lookupResult || !window.ATSCARE_DATA) return;
    const q = (query || '').trim().toLowerCase();
    if (!q) return;

    const topics = window.ATSCARE_DATA.lookupTopics;
    let match = topics.find((t) => t.keywords.some((kw) => q.includes(kw)));
    if (!match) {
      match = {
        title: `Gợi ý tra cứu y khoa cho: "${query.trim()}"`,
        badge: "Tư vấn định hướng ATSCARE",
        summary: "Triệu chứng hoặc từ khóa bạn quan tâm cần được bác sĩ chuyên khoa đánh giá trực tiếp dựa trên bệnh sử và kết quả cận lâm sàng. Bạn có thể đặt lịch tư vấn sơ bộ miễn phí 1-1 với đội ngũ bác sĩ tuyến Trung ương của ATSCARE.",
        recommendations: [
          "Mô tả rõ thời gian khởi phát, mức độ triệu chứng và các thuốc đang sử dụng.",
          "Gọi Hotline 0987.509.768 hoặc đặt lịch trực tuyến để được điều phối đúng chuyên khoa.",
          "Nếu có triệu chứng cấp cứu (đau ngực dữ dội, khó thở, yếu liệt đột ngột), hãy đến bệnh viện gần nhất ngay."
        ],
        doctorName: "Đội ngũ 9 Bác sĩ Đầu ngành ATSCARE",
        doctorUrl: "bac-si.html",
        serviceUrl: "dich-vu.html",
        serviceLabel: "Xem tất cả dịch vụ chuyên khoa"
      };
    }

    lookupResult.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
        <span class="badge badge-teal">${match.badge}</span>
        <button type="button" class="btn btn-sm btn-outline" id="closeLookupBtn" aria-label="Đóng kết quả">Đóng ×</button>
      </div>
      <h3 style="margin-bottom:8px;font-size:1.1rem;">${match.title}</h3>
      <p style="font-size:0.93rem;margin-bottom:12px;">${match.summary}</p>
      <ul class="check-list" style="margin-bottom:14px;font-size:0.9rem;">
        ${match.recommendations.map((r) => `<li>${r}</li>`).join('')}
      </ul>
      <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding-top:10px;border-top:1px solid #C2E1E6;">
        <a href="${match.doctorUrl}" class="btn btn-sm btn-primary">Gặp ${match.doctorName}</a>
        <a href="${match.serviceUrl}" class="btn btn-sm btn-outline">${match.serviceLabel}</a>
        <button type="button" class="btn btn-sm btn-accent" data-open-booking="${match.title}">Đặt lịch tư vấn 1-1</button>
      </div>
      <div class="disclaimer-box" role="note" style="margin-top:12px;padding:10px 14px;font-size:0.82rem;">
        <strong>Khuyến cáo y khoa (YMYL):</strong> Thông tin định hướng trên chỉ mang tính tham khảo ban đầu, không thay thế chẩn đoán và phác đồ của bác sĩ trực tiếp thăm khám.
      </div>
    `;
    lookupResult.classList.add('visible');
    const closeBtn = document.getElementById('closeLookupBtn');
    if (closeBtn) closeBtn.addEventListener('click', () => lookupResult.classList.remove('visible'));
  }

  if (lookupForm && lookupInput) {
    lookupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      renderLookup(lookupInput.value);
    });
    document.querySelectorAll('[data-quick-query]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const val = chip.dataset.quickQuery;
        lookupInput.value = val;
        document.querySelectorAll('[data-quick-query]').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        renderLookup(val);
      });
    });
  }

  /* 4. Filterable Grids (Doctors, Services, Clinics, Articles) */
  const filterContainer = document.querySelector('[data-filter-group]');
  if (filterContainer) {
    const tabs = filterContainer.querySelectorAll('[data-filter]');
    const searchField = document.querySelector('[data-filter-search]');
    const items = document.querySelectorAll('[data-filter-item]');
    const countLabel = document.querySelector('[data-filter-count]');
    let currentCat = 'all';

    function applyFilters() {
      const q = searchField ? searchField.value.trim().toLowerCase() : '';
      let visible = 0;
      items.forEach((item) => {
        const cat = (item.dataset.category || '').toLowerCase();
        const text = (item.textContent || '').toLowerCase();
        const matchCat = currentCat === 'all' || cat.includes(currentCat);
        const matchText = !q || text.includes(q);
        const show = matchCat && matchText;
        item.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      if (countLabel) countLabel.textContent = `Đang hiển thị ${visible} kết quả`;
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        currentCat = tab.dataset.filter;
        tabs.forEach((t) => {
          t.classList.toggle('active', t === tab);
          t.setAttribute('aria-pressed', t === tab ? 'true' : 'false');
        });
        applyFilters();
      });
    });
    if (searchField) searchField.addEventListener('input', applyFilters);
  }

  /* 5. Pricing Switcher on Digital Transformation Page (ATS4.0) */
  const pricingBtns = document.querySelectorAll('[data-pricing-mode]');
  if (pricingBtns.length) {
    pricingBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.pricingMode;
        pricingBtns.forEach((b) => {
          b.classList.toggle('active', b === btn);
          b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
        });
        document.querySelectorAll('[data-pricing-panel]').forEach((panel) => {
          panel.style.display = panel.dataset.pricingPanel === mode ? '' : 'none';
        });
      });
    });
  }

  /* 6. Dynamic Doctor Detail Hydration (?slug=...) */
  const docDetailRoot = document.getElementById('doctorDynamicRoot');
  if (docDetailRoot && window.ATSCARE_DATA) {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('slug') || 'bs-nguyen-dinh-lien';
    const doc = window.ATSCARE_DATA.doctors.find((d) => d.slug === slug) || window.ATSCARE_DATA.doctors[0];
    if (doc) {
      document.title = `${doc.name} - ${doc.specialty} | ATSCARE`;
      const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
      setTxt('docBreadcrumb', doc.name);
      setTxt('docName', doc.name);
      setTxt('docRole', `${doc.role} • ${doc.hospital}`);
      setTxt('docSpecialty', doc.specialty);
      setTxt('docExperience', doc.experience);
      setTxt('docSummary', doc.summary);
      setTxt('docSchedule', doc.schedule);
      setTxt('docBookingTarget', doc.name);

      const img = document.getElementById('docPortrait');
      if (img) { img.src = doc.image; img.alt = `Ảnh chân dung ${doc.name} - ${doc.specialty}`; }

      const hlList = document.getElementById('docHighlights');
      if (hlList) hlList.innerHTML = doc.highlights.map((h) => `<li>${h}</li>`).join('');

      const srvGrid = document.getElementById('docServices');
      if (srvGrid) {
        srvGrid.innerHTML = doc.services.map((s) => `
          <div class="card">
            <div class="card-body">
              <h3 style="margin-bottom:8px;">${s.title}</h3>
              <p style="font-size:0.93rem;">${s.desc}</p>
            </div>
          </div>
        `).join('');
      }

      const faqWrap = document.getElementById('docFaqList');
      if (faqWrap) {
        faqWrap.innerHTML = doc.faq.map((f, idx) => `
          <details class="faq-item" ${idx === 0 ? 'open' : ''}>
            <summary>${f.q}</summary>
            <div class="faq-answer"><p>${f.a}</p></div>
          </details>
        `).join('');
      }

      const bookTargetInput = document.getElementById('inlineBookingService');
      if (bookTargetInput) bookTargetInput.value = `Đặt lịch khám với ${doc.name} (${doc.specialty})`;
    }
  }

  /* 7. Sinus Self-Assessment Mini Quiz (Xịt mũi Bích Đào page) */
  const sinusQuizForm = document.getElementById('sinusQuizForm');
  const sinusQuizResult = document.getElementById('sinusQuizResult');
  if (sinusQuizForm && sinusQuizResult) {
    sinusQuizForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const checked = sinusQuizForm.querySelectorAll('input[type="checkbox"]:checked').length;
      let level, advice, badgeClass;
      if (checked <= 1) {
        level = "Mức độ nhẹ – Nên chăm sóc dự phòng hàng ngày";
        badgeClass = "badge-emerald";
        advice = "Bạn có rất ít dấu hiệu viêm xoang. Hãy duy trì vệ sinh mũi hàng ngày bằng Xịt mũi Bích Đào Nasal Spray khi đi đường bụi hoặc ngồi điều hòa để bảo vệ niêm mạc mũi.";
      } else if (checked <= 3) {
        level = "Mức độ trung bình – Có dấu hiệu viêm mũi / viêm xoang";
        badgeClass = "badge-amber";
        advice = "Bạn đang gặp nhiều triệu chứng khó chịu ở mũi xoang. Nên kết hợp làm sạch dịch nhầy với Xịt mũi Bích Đào thảo dược và đặt lịch tư vấn sơ bộ miễn phí cùng chuyên gia Tai Mũi Họng.";
      } else {
        level = "Mức độ cần thăm khám chuyên khoa sớm";
        badgeClass = "badge-accent";
        advice = "Các triệu chứng kéo dài và ảnh hưởng rõ đến giấc ngủ/giọng nói. Bạn nên đặt lịch nội soi Tai Mũi Họng cùng PGS.TS.BS Phạm Thị Bích Đào (BV Đại học Y Hà Nội) để được chẩn đoán chính xác.";
      }
      sinusQuizResult.innerHTML = `
        <span class="badge ${badgeClass}" style="margin-bottom:8px;">${checked}/5 dấu hiệu • ${level}</span>
        <p style="margin-bottom:12px;">${advice}</p>
        <div style="display:flex;flex-wrap:wrap;gap:10px;">
          <button type="button" class="btn btn-sm btn-primary" data-open-booking="Tư vấn viêm xoang & Xịt mũi Bích Đào">Nhận tư vấn chuyên gia miễn phí</button>
          <a href="bac-si-pham-thi-bich-dao.html" class="btn btn-sm btn-outline">Xem hồ sơ PGS.TS.BS Phạm Thị Bích Đào</a>
        </div>
      `;
      sinusQuizResult.style.display = 'block';
    });
  }

  /* 8. Image Lightbox Gallery */
  const lightbox = document.getElementById('galleryLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  document.addEventListener('click', (e) => {
    const item = e.target.closest('[data-lightbox-src]');
    if (item && lightbox && lightboxImg) {
      lightboxImg.src = item.dataset.lightboxSrc;
      lightboxImg.alt = item.dataset.lightboxAlt || 'Hình ảnh phòng khám';
      if (lightboxCaption) lightboxCaption.textContent = item.dataset.lightboxAlt || '';
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    }
    if (e.target.closest('[data-lightbox-close]') || e.target === lightbox) {
      if (lightbox) {
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
      }
    }
  });

  /* 9. Unified Booking Modal & Inline Forms with Printable Appointment Slip */
  const bookingModal = document.getElementById('bookingModal');
  const modalSubject = document.getElementById('modalBookingSubject');
  const modalForm = document.getElementById('modalBookingForm');
  const modalSlip = document.getElementById('modalBookingSlip');

  function openBookingModal(subject) {
    if (!bookingModal) return;
    if (modalSubject && subject) modalSubject.value = subject;
    if (modalForm) modalForm.style.display = '';
    if (modalSlip) modalSlip.style.display = 'none';
    bookingModal.classList.add('open');
    bookingModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const firstInput = bookingModal.querySelector('input[name="fullname"]');
    if (firstInput) setTimeout(() => firstInput.focus(), 50);
  }

  function closeBookingModal() {
    if (!bookingModal) return;
    bookingModal.classList.remove('open');
    bookingModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-booking]');
    if (trigger) {
      e.preventDefault();
      openBookingModal(trigger.dataset.openBooking || 'Tư vấn & Đặt lịch khám ATSCARE');
    }
    if (e.target.closest('[data-close-booking]') || e.target === bookingModal) {
      closeBookingModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeBookingModal();
      toggleMobileDrawer(false);
      if (lightbox) lightbox.classList.remove('open');
    }
  });

  function generateCode() {
    return 'ATS-' + Math.floor(100000 + Math.random() * 900000);
  }

  function bindAppointmentForm(formEl, slipContainer) {
    if (!formEl || !slipContainer) return;
    formEl.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(formEl);
      const fullname = (fd.get('fullname') || '').toString().trim();
      const phone = (fd.get('phone') || '').toString().trim();
      const service = (fd.get('service') || 'Tư vấn chuyên khoa ATSCARE').toString().trim();
      const date = (fd.get('date') || 'Sắp xếp linh hoạt').toString().trim() || 'Sắp xếp linh hoạt';
      const slot = (fd.get('slot') || 'Liên hệ xác nhận').toString().trim() || 'Liên hệ xác nhận';
      const note = (fd.get('note') || 'Không có ghi chú thêm').toString().trim() || 'Không có ghi chú thêm';

      if (!fullname || !phone) {
        alert('Vui lòng nhập đầy đủ Họ tên và Số điện thoại để ATSCARE liên hệ xác nhận.');
        return;
      }

      const code = generateCode();
      formEl.style.display = 'none';
      slipContainer.style.display = 'block';
      slipContainer.innerHTML = `
        <div class="appointment-slip" role="status" aria-live="polite">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;">
            <span class="badge badge-emerald">✓ Đã tiếp nhận lịch hẹn</span>
            <strong style="font-family:var(--font-display);color:var(--primary-dark);">Mã phiếu: ${code}</strong>
          </div>
          <h4 style="margin-bottom:6px;font-size:1.1rem;">PHIẾU HẸN KHÁM & TƯ VẤN ATSCARE</h4>
          <p style="font-size:0.86rem;margin-bottom:12px;">Trợ lý y tế ATSCARE sẽ gọi điện xác nhận qua số <strong>${phone}</strong> trong vòng 15–30 phút.</p>
          <div class="slip-row"><span>Họ và tên:</span><strong>${fullname}</strong></div>
          <div class="slip-row"><span>Số điện thoại:</span><strong>${phone}</strong></div>
          <div class="slip-row"><span>Dịch vụ / Bác sĩ:</span><strong>${service}</strong></div>
          <div class="slip-row"><span>Thời gian dự kiến:</span><strong>${date} (${slot})</strong></div>
          <div class="slip-row"><span>Ghi chú:</span><span>${note}</span></div>
          <div class="slip-row"><span>Hotline hỗ trợ:</span><strong>0987.509.768</strong></div>
          <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:16px;" class="no-print">
            <button type="button" class="btn btn-sm btn-primary" onclick="window.print()">In / Lưu PDF Phiếu hẹn</button>
            <button type="button" class="btn btn-sm btn-outline" data-reset-form>Đặt thêm lịch khác</button>
          </div>
        </div>
      `;
      const resetBtn = slipContainer.querySelector('[data-reset-form]');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          formEl.reset();
          formEl.style.display = '';
          slipContainer.style.display = 'none';
        });
      }
    });
  }

  bindAppointmentForm(modalForm, modalSlip);
  document.querySelectorAll('[data-inline-booking]').forEach((form) => {
    const slip = document.getElementById(form.dataset.inlineBooking);
    bindAppointmentForm(form, slip);
  });
})();
