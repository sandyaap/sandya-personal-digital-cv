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
      title: 'Alat Pendeteksi Angin Kencang dengan Notifikasi Whatsapp dan Website',
      image: 'assets/projects/anginkencang.jpg',
      imageAlt: 'Dokumentasi proyek alat pendeteksi angin kencang IoT',
      highlights: [
        'Sensor kecepatan angin terintegrasi dengan sistem peringatan dini',
        'Integrasi bot Whatsapp dan dashboard website pemantauan real-time'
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
      credentialId: null,
      images: [
        {
          src: 'assets/certificates/Enterprise Networking, Security, and Automation.jpg',
          caption: 'Sertifikat CCNA: Enterprise Networking, Security, and Automation – Cisco Networking Academy (2026).'
        }
      ]
    },
    'cert-2': {
      issuer: 'BNSP (Badan Nasional Sertifikasi Profesi)',
      year: '2025',
      title: 'Certified RF Engineer',
      description: 'Sertifikasi kompetensi nasional resmi dari BNSP untuk kualifikasi Radio Frequency (RF) Engineer.',
      credentialUrl: null,
      credentialId: '61200 2153 0002429 2025',
      images: [
        {
          src: 'assets/certificates/rfengineerbnsp1.jpg',
          caption: 'Halaman depan sertifikat BNSP Certified RF Engineer (2025).'
        },
        {
          src: 'assets/certificates/rfengineerbnsp2.jpg',
          caption: 'Halaman belakang daftar unit kompetensi BNSP Certified RF Engineer.'
        }
      ]
    },
    'cert-3': {
      issuer: 'VSGA · Digital Talent Scholarship · KOMDIGI',
      year: '2025',
      title: 'RF Engineer Training',
      description: 'Pelatihan intensif Vocational School Graduate Academy (VSGA) Kementerian Komunikasi dan Digital meliputi drive test 2G/3G/4G, TEMS Investigation, Atoll, G-NetTrack, dan optimasi fisik antena.',
      credentialUrl: null,
      credentialId: '193107501110-7',
      images: [
        {
          src: 'assets/certificates/Radio Frequency Engineer Vocational School Graduate Academy Digital Talent Scholarship 2025.jpg',
          caption: 'Sertifikat pelatihan RF Engineer VSGA DTS KOMDIGI (Halaman 1).'
        },
        {
          src: 'assets/certificates/Radio Frequency Engineer Vocational School Graduate Academy Digital Talent Scholarship 2025(2).jpg',
          caption: 'Lampiran materi & unit kompetensi RF Engineer VSGA DTS KOMDIGI (Halaman 2).'
        }
      ]
    },
    'cert-4': {
      issuer: 'Cisco Networking Academy',
      year: '2025',
      title: 'CCNA: Switching, Routing, and Wireless Essentials',
      description: 'Sertifikasi lanjutan mengenai konfigurasi VLAN, STP, inter-VLAN routing, keamanan switch, serta jaringan nirkabel (WLAN).',
      credentialUrl: 'https://www.credly.com/badges/1e3ac0ae-6624-4284-aecb-ef5aba1fd2d9/linked_in_profile',
      credentialId: null,
      images: [
        {
          src: 'assets/certificates/Switching, Routing, and Wireless Essentials.jpg',
          caption: 'Sertifikat CCNA: Switching, Routing, and Wireless Essentials – Cisco Networking Academy (2025).'
        }
      ]
    },
    'cert-5': {
      issuer: 'Digital Talent Scholarship',
      year: '2025',
      title: 'Mindset Digital (Micro Skill)',
      description: 'Sertifikasi micro-skill penguatan literasi digital, pola pikir adaptif teknologi, dan kolaborasi kerja modern.',
      credentialUrl: null,
      credentialId: '2299815850-6900',
      images: [
        {
          src: 'assets/certificates/Mindset Digital (Micro Skill).jpg',
          caption: 'Sertifikat Mindset Digital (Micro Skill) – Digital Talent Scholarship (2025).'
        }
      ]
    },
    'cert-6': {
      issuer: 'Cisco Networking Academy',
      year: '2024',
      title: 'Linux Unhatched',
      description: 'Pelatihan dasar administrasi sistem operasi Linux, perintah CLI esensial, manajemen file, dan hak akses.',
      credentialUrl: 'https://www.credly.com/badges/6d557901-f792-49e6-a38d-dd05c1f6f650/linked_in_profile',
      credentialId: null,
      images: [
        {
          src: 'assets/certificates/linuxunhatched.jpg',
          caption: 'Sertifikat Linux Unhatched – Cisco Networking Academy (2024).'
        }
      ]
    }
  };

  const EXPERIENCE_GALLERY = {
    'exp-1': {
      type: 'Industry Internship',
      period: 'Mar – Aug 2026',
      title: 'Technical Administration Intern – PT Internet Mulia Untuk Negeri (NEXA)',
      photos: [
        {
          src: 'assets/experience/magangnexa.jpg',
          caption: 'Dokumentasi kegiatan magang bersama tim teknis PT Internet Mulia Untuk Negeri (NEXA).'
        },
        {
          src: 'assets/experience/Sertifikatmagang.jpg',
          caption: 'Sertifikat Magang – PT Internet Mulia Untuk Negeri (NEXA).'
        }
      ]
    },
    'exp-2': {
      type: 'Vocational Training',
      period: 'Aug – Sep 2025',
      title: 'RF Engineer Training – VSGA, KOMDIGI & BNSP',
      photos: [
        {
          src: 'assets/experience/bnsp.jpg',
          caption: 'Dokumentasi pelatihan dan uji kompetensi sertifikasi RF Engineer (VSGA – BNSP).'
        }
      ]
    },
    'exp-3': {
      type: 'Campus Organization',
      period: 'May 2024 – Oct 2025',
      title: 'Deputy Head of Creative Division – PolinesTV',
      photos: [
        {
          src: 'assets/experience/wispus1.jpg',
          caption: 'Tim produksi PolinesTV pada Wisuda ke-54 Politeknik Negeri Semarang 2025.'
        },
        {
          src: 'assets/experience/wispus2.jpg',
          caption: 'Dokumentasi bersama kru siaran Wisuda ke-54 Politeknik Negeri Semarang 2025.'
        },
        {
          src: 'assets/experience/wispus3.jpg',
          caption: 'Bertugas sebagai operator switcher di ruang kendali siaran Wisuda ke-54 Polines 2025.'
        },
        {
          src: 'assets/experience/iiiex1.jpg',
          caption: 'Tim PolinesTV pada acara Indonesia International Invention Expo (IIIEX) 2025.'
        },
        {
          src: 'assets/experience/iiiex2.jpg',
          caption: 'Mengoperasikan grafis siaran (broadcast graphics) pada IIIEX 2025.'
        },
        {
          src: 'assets/experience/profilpolines1.jpg',
          caption: 'Bertugas sebagai operator kamera dalam pembuatan Video Profil Polines.'
        },
        {
          src: 'assets/experience/profilpolines2.jpg',
          caption: 'Koordinasi konsep dan produksi kreatif Video Profil Polines bersama tim.'
        },
        {
          src: 'assets/experience/diesnatalis1.jpg',
          caption: 'Dokumentasi tim PolinesTV pada Dies Natalis Politeknik Negeri Semarang 2024.'
        },
        {
          src: 'assets/experience/diesnatalis2.jpg',
          caption: 'Apresiasi dan dokumentasi kegiatan Dies Natalis & Electro Expo Polines 2024.'
        }
      ]
    }
  };

  /* ------------------------------------------------------------------------
     1. Toast Notification Helper
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  const toastMsgEl = document.getElementById('toast-message');
  let toastTimer = null;
  let toastHideTimer = null;

  function showToast(message) {
    if (!toastEl || !toastMsgEl) return;
    if (toastTimer) clearTimeout(toastTimer);
    if (toastHideTimer) clearTimeout(toastHideTimer);

    toastEl.classList.remove('is-leaving');
    toastMsgEl.textContent = message;
    toastEl.hidden = false;

    toastTimer = setTimeout(() => {
      toastEl.classList.add('is-leaving');
      toastHideTimer = setTimeout(() => {
        toastEl.hidden = true;
        toastEl.classList.remove('is-leaving');
      }, 220);
    }, 2600);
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

        let visibleIndex = 0;
        items.forEach((item) => {
          const categories = (item.getAttribute('data-category') || '').split(/\s+/);
          const matches = selected === 'all' || categories.includes(selected);
          item.classList.remove('is-filtering-in');
          item.classList.toggle('is-hidden', !matches);
          if (matches) {
            item.classList.add('is-visible');
            item.style.setProperty('--filter-delay', `${Math.min(visibleIndex * 45, 280)}ms`);
            void item.offsetWidth;
            item.classList.add('is-filtering-in');
            visibleIndex += 1;
          }
        });
      });
    });
  }

  setupFilterGroup('skills', '#skills-grid', '.skill-card');

  /* ------------------------------------------------------------------------
     4b. Projects 3D Curved Showcase Carousel + Category Filter
     ------------------------------------------------------------------------ */
  const projectsShowcase = document.getElementById('projects-showcase');
  const projectsTrack = document.getElementById('projects-grid');
  const projectsFilterBar = document.querySelector('[data-filter-group="projects"]');
  const carouselPrevBtn = document.getElementById('carousel-prev');
  const carouselNextBtn = document.getElementById('carousel-next');
  const carouselCounter = document.getElementById('carousel-counter');
  const carouselDotsWrap = document.getElementById('carousel-dots');
  const activeCaptionBox = document.getElementById('project-active-caption');
  const activeProjectTitle = document.getElementById('active-project-title');
  const activeProjectSub = document.getElementById('active-project-sub');
  const activeProjectInspect = document.getElementById('active-project-inspect');

  if (projectsTrack) {
    const allProjectCards = Array.from(projectsTrack.querySelectorAll('.project-card'));
    let visibleProjectCards = [...allProjectCards];
    let activeProjectIdx = 0;

    function getCarouselMetrics() {
      const vw = window.innerWidth;
      if (vw <= 640) {
        return { stepX: 225, outerX: 195, zCenter: 90, zNear: 35, zFar: 0 };
      }
      if (vw <= 1024) {
        return { stepX: 340, outerX: 290, zCenter: 105, zNear: 45, zFar: 0 };
      }
      return { stepX: 430, outerX: 375, zCenter: 120, zNear: 50, zFar: 0 };
    }

    function computeOffset(index, active, total) {
      let diff = index - active;
      if (total >= 4) {
        const half = Math.floor(total / 2);
        if (diff > half) diff -= total;
        if (diff < -half) diff += total;
      }
      return diff;
    }

    function renderCarouselDots() {
      if (!carouselDotsWrap) return;
      carouselDotsWrap.innerHTML = '';
      visibleProjectCards.forEach((card, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `carousel-dot${idx === activeProjectIdx ? ' is-active' : ''}`;
        dot.setAttribute('aria-label', `Tampilkan proyek ${idx + 1}`);
        dot.setAttribute('aria-selected', String(idx === activeProjectIdx));
        dot.addEventListener('click', () => {
          activeProjectIdx = idx;
          updateProjectCarousel(true);
        });
        carouselDotsWrap.appendChild(dot);
      });
    }

    function updateCaption(card, animateSwap) {
      if (!card) return;
      const projId = card.getAttribute('data-project-id');
      const data = PROJECTS_DATA[projId];
      if (!data) return;

      const applyText = () => {
        if (activeProjectTitle) activeProjectTitle.textContent = data.title;
        if (activeProjectSub) activeProjectSub.textContent = `${data.category} · ${data.year}`;
        if (activeProjectInspect) activeProjectInspect.setAttribute('data-open-project', projId);
      };

      if (animateSwap && activeCaptionBox) {
        activeCaptionBox.classList.add('is-swapping');
        window.setTimeout(() => {
          applyText();
          activeCaptionBox.classList.remove('is-swapping');
        }, 120);
      } else {
        applyText();
      }
    }

    function updateProjectCarousel(animateSwap = false) {
      const total = visibleProjectCards.length;
      const metrics = getCarouselMetrics();

      allProjectCards.forEach((card) => {
        const visiblePos = visibleProjectCards.indexOf(card);
        if (visiblePos === -1) {
          card.classList.add('is-hidden');
          card.classList.remove('is-center');
          card.style.opacity = '0';
          card.style.zIndex = '0';
          card.style.pointerEvents = 'none';
          return;
        }

        card.classList.remove('is-hidden');
        const offset = computeOffset(visiblePos, activeProjectIdx, total);
        const absOffset = Math.abs(offset);

        let transformStr = '';
        let opacity = 0;
        let zIndex = 1;
        let filterStr = 'none';
        let pointerEvents = 'none';

        if (offset === 0) {
          transformStr = `translate(-50%, -50%) translate3d(0px, 0px, ${metrics.zCenter}px) rotateY(0deg) scale(1)`;
          opacity = 1;
          zIndex = 20;
          pointerEvents = 'auto';
        } else if (absOffset === 1) {
          const tx = offset * metrics.stepX;
          const ry = offset * -28;
          transformStr = `translate(-50%, -50%) translate3d(${tx}px, 8px, ${metrics.zNear}px) rotateY(${ry}deg) scale(0.84)`;
          opacity = 0.82;
          zIndex = 12;
          filterStr = 'blur(0.4px)';
          pointerEvents = 'auto';
        } else if (absOffset === 2) {
          const tx = offset * metrics.outerX;
          const ry = offset * -44;
          transformStr = `translate(-50%, -50%) translate3d(${tx}px, 18px, ${metrics.zFar}px) rotateY(${ry}deg) scale(0.68)`;
          opacity = 0.42;
          zIndex = 6;
          filterStr = 'blur(1.3px)';
          pointerEvents = 'auto';
        } else {
          const dir = offset > 0 ? 1 : -1;
          transformStr = `translate(-50%, -50%) translate3d(${dir * metrics.outerX * 1.15}px, 24px, -60px) rotateY(${dir * -52}deg) scale(0.54)`;
          opacity = 0;
          zIndex = 1;
        }

        card.classList.toggle('is-center', offset === 0);
        card.style.setProperty('--carousel-transform', transformStr);
        card.style.transform = transformStr;
        card.style.opacity = String(opacity);
        card.style.zIndex = String(zIndex);
        card.style.filter = filterStr;
        card.style.pointerEvents = pointerEvents;
        card.setAttribute('aria-hidden', String(absOffset > 2));
      });

      if (carouselCounter) {
        const pad = (n) => String(n).padStart(2, '0');
        carouselCounter.textContent = `${pad(activeProjectIdx + 1)} / ${pad(total)}`;
      }

      if (carouselPrevBtn) carouselPrevBtn.disabled = total <= 1;
      if (carouselNextBtn) carouselNextBtn.disabled = total <= 1;

      if (carouselDotsWrap) {
        const dots = carouselDotsWrap.querySelectorAll('.carousel-dot');
        dots.forEach((dot, idx) => {
          dot.classList.toggle('is-active', idx === activeProjectIdx);
          dot.setAttribute('aria-selected', String(idx === activeProjectIdx));
        });
      }

      updateCaption(visibleProjectCards[activeProjectIdx], animateSwap);
    }

    function stepCarousel(delta) {
      const total = visibleProjectCards.length;
      if (total <= 1) return;
      activeProjectIdx = (activeProjectIdx + delta + total) % total;
      updateProjectCarousel(true);
    }

    if (carouselPrevBtn) {
      carouselPrevBtn.addEventListener('click', () => stepCarousel(-1));
    }

    if (carouselNextBtn) {
      carouselNextBtn.addEventListener('click', () => stepCarousel(1));
    }

    allProjectCards.forEach((card) => {
      card.addEventListener('click', (event) => {
        if (card.classList.contains('is-center')) return;
        const idx = visibleProjectCards.indexOf(card);
        if (idx !== -1) {
          event.stopPropagation();
          activeProjectIdx = idx;
          updateProjectCarousel(true);
        }
      });
    });

    if (projectsShowcase) {
      projectsShowcase.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          stepCarousel(-1);
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          stepCarousel(1);
        }
      });

      let dragStartX = null;
      projectsShowcase.addEventListener('pointerdown', (event) => {
        if (event.target.closest('button')) return;
        dragStartX = event.clientX;
      }, { passive: true });

      projectsShowcase.addEventListener('pointerup', (event) => {
        if (dragStartX === null) return;
        const deltaX = event.clientX - dragStartX;
        dragStartX = null;
        if (Math.abs(deltaX) > 45) {
          stepCarousel(deltaX < 0 ? 1 : -1);
        }
      }, { passive: true });
    }

    if (projectsFilterBar) {
      const filterTabs = projectsFilterBar.querySelectorAll('[data-filter]');
      filterTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
          const selected = tab.getAttribute('data-filter');

          filterTabs.forEach((btn) => {
            const active = btn === tab;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-selected', String(active));
          });

          visibleProjectCards = allProjectCards.filter((card) => {
            const cats = (card.getAttribute('data-category') || '').split(/\s+/);
            return selected === 'all' || cats.includes(selected);
          });

          activeProjectIdx = 0;
          renderCarouselDots();
          updateProjectCarousel(true);
        });
      });
    }

    window.addEventListener('resize', () => updateProjectCarousel(false), { passive: true });
    renderCarouselDots();
    updateProjectCarousel(false);
  }

  /* ------------------------------------------------------------------------
     5. Modal Preview (Projects & Certificates)
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('detail-modal');
  const modalScroll = document.getElementById('modal-scroll');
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
  let activeGalleryState = null;

  function openModal() {
    if (!modal) return;
    lastFocusedElement = document.activeElement;
    modal.hidden = false;
    if (modalScroll) {
      modalScroll.scrollTop = 0;
    }
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) {
      modalCloseBtn.focus();
    }
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    modal.classList.remove('modal-is-cert', 'modal-has-thumbs');
    activeGalleryState = null;
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  function openProjectModal(projectId) {
    const project = PROJECTS_DATA[projectId];
    if (!project) return;
    activeGalleryState = null;
    if (modal) modal.classList.remove('modal-is-cert', 'modal-has-thumbs');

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

  function renderModalGalleryFrame() {
    if (!activeGalleryState) return;
    const { items, index } = activeGalleryState;
    const item = items[index];
    if (!item) return;

    modalImage.src = item.src;
    modalImage.alt = item.caption;

    const captionEl = modalBody.querySelector('.modal-gallery-caption');
    if (captionEl) captionEl.textContent = item.caption;

    const thumbBtns = modalBody.querySelectorAll('.modal-thumb-item');
    thumbBtns.forEach((btn, i) => {
      btn.classList.toggle('is-active', i === index);
    });

    const counterEl = modalActions.querySelector('.modal-gallery-counter');
    if (counterEl) {
      const pad = (n) => String(n).padStart(2, '0');
      counterEl.textContent = `${pad(index + 1)} / ${pad(items.length)}`;
    }
  }

  function setupModalGallery(items, startIndex = 0, itemLabel = 'Foto') {
    if (!items || !items.length) return;
    const safeIndex = Math.max(0, Math.min(startIndex, items.length - 1));
    activeGalleryState = { items, index: safeIndex };
    if (modal) modal.classList.toggle('modal-has-thumbs', items.length > 1);

    modalVisualWrap.hidden = false;

    const caption = document.createElement('p');
    caption.className = 'modal-gallery-caption';
    modalBody.appendChild(caption);

    if (items.length > 1) {
      const strip = document.createElement('div');
      strip.className = 'modal-thumb-strip';
      items.forEach((entry, idx) => {
        const thumbBtn = document.createElement('button');
        thumbBtn.type = 'button';
        thumbBtn.className = 'modal-thumb-item';
        thumbBtn.setAttribute('aria-label', `${itemLabel} ${idx + 1}: ${entry.caption}`);
        const img = document.createElement('img');
        img.src = entry.src;
        img.alt = entry.caption;
        thumbBtn.appendChild(img);
        thumbBtn.addEventListener('click', () => {
          activeGalleryState.index = idx;
          renderModalGalleryFrame();
        });
        strip.appendChild(thumbBtn);
      });
      modalBody.appendChild(strip);

      const prevBtn = document.createElement('button');
      prevBtn.type = 'button';
      prevBtn.className = 'cert-btn cert-btn-ghost';
      prevBtn.textContent = '← Sebelumnya';
      prevBtn.addEventListener('click', () => {
        activeGalleryState.index = (activeGalleryState.index - 1 + items.length) % items.length;
        renderModalGalleryFrame();
      });

      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'cert-btn cert-btn-primary';
      nextBtn.textContent = 'Berikutnya →';
      nextBtn.addEventListener('click', () => {
        activeGalleryState.index = (activeGalleryState.index + 1) % items.length;
        renderModalGalleryFrame();
      });

      const counter = document.createElement('span');
      counter.className = 'modal-gallery-counter';

      modalActions.appendChild(prevBtn);
      modalActions.appendChild(nextBtn);
      modalActions.appendChild(counter);
    }

    renderModalGalleryFrame();
  }

  function openExperienceModal(expId, startIndex = 0) {
    const exp = EXPERIENCE_GALLERY[expId];
    if (!exp || !exp.photos.length) return;
    if (modal) modal.classList.remove('modal-is-cert', 'modal-has-thumbs');

    modalCategory.textContent = exp.type;
    modalYear.textContent = exp.period;
    modalTitle.textContent = exp.title;
    modalSubtitle.hidden = true;

    modalBody.innerHTML = '';
    modalActions.innerHTML = '';

    setupModalGallery(exp.photos, startIndex, 'Foto');
    openModal();
  }

  function openCertificateModal(certId) {
    const cert = CERTIFICATES_DATA[certId];
    if (!cert) return;
    activeGalleryState = null;
    if (modal) {
      modal.classList.add('modal-is-cert');
      modal.classList.remove('modal-has-thumbs');
    }

    modalCategory.textContent = cert.issuer;
    modalYear.textContent = cert.year;
    modalTitle.textContent = cert.title;
    modalSubtitle.hidden = false;
    modalSubtitle.textContent = cert.credentialId
      ? `Credential ID: ${cert.credentialId}`
      : 'Verified Digital Credential (Credly)';

    modalBody.innerHTML = '';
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

    if (cert.images && cert.images.length) {
      setupModalGallery(cert.images, 0, 'Halaman');
    } else {
      modalVisualWrap.hidden = true;
    }

    const desc = document.createElement('p');
    desc.textContent = cert.description;
    modalBody.appendChild(desc);

    openModal();
  }

  document.addEventListener('click', (event) => {
    const openProjTrigger = event.target.closest('[data-open-project]');
    if (openProjTrigger) {
      openProjectModal(openProjTrigger.getAttribute('data-open-project'));
      return;
    }

    const projectCard = event.target.closest('.project-card.is-center[data-project-id]');
    if (projectCard) {
      openProjectModal(projectCard.getAttribute('data-project-id'));
      return;
    }

    const openCertTrigger = event.target.closest('[data-open-cert]');
    if (openCertTrigger) {
      openCertificateModal(openCertTrigger.getAttribute('data-open-cert'));
      return;
    }

    const openExpTrigger = event.target.closest('[data-open-exp]');
    if (openExpTrigger) {
      const expId = openExpTrigger.getAttribute('data-open-exp');
      const idx = Number(openExpTrigger.getAttribute('data-exp-index') || 0);
      openExperienceModal(expId, idx);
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
      return;
    }

    if (activeGalleryState && activeGalleryState.items.length > 1 && modal && !modal.hidden) {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        const len = activeGalleryState.items.length;
        activeGalleryState.index = (activeGalleryState.index - 1 + len) % len;
        renderModalGalleryFrame();
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        const len = activeGalleryState.items.length;
        activeGalleryState.index = (activeGalleryState.index + 1) % len;
        renderModalGalleryFrame();
        return;
      }
    }

    if (event.key === 'Tab' && modal && !modal.hidden) {
      const focusable = modal.querySelectorAll(
        'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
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
     7. Scroll Reveal Animation (with Staggered Editorial Timing)
     ------------------------------------------------------------------------ */
  const staggerContainers = document.querySelectorAll(
    '.hero-content, .about-bento, .education-stack, .skills-grid, .timeline-list, .certificates-grid'
  );

  staggerContainers.forEach((container) => {
    const children = container.querySelectorAll('.reveal');
    children.forEach((el, index) => {
      el.style.setProperty('--reveal-delay', `${Math.min(index * 60, 320)}ms`);
    });
  });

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

  /* ------------------------------------------------------------------------
     8. Scroll Progress Bar
     ------------------------------------------------------------------------ */
  const scrollProgressEl = document.getElementById('scroll-progress');

  const scrollCueEl = document.getElementById('scroll-cue');

  function updateScrollProgress() {
    if (scrollCueEl) {
      scrollCueEl.classList.toggle('is-hidden', window.scrollY > 40);
    }
    if (!scrollProgressEl) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0;
    scrollProgressEl.style.transform = `scaleX(${progress})`;
  }

  if (scrollProgressEl) {
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    window.addEventListener('resize', updateScrollProgress, { passive: true });
    updateScrollProgress();
  }

  /* ------------------------------------------------------------------------
     9. Interactive Background Canvas (Telecom Nodes, Cursor Aura & RF Ripples)
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const bgCanvas = document.getElementById('bg-canvas');
  const cursorAura = document.getElementById('cursor-aura');

  if (bgCanvas && bgCanvas.getContext) {
    const ctx = bgCanvas.getContext('2d');
    const palette = [
      'rgba(56, 189, 248, 0.45)',  // Powder/Sky Blue
      'rgba(244, 114, 182, 0.42)', // Sakura Pink
      'rgba(167, 139, 250, 0.40)', // Periwinkle
      'rgba(125, 211, 252, 0.45)'  // Soft Ice Blue
    ];

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const nodes = [];
    const ripples = [];
    const pointer = { x: -9999, y: -9999, active: false };

    function resizeCanvas() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      bgCanvas.width = Math.floor(width * dpr);
      bgCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function initNodes() {
      nodes.length = 0;
      const count = width < 768 ? 18 : 34;
      for (let i = 0; i < count; i += 1) {
        const isSparkle = i % 5 === 0;
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.36,
          vy: (Math.random() - 0.5) * 0.36,
          r: isSparkle ? 4.2 + Math.random() * 2.2 : 2.2 + Math.random() * 2.6,
          color: palette[i % palette.length],
          isSparkle,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    function drawSparkle(x, y, size, color) {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, -size);
      ctx.quadraticCurveTo(0, 0, size, 0);
      ctx.quadraticCurveTo(0, 0, 0, size);
      ctx.quadraticCurveTo(0, 0, -size, 0);
      ctx.quadraticCurveTo(0, 0, 0, -size);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function drawFrame(time) {
      ctx.clearRect(0, 0, width, height);
      const maxLinkDist = width < 768 ? 110 : 145;

      // Update and draw network nodes
      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        if (!prefersReducedMotion) {
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < -10) n.x = width + 10;
          if (n.x > width + 10) n.x = -10;
          if (n.y < -10) n.y = height + 10;
          if (n.y > height + 10) n.y = -10;

          // Gentle interactive cursor attraction/nudge
          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 28 && dist < 170) {
              n.x += (dx / dist) * 0.22;
              n.y += (dy / dist) * 0.22;
            }
          }
        }

        // Draw links between nearby nodes
        for (let j = i + 1; j < nodes.length; j += 1) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxLinkDist) {
            const isDark = document.documentElement.dataset.theme === 'dark';
            const alpha = (1 - dist / maxLinkDist) * (isDark ? 0.22 : 0.18);
            ctx.strokeStyle = isDark
              ? `rgba(186, 230, 253, ${alpha.toFixed(3)})`
              : `rgba(100, 116, 139, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        // Draw interactive links from cursor to nearby nodes
        if (pointer.active) {
          const pdx = n.x - pointer.x;
          const pdy = n.y - pointer.y;
          const pdist = Math.hypot(pdx, pdy);
          if (pdist < 165) {
            const alpha = (1 - pdist / 165) * 0.28;
            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.15;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        const pulseScale = prefersReducedMotion ? 1 : 0.88 + 0.18 * Math.sin(time * 0.002 + n.phase);
        if (n.isSparkle) {
          drawSparkle(n.x, n.y, n.r * pulseScale, n.color);
        } else {
          ctx.fillStyle = n.color;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r * pulseScale, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Expanding RF click ripples
      for (let rIdx = ripples.length - 1; rIdx >= 0; rIdx -= 1) {
        const rp = ripples[rIdx];
        rp.radius += 2.6;
        rp.alpha *= 0.965;

        if (rp.alpha < 0.02) {
          ripples.splice(rIdx, 1);
          continue;
        }

        ctx.strokeStyle = `rgba(${rp.rgb}, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.stroke();

        if (rp.radius > 18) {
          ctx.strokeStyle = `rgba(${rp.rgbAlt}, ${(rp.alpha * 0.65).toFixed(3)})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.radius - 16, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      if (!prefersReducedMotion) {
        window.requestAnimationFrame(drawFrame);
      }
    }

    resizeCanvas();
    initNodes();

    if (prefersReducedMotion) {
      drawFrame(0);
    } else {
      window.requestAnimationFrame(drawFrame);
    }

    window.addEventListener('resize', () => {
      resizeCanvas();
      initNodes();
      if (prefersReducedMotion) drawFrame(0);
    });

    if (finePointer && !prefersReducedMotion) {
      window.addEventListener('pointermove', (event) => {
        pointer.x = event.clientX;
        pointer.y = event.clientY;
        pointer.active = true;
        if (cursorAura) {
          cursorAura.style.setProperty('--aura-x', `${event.clientX}px`);
          cursorAura.style.setProperty('--aura-y', `${event.clientY}px`);
          cursorAura.classList.add('is-active');
        }
      }, { passive: true });

      document.addEventListener('pointerleave', () => {
        pointer.active = false;
        if (cursorAura) cursorAura.classList.remove('is-active');
      });
    }

    if (!prefersReducedMotion) {
      window.addEventListener('pointerdown', (event) => {
        const useBlue = ripples.length % 2 === 0;
        ripples.push({
          x: event.clientX,
          y: event.clientY,
          radius: 6,
          alpha: 0.55,
          rgb: useBlue ? '56, 189, 248' : '244, 114, 182',
          rgbAlt: useBlue ? '244, 114, 182' : '167, 139, 250'
        });
        if (ripples.length > 6) {
          ripples.shift();
        }
      }, { passive: true });
    }
  }

  /* ------------------------------------------------------------------------
     10. Interactive Card 3D Tilt, Inner Spotlight & Hero Sparkle Parallax
     ------------------------------------------------------------------------ */
  if (finePointer && !prefersReducedMotion) {
    const interactiveCards = document.querySelectorAll('.bento-card:not(.project-card), .edu-card, .timeline-card');
    interactiveCards.forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const relX = (event.clientX - rect.left) / rect.width;
        const relY = (event.clientY - rect.top) / rect.height;
        const rotateY = (relX - 0.5) * 5;
        const rotateX = (0.5 - relY) * 5;

        card.classList.add('is-tilting');
        card.style.setProperty('--tilt-x', `${rotateX.toFixed(2)}deg`);
        card.style.setProperty('--tilt-y', `${rotateY.toFixed(2)}deg`);
        card.style.setProperty('--spot-x', `${(relX * 100).toFixed(1)}%`);
        card.style.setProperty('--spot-y', `${(relY * 100).toFixed(1)}%`);
      });

      card.addEventListener('pointerleave', () => {
        card.classList.remove('is-tilting');
        card.style.removeProperty('--tilt-x');
        card.style.removeProperty('--tilt-y');
      });
    });

    const heroSection = document.querySelector('.hero-section');
    const heroSparkles = document.querySelectorAll('.hero-section .sparkle');
    if (heroSection && heroSparkles.length > 0) {
      heroSection.addEventListener('pointermove', (event) => {
        const rect = heroSection.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / rect.width - 0.5;
        const ny = (event.clientY - rect.top) / rect.height - 0.5;
        heroSparkles.forEach((sp, idx) => {
          const factor = (idx + 1) * 9;
          sp.style.setProperty('--px', `${(nx * factor).toFixed(1)}px`);
          sp.style.setProperty('--py', `${(ny * factor).toFixed(1)}px`);
        });
      }, { passive: true });

      heroSection.addEventListener('pointerleave', () => {
        heroSparkles.forEach((sp) => {
          sp.style.setProperty('--px', '0px');
          sp.style.setProperty('--py', '0px');
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     11. Aesthetic Page-to-Page Section Transitions
     ------------------------------------------------------------------------ */
  const pageVeil = document.getElementById('page-transition-veil');
  const allSections = document.querySelectorAll('main > section');
  const heroProfile = document.getElementById('profile');

  if (heroProfile) {
    heroProfile.classList.add('is-active-page');
  }

  if ('IntersectionObserver' in window && allSections.length > 0) {
    const pageFocusObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-active-page');
          } else {
            const rect = entry.boundingClientRect;
            if (rect.bottom < 0 || rect.top > window.innerHeight) {
              entry.target.classList.remove('is-active-page');
            }
          }
        });
      },
      {
        threshold: 0.06,
        rootMargin: '40px 0px 40px 0px'
      }
    );

    allSections.forEach((sec) => pageFocusObserver.observe(sec));
  } else {
    allSections.forEach((sec) => sec.classList.add('is-active-page'));
  }

  let activeScrollAnimId = null;

  function cancelSmoothScroll() {
    if (activeScrollAnimId !== null) {
      window.cancelAnimationFrame(activeScrollAnimId);
      activeScrollAnimId = null;
      document.documentElement.style.scrollBehavior = '';
    }
  }

  window.addEventListener('wheel', cancelSmoothScroll, { passive: true });
  window.addEventListener('touchstart', cancelSmoothScroll, { passive: true });

  function easeInOutCubic(t) {
    return t < 0.5
      ? 4 * t * t * t
      : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function triggerVeilSweep() {
    if (!pageVeil || prefersReducedMotion) return;
    pageVeil.classList.remove('is-transitioning');
    void pageVeil.offsetWidth;
    pageVeil.classList.add('is-transitioning');
  }

  function triggerSectionEnter(targetEl, goingDown) {
    if (!targetEl || targetEl.tagName !== 'SECTION') return;
    targetEl.classList.add('is-active-page');

    targetEl.querySelectorAll('.reveal').forEach((el) => {
      el.classList.add('is-visible');
    });

    if (prefersReducedMotion) return;

    targetEl.classList.remove('is-page-entering');
    targetEl.style.setProperty('--enter-y', goingDown ? '28px' : '-24px');
    void targetEl.offsetWidth;
    targetEl.classList.add('is-page-entering');
  }

  function transitionToTarget(targetEl) {
    const startY = window.scrollY;
    const targetRect = targetEl.getBoundingClientRect();
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const destY = Math.min(Math.max(0, startY + targetRect.top), maxScroll);
    const distance = destY - startY;
    const goingDown = distance >= 0;

    if (targetEl.id) {
      setActiveNav(targetEl.id === 'top' ? 'profile' : targetEl.id);
    }

    if (prefersReducedMotion || Math.abs(distance) < 4) {
      window.scrollTo(0, destY);
      triggerSectionEnter(targetEl, goingDown);
      return;
    }

    cancelSmoothScroll();
    triggerVeilSweep();
    triggerSectionEnter(targetEl, goingDown);

    const duration = Math.min(760, Math.max(460, Math.abs(distance) * 0.36));
    const startTime = performance.now();
    document.documentElement.style.scrollBehavior = 'auto';

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeInOutCubic(progress);
      window.scrollTo(0, startY + distance * eased);

      if (progress < 1) {
        activeScrollAnimId = window.requestAnimationFrame(step);
      } else {
        activeScrollAnimId = null;
        document.documentElement.style.scrollBehavior = '';
      }
    }

    activeScrollAnimId = window.requestAnimationFrame(step);
  }

  document.addEventListener('click', (event) => {
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor) return;

    const href = anchor.getAttribute('href');
    if (!href || href === '#') return;

    const targetId = href.slice(1);
    const targetEl = targetId === 'top'
      ? document.getElementById('profile')
      : document.getElementById(targetId);

    if (!targetEl) return;

    event.preventDefault();
    closeMobileMenu();
    transitionToTarget(targetEl);

    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', href === '#top' ? '#profile' : href);
    }
  });

  /* ------------------------------------------------------------------------
     12. Light & Dark Theme Switcher (Default: Light Mode on Open)
     ------------------------------------------------------------------------ */
  const themeToggleBtn = document.getElementById('theme-toggle');

  function applyTheme(theme, announce = false) {
    const isDark = theme === 'dark';
    document.documentElement.dataset.theme = theme;

    if (themeToggleBtn) {
      themeToggleBtn.setAttribute('aria-pressed', String(isDark));
      themeToggleBtn.setAttribute(
        'aria-label',
        isDark ? 'Aktifkan tema terang' : 'Aktifkan tema gelap'
      );
    }

    if (announce) {
      showToast(isDark ? 'Tema gelap diaktifkan' : 'Tema terang diaktifkan');
    }
  }

  applyTheme('light', false);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next, true);
    });
  }
})();
