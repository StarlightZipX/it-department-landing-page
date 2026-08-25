/**
 * Main JavaScript for IT Department Landing Page
 * Features: Mobile Navigation, Tab Filters, Form Submissions, Ticket Tracking, FAQs, Search Modal & Animations
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initSystemFilters();
  initHelpdeskTabs();
  initHelpdeskForm();
  initTicketTracker();
  initFaqAccordion();
  initQuickSearch();
  initBackToTop();
  initStatsCounter();
  initSmoothScroll();
});

/* ==========================================================================
   1. NAVBAR & MOBILE DRAWER
   ========================================================================== */
function initNavbar() {
  const header = document.querySelector('.header-main');
  const mobileToggle = document.querySelector('.mobile-nav-toggle');
  const mobileDrawer = document.querySelector('.mobile-drawer');
  const drawerCloseBtn = document.querySelector('.drawer-close-btn');
  const backdrop = document.querySelector('.drawer-backdrop');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  // Scroll Header Glass Effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Active Nav Indicator on Scroll
    let currentSectionId = '';
    const scrollPosition = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  // Open Mobile Drawer
  const openDrawer = () => {
    mobileDrawer.classList.add('active');
    backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  // Close Mobile Drawer
  const closeDrawer = () => {
    mobileDrawer.classList.remove('active');
    backdrop.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (mobileToggle) mobileToggle.addEventListener('click', openDrawer);
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);

  // Close drawer on link click
  mobileLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });
}

/* ==========================================================================
   2. INTERNAL SYSTEMS FILTER TABS
   ========================================================================== */
