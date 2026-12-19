document.addEventListener('DOMContentLoaded', () => {
  const heroSlides = document.querySelectorAll('.hero-slide');
  if (heroSlides.length > 1) {
    let currentSlide = 0;
    setInterval(() => {
      heroSlides[currentSlide].classList.remove('active');
      currentSlide = (currentSlide + 1) % heroSlides.length;
      heroSlides[currentSlide].classList.add('active');
    }, 3000);
  }

  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mainNav = document.getElementById('main-nav');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (e) => {
      if (
        mainNav.classList.contains('open') &&
        !mainNav.contains(e.target) &&
        !mobileMenuBtn.contains(e.target)
      ) {
        mainNav.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const sections = document.querySelectorAll('section[id]');
  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 120;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  };
  window.addEventListener('scroll', updateActiveNav, { passive: true });

  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');

  const openModal = (html) => {
    modalBody.innerHTML = html;
    modalBackdrop.classList.add('open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
  };

  const closeModal = () => {
    modalBackdrop.classList.remove('open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
  };

  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop.classList.contains('open')) {
      closeModal();
    }
  });

  const jumpToEnquiryForm = (category = '') => {
    const productSelect = document.getElementById('f-product');
    if (productSelect && category) {
      productSelect.value = category;
    }
    const contactSec = document.getElementById('contact');
    if (contactSec) {
      contactSec.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openQuoteModal = (preselectedCategory = '') => {
    openModal(`
      <h2 class="modal-title" id="modal-title">Request a Quote / Enquiry</h2>
      <p class="modal-desc">Share your product, grade, quantity and delivery location. Our team will connect with you about the requirement.</p>
      <form id="quote-form">
        <div class="form-group">
          <label for="q-name">Your name *</label>
          <input type="text" id="q-name" required placeholder="Full name / Company name" />
        </div>
        <div class="form-group">
          <label for="q-phone">Mobile number *</label>
          <input type="tel" id="q-phone" required placeholder="+91 XXXXX XXXXX" />
        </div>
        <div class="form-group">
          <label for="q-category">Product required *</label>
          <select id="q-category" required>
            <option value="Industrial Solvents" ${preselectedCategory === 'Industrial Solvents' ? 'selected' : ''}>Industrial Solvents</option>
            <option value="Specialty Chemicals" ${preselectedCategory === 'Specialty Chemicals' ? 'selected' : ''}>Specialty Chemicals</option>
            <option value="Pharmaceutical Chemicals" ${preselectedCategory === 'Pharmaceutical Chemicals' ? 'selected' : ''}>Pharmaceutical Chemicals</option>
            <option value="Food & Nutraceutical" ${preselectedCategory === 'Food & Nutraceutical' ? 'selected' : ''}>Food &amp; Nutraceutical</option>
            <option value="Third-Party Manufacturing">Third-Party Manufacturing</option>
            <option value="Other / Custom Requirement">Other / Custom Requirement</option>
          </select>
        </div>
        <div class="form-group">
          <label for="q-details">Requirement / specifications</label>
          <textarea id="q-details" rows="3" required placeholder="Product name, grade, quantity, packaging and delivery location"></textarea>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%;">
          Send Enquiry on WhatsApp &#8599;
        </button>
      </form>
    `);

    const quoteForm = document.getElementById('quote-form');
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('q-name').value.trim();
      const phone = document.getElementById('q-phone').value.trim();
      const category = document.getElementById('q-category').value;
      const details = document.getElementById('q-details').value.trim();

      const msg = [
        'Hello Nilesh ChemXpert Trading Company,',
        '',
        '*Quote / Product Enquiry*',
        `*Name:* ${name}`,
        `*Mobile:* ${phone}`,
        `*Product Category:* ${category}`,
        `*Requirement:* ${details}`
      ].join('\n');

      window.open(`https://wa.me/919762143726?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
      closeModal();
    });
  };

  document.querySelectorAll('.open-quote-modal').forEach((btn) => {
    btn.addEventListener('click', () => openQuoteModal());
  });

  const productDetails = {
    'Industrial Solvents': {
      desc: 'Explore our industrial solvents portfolio. Grades, CAS numbers, specifications, packaging and availability are confirmed against each enquiry.',
      items: [
        'Acetic Acid',
        'Acetone',
        'Acetonitrile (ACN)',
        'Butyl Acetate',
        'Cyclohexane',
        'Ethyl Acetate',
        'Isopropyl Alcohol (IPA)',
        'Methylene Dichloride',
        'Toluene',
        'Methanol',
        'Hexane',
        'Ortho-Xylene',
        'HMDS',
        'Mix Xylene',
        'N-Butanol',
        'N Heptane',
        'Isopropyl Acetate',
        'DMF',
        'EDC',
        'Mix Solvent',
        'MTO',
        'PU Thinner',
        'NC Thinner',
        'Pint Pass Thinner',
        'Epoxy Thinner'
      ]
    },
    'Specialty Chemicals': {
      desc: 'Performance and water-treatment specialty chemicals sourced with technical documentation.',
      items: [
        'Polyacrylic Acid (PAA)',
        'HEDP and ATMP',
        'Selected water-treatment chemicals & custom requirements'
      ]
    },
    'Pharmaceutical Chemicals': {
      desc: 'Pharmaceutical raw materials, intermediates, and impurity standards with supplier documentation.',
      items: [
        'API intermediates',
        'API impurities',
        'Nitrosamine and genotoxic impurities',
        'Custom synthesis enquiries'
      ]
    },
    'Food & Nutraceutical': {
      desc: 'Food and nutraceutical ingredients supplied with applicable regulatory and quality documentation.',
      items: [
        'Lactulose Concentrate 70%',
        'Lactulose EP Powder',
        'Lactitol Anhydrous'
      ]
    }
  };

  document.querySelectorAll('.product-card').forEach((card) => {
    const handleSelect = () => {
      const name = card.dataset.product;
      const info = productDetails[name];
      if (!info) return;
      openModal(`
        <h2 class="modal-title" id="modal-title">${name}</h2>
        <p class="modal-desc">${info.desc}</p>
        <ul class="modal-list ${info.items.length > 6 ? 'modal-list-2col' : ''}">
          ${info.items.map((item) => `<li>${item}</li>`).join('')}
        </ul>
        <button type="button" class="btn btn-primary" id="modal-enquire-product" style="width:100%;">
          Enquire About ${name} &rarr;
        </button>
      `);
      document.getElementById('modal-enquire-product').addEventListener('click', () => {
        closeModal();
        jumpToEnquiryForm(name);
      });
    };

    card.addEventListener('click', handleSelect);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleSelect();
      }
    });
  });

  const docsBtn = document.getElementById('open-docs-modal');
  if (docsBtn) {
    docsBtn.addEventListener('click', () => {
      openModal(`
        <h2 class="modal-title" id="modal-title">Product Information &amp; Documentation</h2>
        <p class="modal-desc">Relevant documents can be requested during the enquiry process and are subject to availability from the manufacturer or supplier.</p>
        <ul class="modal-list">
          <li>Certificate of Analysis (COA)</li>
          <li>Safety Data Sheet (SDS / MSDS)</li>
          <li>Technical Data Sheet (TDS)</li>
          <li>Product specifications</li>
          <li>Batch and manufacturer details</li>
          <li>Applicable regulatory documents</li>
        </ul>
        <button type="button" class="btn btn-primary" id="docs-to-quote" style="width:100%;">Request Product Documents &rarr;</button>
      `);
      document.getElementById('docs-to-quote').addEventListener('click', () => {
        closeModal();
        jumpToEnquiryForm('Other / Custom Requirement');
      });
    });
  }

  const sellBtn = document.getElementById('open-sell-modal');
  if (sellBtn) {
    sellBtn.addEventListener('click', () => {
      openModal(`
        <h2 class="modal-title" id="modal-title">Sell Chemical / Spent Solvents</h2>
        <p class="modal-desc">Share details of the fresh, surplus, mixed, or spent solvents you want to sell. Our team will review and get back with pricing and pickup details.</p>
        <form id="sell-form">
          <div class="form-group">
            <label for="s-name">Your name / Company name *</label>
            <input type="text" id="s-name" required placeholder="Full name / Company name" />
          </div>
          <div class="form-group">
            <label for="s-phone">Mobile / WhatsApp number *</label>
            <input type="tel" id="s-phone" required placeholder="+91 XXXXX XXXXX" />
          </div>
          <div class="form-group">
            <label for="s-type">Solvent / Spent Type *</label>
            <input type="text" id="s-type" required placeholder="e.g., Spent Acetone, Mix Solvent, Surplus IPA" />
          </div>
          <div class="form-group">
            <label for="s-qty">Approximate Quantity &amp; Packaging *</label>
            <input type="text" id="s-qty" required placeholder="e.g., 20 Drums / 5 MT / Tanker" />
          </div>
          <div class="form-group">
            <label for="s-location">Plant / Pickup Location *</label>
            <input type="text" id="s-location" required placeholder="City / MIDC / State" />
          </div>
          <div class="form-group">
            <label for="s-notes">Additional Details (Purity / Moisture / Notes)</label>
            <textarea id="s-notes" rows="2" placeholder="Optional sample availability or composition notes"></textarea>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;">
            Send Sell Offer on WhatsApp &#8599;
          </button>
        </form>
      `);

      document.getElementById('sell-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('s-name').value.trim();
        const phone = document.getElementById('s-phone').value.trim();
        const type = document.getElementById('s-type').value.trim();
        const qty = document.getElementById('s-qty').value.trim();
        const loc = document.getElementById('s-location').value.trim();
        const notes = document.getElementById('s-notes').value.trim();

        const lines = [
          'Hello Nilesh ChemXpert Trading Company,',
          '',
          '*Sell Chemical / Spent Solvent Offer*',
          `*Name / Company:* ${name}`,
          `*Mobile:* ${phone}`,
          `*Solvent / Spent Type:* ${type}`,
          `*Quantity & Packaging:* ${qty}`,
          `*Pickup Location:* ${loc}`,
          notes ? `*Additional Notes:* ${notes}` : null
        ].filter(Boolean);

        window.open(`https://wa.me/919762143726?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer');
        closeModal();
      });
    });
  }

  const pageEnquiryForm = document.getElementById('page-enquiry-form');
  if (pageEnquiryForm) {
    pageEnquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('f-name').value.trim();
      const company = document.getElementById('f-company').value.trim();
      const mobile = document.getElementById('f-mobile').value.trim();
      const email = document.getElementById('f-email').value.trim();
      const product = document.getElementById('f-product').value;
      const qty = document.getElementById('f-qty').value.trim();
      const location = document.getElementById('f-location').value.trim();
      const specs = document.getElementById('f-specs').value.trim();

      const lines = [
        'Hello Nilesh ChemXpert Trading Company,',
        '',
        '*Product Enquiry*',
        `*Name:* ${name}`,
        company ? `*Company:* ${company}` : null,
        `*Mobile:* ${mobile}`,
        email ? `*Email:* ${email}` : null,
        `*Product Required:* ${product}`,
        qty ? `*Required Quantity:* ${qty}` : null,
        location ? `*Delivery Location:* ${location}` : null,
        specs ? `*Specifications / Requirement:* ${specs}` : null
      ].filter(Boolean);

      window.open(
        `https://wa.me/919762143726?text=${encodeURIComponent(lines.join('\n'))}`,
        '_blank',
        'noopener,noreferrer'
      );
    });
  }
});
