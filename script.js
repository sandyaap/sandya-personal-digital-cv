/* ==========================================================================
   Personal Digital CV — Sandya Ayu Paramita
   Interactive Vanilla JavaScript (Zero Dependencies / No Backend)
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     Data Store: Projects & Certificates (Easy to customize)
     Ganti nilai `image`, `description`, dan `repoUrl` di bawah ini sesuai
     dokumentasi proyek asli Anda.
     ------------------------------------------------------------------------ */
  const PROJECTS_DATA = {
    'proj-1': {
      category: 'Networking & Server',
      year: '2026',
      title: 'Tugas Besar Perancangan Jaringan Komputer : Gedung Sekolah B, Lab Timur, dan Lab Barat, Kampus Politeknik Negeri Semarang',
      image: 'assets/projects/rancangjarkom.jpg',
      imageAlt: 'Dokumentasi perancangan jaringan komputer Politeknik Negeri Semarang',
      highlights: [
        'Ruang lingkup: Gedung Sekolah B, Lab Timur, dan Lab Barat Polines',
        'Fokus: Desain topologi, segmentasi VLAN, pengalamatan IP/Subnetting, dan routing'
      ]
    },
    'proj-2': {
      category: 'IoT & Embedded',
      year: '2026',
      title: 'Alat Pendeteksi Angin Kencang dengan Notifikasi Telegram dan Website',
      image: 'assets/projects/anginkencang.jpg',
      imageAlt: 'Dokumentasi proyek alat pendeteksi angin kencang IoT',
      highlights: [
        'Sensor kecepatan angin terintegrasi dengan sistem peringatan dini',
        'Integrasi bot Telegram dan dashboard website pemantauan real-time'
      ]
    },
    'proj-3': {
      category: 'RF & Electronics',
      year: '2025',
      title: 'Pembuatan Antena Mikrostrip Rectangular Patch 1×1 untuk Frekuensi 2,4 GHz',
      image: 'assets/projects/antena.jpg',
      imageAlt: 'Dokumentasi antena mikrostrip rectangular patch 2,4 GHz',
      highlights: [
        'Frekuensi kerja target: 2,4 GHz (ISM Band / Wi-Fi)',
        'Meliputi perancangan dimensi patch, simulasi parameter S11/VSWR, fabrikasi, dan pengukuran'
      ]
    },
    'proj-4': {
      category: 'Web Development',
      year: '2025',
      title: 'Pembuatan Website Manajemen Air (MAWAR)',
      image: 'assets/projects/mawar.jpg',
      imageAlt: 'Tampilan website Manajemen Air (MAWAR)',
      highlights: [
        'Aplikasi web untuk pencatatan dan manajemen penggunaan/distribusi air',
        'Dibangun dengan teknologi web front-end & back-end berbasis database'
      ]
    },
    'proj-5': {
      category: 'Networking & Server',
      year: '2024',
      title: 'Pembangunan Server Berbasis Linux Debian dengan Layanan Web Server, FTP, dan DNS',
      image: 'assets/projects/bangunserver.jpg',
      imageAlt: 'Dokumentasi konfigurasi server Linux Debian',
      highlights: [
        'Sistem operasi: Linux Debian',
        'Layanan terpasang: Web Server, File Transfer Protocol (FTP), dan Domain Name System (DNS)'
      ]
    },
    'proj-6': {
      category: 'IoT & Embedded',
      year: '2024',
      title: 'Deteksi Hujan Menggunakan Arduino, Rain Sensor, Buzzer, LED, dan LCD',
      image: 'assets/projects/deteksihujan.jpg',
      imageAlt: 'Rangkaian deteksi hujan berbasis Arduino',
      highlights: [
        'Mikrokontroler: Arduino dengan modul Rain Sensor',
        'Indikator output: Buzzer alarm, LED status, dan tampilan informasi pada LCD'
      ]
    },
    'proj-7': {
      category: 'IoT & Embedded',
      year: '2024',
      title: 'Smart Lamp',
      image: 'assets/projects/smartlamp.jpg',
      imageAlt: 'Dokumentasi proyek Smart Lamp',
      highlights: [
        'Sistem kendali pencahayaan pintar berbasis otomasi / IoT',
        'Fokus pada efisiensi penggunaan energi dan kemudahan kontrol'
      ]
    },
    'proj-8': {
      category: 'RF & Electronics',
      year: '2023',
      title: 'Power Supply Variable Switching 0–50 V',
      image: 'assets/projects/powersupply.jpg',
      imageAlt: 'Dokumentasi Power Supply Variable Switching 0-50 V',
      highlights: [
        'Rentang tegangan keluaran variabel: 0–50 V DC',
        'Perancangan rangkaian switching regulator untuk kebutuhan pengujian elektronika'
      ]
    }
  };

  const CERTIFICATES_DATA = {
    'cert-1': {
      issuer: 'Cisco Networking Academy',
      year: '2026',
      title: 'CCNA: Enterprise Networking, Security, and Automation',
      description: 'Sertifikasi kompetensi jaringan tingkat enterprise yang mencakup konfigurasi OSPF, keamanan jaringan, WAN, serta pengenalan otomasi jaringan.',
      credentialUrl: 'https://www.credly.com/badges/6d557901-f792-49e6-a38d-dd05c1f6f650/linked_in_profile',
      credentialId: null
    },
    'cert-2': {
      issuer: 'BNSP (Badan Nasional Sertifikasi Profesi)',
      year: '2025',
      title: 'Certified RF Engineer',
      description: 'Sertifikasi kompetensi nasional resmi dari BNSP untuk kualifikasi Radio Frequency (RF) Engineer.',
      credentialUrl: null,
      credentialId: '61200 2153 0002429 2025'
    },
    'cert-3': {
      issuer: 'VSGA · Digital Talent Scholarship · KOMDIGI',
      year: '2025',
      title: 'RF Engineer Training',
      description: 'Pelatihan intensif Vocational School Graduate Academy (VSGA) Kementerian Komunikasi dan Digital meliputi drive test 2G/3G/4G, TEMS Investigation, Atoll, G-NetTrack, dan optimasi fisik antena.',
      credentialUrl: null,
      credentialId: '193107501110-7'
    },
    'cert-4': {
      issuer: 'Cisco Networking Academy',
      year: '2025',
      title: 'CCNA: Switching, Routing, and Wireless Essentials',
      description: 'Sertifikasi lanjutan mengenai konfigurasi VLAN, STP, inter-VLAN routing, keamanan switch, serta jaringan nirkabel (WLAN).',
      credentialUrl: 'https://www.credly.com/badges/1e3ac0ae-6624-4284-aecb-ef5aba1fd2d9/linked_in_profile',
      credentialId: null
    },
    'cert-5': {
      issuer: 'Cisco Networking Academy',
      year: '2024',
      title: 'Linux Unhatched',
      description: 'Pelatihan dasar administrasi sistem operasi Linux, perintah CLI esensial, manajemen file, dan hak akses.',
      credentialUrl: 'https://www.credly.com/badges/6d557901-f792-49e6-a38d-dd05c1f6f650/linked_in_profile',
      credentialId: null
    },
    'cert-6': {
      issuer: 'Digital Talent Scholarship',
      year: '2024/2025',
      title: 'Mindset Digital (Micro Skill)',
      description: 'Sertifikasi micro-skill penguatan literasi digital, pola pikir adaptif teknologi, dan kolaborasi kerja modern.',
      credentialUrl: null,
      credentialId: '2299815850-6900'
    }
  };

  /* ------------------------------------------------------------------------
     1. Toast Notification Helper
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  const toastMsgEl = document.getElementById('toast-message');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl || !toastMsgEl) return;
    toastMsgEl.textContent = message;
    toastEl.hidden = false;

    if (toastTimer) {
      clearTimeout(toastTimer);
    }
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  /* ------------------------------------------------------------------------
     2. Copy-to-Clipboard (Email & Credential IDs)
     ------------------------------------------------------------------------ */
  async function copyText(text, label) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const helper = document.createElement('textarea');
        helper.value = text;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      showToast(`${label} berhasil disalin: ${text}`);
    } catch {
      showToast(`Gagal menyalin ${label}. Silakan salin manual.`);
    }
  }

  document.addEventListener('click', (event) => {
    const copyBtn = event.target.closest('[data-copy]');
    if (!copyBtn) return;

    const value = copyBtn.getAttribute('data-copy');
    const label = copyBtn.getAttribute('data-copy-label') || 'Teks';
    if (value) {
      copyText(value, label);
    }
  });

  /* ------------------------------------------------------------------------
     3. Floating Pill Navbar: Scroll State, ScrollSpy, & Mobile Drawer
     ------------------------------------------------------------------------ */
  const navPill = document.querySelector('.nav-pill');
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const allNavLinks = document.querySelectorAll('.nav-link, .mobile-link');
  const trackedSections = document.querySelectorAll('main section[id]');

  function setActiveNav(sectionId) {
    allNavLinks.forEach((link) => {
      const isMatch = link.getAttribute('data-section') === sectionId;
      link.classList.toggle('active', isMatch);
    });
  }

  function closeMobileMenu() {
    if (!navToggle || !mobileMenu) return;
    navToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.hidden = true;
  }

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isExpanded));
      mobileMenu.hidden = isExpanded;
    });

    mobileMenu.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        closeMobileMenu();
      }
    });

    document.addEventListener('click', (event) => {
      if (!mobileMenu.hidden && !event.target.closest('.site-header')) {
        closeMobileMenu();
      }
    });
  }

  window.addEventListener('scroll', () => {
    if (navPill) {
      navPill.classList.toggle('is-scrolled', window.scrollY > 24);
    }
  }, { passive: true });

  if ('IntersectionObserver' in window && trackedSections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-32% 0px -55% 0px',
        threshold: 0
      }
    );

    trackedSections.forEach((section) => sectionObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     4. Category Filter Tabs (Skills & Projects)
     ------------------------------------------------------------------------ */
  function setupFilterGroup(groupName, gridSelector, itemSelector) {
    const bar = document.querySelector(`[data-filter-group="${groupName}"]`);
    const grid = document.querySelector(gridSelector);
    if (!bar || !grid) return;

    const tabs = bar.querySelectorAll('[data-filter]');
    const items = grid.querySelectorAll(itemSelector);

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const selected = tab.getAttribute('data-filter');

        tabs.forEach((btn) => {
          const active = btn === tab;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', String(active));
        });

        items.forEach((item) => {
          const categories = (item.getAttribute('data-category') || '').split(/\s+/);
          const matches = selected === 'all' || categories.includes(selected);
          item.classList.toggle('is-hidden', !matches);
          if (matches) {
            item.classList.add('is-visible');
          }
        });
      });
    });
  }

  setupFilterGroup('skills', '#skills-grid', '.skill-card');
  setupFilterGroup('projects', '#projects-grid', '.project-card');

  /* ------------------------------------------------------------------------
     5. Modal Preview (Projects & Certificates)
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('detail-modal');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalCategory = document.getElementById('modal-category');
  const modalYear = document.getElementById('modal-year');
  const modalTitle = document.getElementById('modal-title');
  const modalSubtitle = document.getElementById('modal-subtitle');
  const modalVisualWrap = document.getElementById('modal-visual-wrap');
  const modalImage = document.getElementById('modal-image');
  const modalBody = document.getElementById('modal-body');
  const modalActions = document.getElementById('modal-actions');

  let lastFocusedElement = null;

  function openModal() {
    if (!modal) return;
    lastFocusedElement = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) {
      modalCloseBtn.focus();
    }
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  function openProjectModal(projectId) {
    const project = PROJECTS_DATA[projectId];
    if (!project) return;

    modalCategory.textContent = project.category;
    modalYear.textContent = project.year;
    modalTitle.textContent = project.title;
    modalSubtitle.hidden = true;

    modalVisualWrap.hidden = false;
    modalImage.src = project.image;
    modalImage.alt = project.imageAlt;

    modalBody.innerHTML = '';

    const list = document.createElement('ul');
    list.className = 'timeline-bullets';
    project.highlights.forEach((point) => {
      const li = document.createElement('li');
      li.textContent = point;
      list.appendChild(li);
    });
    modalBody.appendChild(list);

    modalActions.innerHTML = '';

    openModal();
  }

  function openCertificateModal(certId) {
    const cert = CERTIFICATES_DATA[certId];
    if (!cert) return;

    modalCategory.textContent = cert.issuer;
    modalYear.textContent = cert.year;
    modalTitle.textContent = cert.title;
    modalSubtitle.hidden = false;
    modalSubtitle.textContent = cert.credentialId
      ? `Credential ID: ${cert.credentialId}`
      : 'Verified Digital Credential (Credly)';

    modalVisualWrap.hidden = true;
    modalBody.innerHTML = '';

    const desc = document.createElement('p');
    desc.textContent = cert.description;
    modalBody.appendChild(desc);

    modalActions.innerHTML = '';
    if (cert.credentialUrl) {
      const link = document.createElement('a');
      link.href = cert.credentialUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.className = 'cert-btn cert-btn-primary';
      link.textContent = 'Verify Badge on Credly ↗';
      modalActions.appendChild(link);
    }

    if (cert.credentialId) {
      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'cert-btn cert-btn-primary';
      copyBtn.textContent = 'Copy Credential ID';
      copyBtn.addEventListener('click', () => copyText(cert.credentialId, 'Credential ID'));
      modalActions.appendChild(copyBtn);
    }

    openModal();
  }

  document.addEventListener('click', (event) => {
    const openProjTrigger = event.target.closest('[data-open-project]');
    if (openProjTrigger) {
      openProjectModal(openProjTrigger.getAttribute('data-open-project'));
      return;
    }

    const projectCard = event.target.closest('.project-card[data-project-id]');
    if (projectCard) {
      openProjectModal(projectCard.getAttribute('data-project-id'));
      return;
    }

    const openCertTrigger = event.target.closest('[data-open-cert]');
    if (openCertTrigger) {
      openCertificateModal(openCertTrigger.getAttribute('data-open-cert'));
    }
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeModal();
      closeMobileMenu();
    }
  });

  /* ------------------------------------------------------------------------
     6. Contact Form Validation & Client-Side Mailto Composition
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');
  const feedbackBox = document.getElementById('form-feedback');

  if (contactForm) {
    const fields = {
      name: document.getElementById('sender-name'),
      email: document.getElementById('sender-email'),
      subject: document.getElementById('sender-subject'),
      message: document.getElementById('sender-message')
    };

    const errors = {
      name: document.getElementById('error-name'),
      email: document.getElementById('error-email'),
      subject: document.getElementById('error-subject'),
      message: document.getElementById('error-message')
    };

    function setFieldError(key, message) {
      if (errors[key]) errors[key].textContent = message;
      if (fields[key]) fields[key].classList.toggle('is-invalid', Boolean(message));
    }

    function validateForm() {
      let valid = true;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!fields.name.value.trim() || fields.name.value.trim().length < 2) {
        setFieldError('name', 'Mohon masukkan nama Anda (minimal 2 karakter).');
        valid = false;
      } else {
        setFieldError('name', '');
      }

      if (!emailRegex.test(fields.email.value.trim())) {
        setFieldError('email', 'Mohon masukkan alamat email yang valid.');
        valid = false;
      } else {
        setFieldError('email', '');
      }

      if (!fields.subject.value.trim() || fields.subject.value.trim().length < 3) {
        setFieldError('subject', 'Mohon isi subjek pesan.');
        valid = false;
      } else {
        setFieldError('subject', '');
      }

      if (!fields.message.value.trim() || fields.message.value.trim().length < 10) {
        setFieldError('message', 'Pesan minimal 10 karakter.');
        valid = false;
      } else {
        setFieldError('message', '');
      }

      return valid;
    }

    Object.keys(fields).forEach((key) => {
      fields[key].addEventListener('input', () => {
        if (fields[key].classList.contains('is-invalid')) {
          validateForm();
        }
      });
    });

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!validateForm()) {
        showToast('Periksa kembali kolom yang masih perlu dilengkapi.');
        return;
      }

      const name = fields.name.value.trim();
      const email = fields.email.value.trim();
      const subject = fields.subject.value.trim();
      const message = fields.message.value.trim();

      const mailtoBody = `Halo Sandya,\n\nNama: ${name}\nEmail: ${email}\n\n${message}`;
      const mailtoHref = `mailto:sandyaayu2005@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;

      if (feedbackBox) {
        feedbackBox.hidden = false;
        feedbackBox.innerHTML = '';
        const text = document.createElement('span');
        text.textContent = `Terima kasih, ${name}! Pesan Anda siap dikirim melalui aplikasi email ke sandyaayu2005@gmail.com. `;
        const link = document.createElement('a');
        link.href = mailtoHref;
        link.textContent = 'Buka Aplikasi Email →';
        link.style.textDecoration = 'underline';
        feedbackBox.appendChild(text);
        feedbackBox.appendChild(link);
      }

      showToast('Pesan tervalidasi! Membuka aplikasi email...');
      window.location.href = mailtoHref;
    });
  }

  /* ------------------------------------------------------------------------
     7. Scroll Reveal Animation
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('.reveal');

  function revealAboveOrInView() {
    const viewBottom = window.innerHeight + 60;
    revealElements.forEach((el) => {
      if (el.classList.contains('is-visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= viewBottom) {
        el.classList.add('is-visible');
      }
    });
  }

  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px 40px 0px' }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
    window.addEventListener('scroll', revealAboveOrInView, { passive: true });
    revealAboveOrInView();
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }
})();