function initSystemFilters() {
  const filterBtns = document.querySelectorAll('.portal-filter-tabs .filter-btn');
  const portalCards = document.querySelectorAll('.portal-card');

  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      portalCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.4s ease';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   3. HELPDESK TABS TOGGLE (New Ticket vs Track Ticket)
   ========================================================================== */
function initHelpdeskTabs() {
  const tabBtns = document.querySelectorAll('.helpdesk-tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-tab');

      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPane = document.getElementById(targetId);
      if (targetPane) {
        targetPane.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   4. HELPDESK FORM SUBMISSION & TICKET GENERATOR
   ========================================================================== */
function initHelpdeskForm() {
  const form = document.getElementById('itTicketForm');
  const successModal = document.getElementById('ticketSuccessModal');
  const modalCloseBtn = document.getElementById('closeModalBtn');
  const modalTicketId = document.getElementById('modalTicketId');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('requesterName').value.trim();
    const email = document.getElementById('requesterEmail').value.trim();
    const category = document.getElementById('serviceCategory').value;
    const priority = document.getElementById('servicePriority').value;
    const title = document.getElementById('ticketTitle').value.trim();
    const detail = document.getElementById('ticketDetail').value.trim();

    if (!name || !email || !category || !title || !detail) {
      showToast('กรุณากรอกข้อมูลในช่องที่มีเครื่องหมายดอกจัน (*) ให้ครบถ้วน', 'warning');
      return;
    }

    // Generate random Ticket Number (e.g. IT-2026-7842)
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newTicketId = `IT-2026-${randomNum}`;

    // Store in mock database (localStorage for persistence during session)
    const newTicketData = {
      id: newTicketId,
      name,
      email,
      category,
      priority,
      title,
      detail,
      status: 'รับเรื่องแล้ว (Assigned)',
      date: new Date().toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
    };

    const savedTickets = JSON.parse(localStorage.getItem('it_mock_tickets') || '[]');
    savedTickets.unshift(newTicketData);
    localStorage.setItem('it_mock_tickets', JSON.stringify(savedTickets));

    // Show Confirmation Modal
    if (modalTicketId) modalTicketId.textContent = newTicketId;
    if (successModal) successModal.classList.add('active');

    // Auto-fill track input
    const trackInput = document.getElementById('trackTicketInput');
    if (trackInput) trackInput.value = newTicketId;

    form.reset();
    showToast(`ส่งคำขอสำเร็จ! รหัสคำขอ: ${newTicketId}`, 'success');
  });

  if (modalCloseBtn && successModal) {
    modalCloseBtn.addEventListener('click', () => {
      successModal.classList.remove('active');
    });

    successModal.addEventListener('click', (e) => {
      if (e.target === successModal) {
        successModal.classList.remove('active');
      }
    });
  }
}

/* ==========================================================================
   5. TICKET TRACKER LOOKUP
   ========================================================================== */
function initTicketTracker() {
  const trackBtn = document.getElementById('trackTicketBtn');
  const trackInput = document.getElementById('trackTicketInput');
  const trackResultCard = document.getElementById('trackResultCard');

  if (!trackBtn || !trackInput || !trackResultCard) return;

  trackBtn.addEventListener('click', () => {
    const query = trackInput.value.trim().toUpperCase();

    if (!query) {
      showToast('กรุณากรอกรหัส Ticket หรือเบอร์โทรศัพท์ที่ใช้แจ้ง', 'warning');
      return;
    }

    // Check localStorage or Default Mock
    const savedTickets = JSON.parse(localStorage.getItem('it_mock_tickets') || '[]');
    const found = savedTickets.find(t => t.id.toUpperCase() === query);

    trackResultCard.classList.add('active');

    if (found) {
      trackResultCard.innerHTML = `
        <div class="track-header">
          <div>
            <h4 style="color: var(--primary-700); font-weight:700;">#${found.id} : ${found.title}</h4>
            <p style="font-size:0.8rem; color:var(--text-muted); margin:0;">ผู้แจ้ง: ${found.name} | แจ้งเมื่อ: ${found.date}</p>
          </div>
          <span class="status-pill"><span class="status-dot pulse"></span> กำลังดำเนินการ</span>
        </div>
        <div class="ticket-timeline">
          <div class="timeline-step completed">
            <i class="fa-solid fa-check"></i>
            <div><strong>รับแจ้งเรื่อง:</strong> ระบบบันทึกข้อมูลเรียบร้อย</div>
          </div>
          <div class="timeline-step current">
            <i class="fa-solid fa-gear fa-spin"></i>
            <div><strong>ส่งต่องาน:</strong> เจ้าหน้าที่ช่างเทคนิคกำลังตรวจสอบ (${found.category})</div>
          </div>
          <div class="timeline-step pending">
            <i class="fa-regular fa-clock"></i>
            <div><strong>การแก้ไข:</strong> รอผลการทดสอบระบบ</div>
          </div>
          <div class="timeline-step pending">
            <i class="fa-regular fa-circle-check"></i>
            <div><strong>ปิดงาน:</strong> เจ้าหน้าที่แจ้งผลผู้ใช้บริการ</div>
          </div>
        </div>
      `;
    } else {
      // Default Sample Ticket Response for demo
      trackResultCard.innerHTML = `
        <div class="track-header">
          <div>
            <h4 style="color: var(--primary-700); font-weight:700;">#${query} : ขอเปิดสิทธิ์ VPN และรีเซ็ตรหัสผ่าน</h4>
            <p style="font-size:0.8rem; color:var(--text-muted); margin:0;">ผู้แจ้ง: สุรชัย ใจดี (ฝ่ายบัญชี) | วันที่: วันนี้ 08:45 น.</p>
          </div>
          <span class="status-pill"><span class="status-dot pulse"></span> กำลังดำเนินการ</span>
        </div>
        <div class="ticket-timeline">
          <div class="timeline-step completed">
            <i class="fa-solid fa-check"></i>
            <div><strong>รับแจ้งเรื่อง:</strong> ระบบบันทึกข้อมูลเรียบร้อย (08:45 น.)</div>
          </div>
          <div class="timeline-step current">
            <i class="fa-solid fa-user-check"></i>
            <div><strong>อยู่ระหว่างดำเนินการ:</strong> นายเอกชัย (Network Admin) กำลังสร้าง Profile VPN</div>
          </div>
          <div class="timeline-step pending">
            <i class="fa-regular fa-clock"></i>
            <div><strong>ส่งมอบบัญชี:</strong> รอส่ง Credential ทางอีเมล</div>
          </div>
        </div>
      `;
    }

    showToast('ดึงข้อมูลสถานะ Ticket สำเร็จ', 'success');
  });
}

/* ==========================================================================
   6. FAQ ACCORDION
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');

      // Close all others
      faqItems.forEach(other => {
        other.classList.remove('active');
        other.querySelector('.faq-answer').style.maxHeight = null;
      });

      // If clicked wasn't open, open it
      if (!isOpen) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  // Open first by default
  if (faqItems.length > 0) {
    faqItems[0].classList.add('active');
    const firstAnswer = faqItems[0].querySelector('.faq-answer');
    if (firstAnswer) firstAnswer.style.maxHeight = firstAnswer.scrollHeight + 'px';
  }
}

/* ==========================================================================
   7. QUICK SEARCH MODAL (Ctrl + K or Click)
   ========================================================================== */
function initQuickSearch() {
  const searchToggles = document.querySelectorAll('.search-toggle-btn, .hero-search-card');
  const searchModal = document.getElementById('quickSearchModal');
  const modalClose = document.getElementById('closeSearchModal');
  const searchInput = document.getElementById('modalSearchInput');
  const searchResults = document.getElementById('modalSearchResults');

  if (!searchModal) return;

  const searchData = [
    { title: 'แจ้งซ่อมคอมพิวเตอร์ / อุปกรณ์ชำรุด', section: '#helpdesk', category: 'บริการ Helpdesk' },
    { title: 'ขอเปิดสิทธิ์ใช้งานระบบ VPN นอกองค์กร', section: '#helpdesk', category: 'Network Service' },
    { title: 'ลืมรหัสผ่าน / ขอรีเซ็ตรหัสผ่านอีเมล & Active Directory', section: '#faq', category: 'User Account' },
    { title: 'ระบบสารสนเทศ ERP องค์กร (SAP/Oracle)', section: '#portals', category: 'Internal Systems' },
    { title: 'ระบบหนังสือเวียนและสารบรรณอิเล็กทรอนิกส์ (E-Document)', section: '#portals', category: 'Internal Systems' },
    { title: 'ระบบลงเวลาทำงานและสลิปเงินเดือน (HRMS Portal)', section: '#portals', category: 'Internal Systems' },
    { title: 'ขอติดตั้งซอฟต์แวร์ลิขสิทธิ์ (Microsoft 365, Adobe)', section: '#services', category: 'Software Support' },
    { title: 'แจ้งปัญหาการเชื่อมต่อเครือข่าย Wi-Fi องค์กร', section: '#helpdesk', category: 'Network' },
    { title: 'นโยบายความปลอดภัยไซเบอร์ และการป้องกัน Phishing', section: '#security', category: 'Cyber Security' },
    { title: 'ตารางเวลาปิดปรับปรุงระบบเซิร์ฟเวอร์ประจำเดือน', section: '#news', category: 'Announcements' },
    { title: 'เบอร์โทรศัพท์ด่วน Helpdesk และเวลาทำการ', section: '#contact', category: 'Contact' }
  ];

  const openSearch = () => {
    searchModal.classList.add('active');
    if (searchInput) {
      searchInput.value = '';
      renderResults(searchData);
      setTimeout(() => searchInput.focus(), 50);
    }
  };

  const closeSearch = () => {
    searchModal.classList.remove('active');
  };

  searchToggles.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openSearch();
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeSearch);
  searchModal.addEventListener('click', (e) => {
    if (e.target === searchModal) closeSearch();
  });

  // Shortcut Ctrl + K or Cmd + K
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      if (searchModal.classList.contains('active')) {
        closeSearch();
      } else {
        openSearch();
      }
    }
    if (e.key === 'Escape' && searchModal.classList.contains('active')) {
      closeSearch();
    }
  });

  const renderResults = (items) => {
    if (!searchResults) return;
    if (items.length === 0) {
      searchResults.innerHTML = `<div style="text-align:center; padding: 20px; color: var(--text-muted);">ไม่พบข้อมูลที่ตรงกับคำค้นหา</div>`;
      return;
    }
    searchResults.innerHTML = items.map(item => `
      <div class="search-item-result" data-href="${item.section}">
        <div>
          <div style="font-weight:600; color:var(--text-main); font-size:0.95rem;">${item.title}</div>
          <div style="font-size:0.75rem; color:var(--primary-600);"><i class="fa-solid fa-tag"></i> ${item.category}</div>
        </div>
        <i class="fa-solid fa-arrow-right" style="color:var(--text-light); font-size:0.85rem;"></i>
      </div>
    `).join('');

    searchResults.querySelectorAll('.search-item-result').forEach(el => {
      el.addEventListener('click', () => {
        const target = el.getAttribute('data-href');
        closeSearch();
        const targetEl = document.querySelector(target);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  };

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const val = e.target.value.toLowerCase().trim();
      if (!val) {
        renderResults(searchData);
        return;
      }
      const filtered = searchData.filter(item =>
        item.title.toLowerCase().includes(val) || item.category.toLowerCase().includes(val)
      );
      renderResults(filtered);
    });
  }
}

/* ==========================================================================
   8. BACK TO TOP BUTTON
   ========================================================================== */
function initBackToTop() {
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* ==========================================================================
   9. STATS COUNTER ANIMATION
   ========================================================================== */
function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!statNumbers.length) return;

  let hasRun = false;

  const runCounter = () => {
    const firstStat = statNumbers[0];
    const rect = firstStat.getBoundingClientRect();
    if (rect.top < window.innerHeight && !hasRun) {
      hasRun = true;
      statNumbers.forEach(counter => {
        const target = parseFloat(counter.getAttribute('data-target'));
        const isDecimal = counter.getAttribute('data-decimal') === 'true';
        const suffix = counter.getAttribute('data-suffix') || '';
        let count = 0;
        const speed = target / 50;

        const updateCount = () => {
          count += speed;
          if (count < target) {
            counter.innerText = (isDecimal ? count.toFixed(2) : Math.ceil(count)) + suffix;
            requestAnimationFrame(updateCount);
          } else {
            counter.innerText = (isDecimal ? target.toFixed(2) : target) + suffix;
          }
        };

        updateCount();
      });
    }
  };

  window.addEventListener('scroll', runCounter);
  runCounter(); // Initial check
}

/* ==========================================================================
   10. SMOOTH SCROLL FOR IN-PAGE ANCHORS
   ========================================================================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '') return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/* ==========================================================================
   11. TOAST NOTIFICATION UTILITY
   ========================================================================== */
function showToast(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';

  let icon = 'fa-circle-check';
  let color = 'var(--primary-600)';

  if (type === 'warning') {
    icon = 'fa-triangle-exclamation';
    color = 'var(--accent-yellow)';
  } else if (type === 'error') {
    icon = 'fa-circle-xmark';
    color = 'var(--accent-red)';
  }

  toast.style.borderLeftColor = color;
  toast.innerHTML = `
    <i class="fa-solid ${icon}" style="color:${color}; font-size:1.1rem;"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-20px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}
