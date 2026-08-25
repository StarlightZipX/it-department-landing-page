/**
 * Main JavaScript for IT Department Landing Page (v1.1.0)
 * Features:
 * 1. Dark / Light Mode Switcher & Persistence
 * 2. IT AI Virtual Assistant / Chatbot
 * 3. Detailed Systems Health & Live Ping Monitor Modal
 * 4. Mobile Navigation & Smooth Scroll
 * 5. Tabbed Portals & Helpdesk Service Request System
 * 6. FAQs Accordion, Quick Search (Ctrl+K), and KPI Counter Animation
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initNavbar();
  initAiChatbot();
  initDetailedStatusModal();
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
   1. THEME TOGGLE SYSTEM (Dark / Light Mode)
   ========================================================================== */
function initThemeToggle() {
  const themeBtns = document.querySelectorAll('.theme-toggle-btn');
  const savedTheme = localStorage.getItem('it_dept_theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  // Set initial theme
  const initialTheme = savedTheme ? savedTheme : (prefersDark ? 'dark' : 'light');
  applyTheme(initialTheme);

  themeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(newTheme);
      showToast(`เปลี่ยนเป็นโหมด ${newTheme === 'dark' ? 'Dark Mode (โหมดมืด)' : 'Light Mode (โหมดสว่าง)'}`, 'success');
    });
  });

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('it_dept_theme', theme);

    themeBtns.forEach(btn => {
      if (theme === 'dark') {
        btn.innerHTML = '<i class="fa-solid fa-sun" style="color: #facc15;"></i>';
        btn.setAttribute('title', 'สลับเป็นโหมดสว่าง (Light Mode)');
      } else {
        btn.innerHTML = '<i class="fa-solid fa-moon" style="color: #64748b;"></i>';
        btn.setAttribute('title', 'สลับเป็นโหมดมืด (Dark Mode)');
      }
    });
  }
}

/* ==========================================================================
   2. IT AI VIRTUAL ASSISTANT (Chatbot Widget)
   ========================================================================== */
function initAiChatbot() {
  const toggleBtn = document.getElementById('chatbotToggleBtn');
  const chatWindow = document.getElementById('chatbotWindow');
  const closeBtn = document.getElementById('closeChatBtn');
  const chatBody = document.getElementById('chatBody');
  const chatInput = document.getElementById('chatInput');
  const sendBtn = document.getElementById('chatSendBtn');
  const chipBtns = document.querySelectorAll('.chat-chip');

  if (!toggleBtn || !chatWindow) return;

  const toggleChat = () => {
    chatWindow.classList.toggle('active');
    if (chatWindow.classList.contains('active')) {
      setTimeout(() => chatInput && chatInput.focus(), 100);
    }
  };

  toggleBtn.addEventListener('click', toggleChat);
  if (closeBtn) closeBtn.addEventListener('click', () => chatWindow.classList.remove('active'));

  // Knowledge Base for IT Department
  const knowledgeBase = [
    {
      keywords: ['ลืมรหัสผ่าน', 'รีเซ็ตรหัส', 'รหัสผ่าน', 'password', 'ล็อกอินไม่ได้', 'เข้าไม่ได้'],
      reply: '🔑 <strong>วิธีรีเซ็ตรหัสผ่านเบื้องต้น:</strong><br>1. เข้าเว็บไซต์ <code>passwordreset.microsoftonline.com</code> เพื่อรีเซ็ตด้วยตนเองผ่าน OTP/Authenticator<br>2. หากระบบล็อก ให้คลิก <a href="#helpdesk" style="color:var(--primary-500); font-weight:700;">เปิด Ticket แจ้งช่าง</a> หรือโทรภายในสายด่วน <strong>1122</strong> ครับ'
    },
    {
      keywords: ['wifi', 'wi-fi', 'ไวไฟ', 'เน็ต', 'เน็ตหลุด', 'อินเทอร์เน็ต'],
      reply: '🌐 <strong>การเชื่อมต่อ Wi-Fi องค์กร:</strong><br>• เชื่อมต่อกับ SSID <strong>"CORP-SECURE"</strong><br>• ใช้ Username/Password ของคอมพิวเตอร์องค์กร<br>• กด Trust/Accept Certificate<br>หากยังเข้าไม่ได้ ลองปิด-เปิด Wi-Fi บนเครื่องอีกครั้งครับ'
    },
    {
      keywords: ['vpn', 'ทำงานที่บ้าน', 'work from home', 'wfh'],
      reply: '🔒 <strong>การขอเปิดใช้งาน VPN:</strong><br>1. กรอกแบบฟอร์มในส่วน <a href="#helpdesk" style="color:var(--primary-500); font-weight:700;">แจ้งซ่อม/บริการ</a> เลือกหมวดหมู่ <em>ระบบเครือข่าย/Wi-Fi/VPN</em><br>2. เจ้าหน้าที่จะอนุมัติและส่งตัวติดตั้ง FortiClient VPN ให้ทางอีเมลภายใน 2 ชม. ครับ'
    },
    {
      keywords: ['ปริ้นท์', 'เครื่องพิมพ์', 'หมึก', 'printer', 'กระดาษติด'],
      reply: '🖨️ <strong>ปัญหาเครื่องพิมพ์:</strong><br>• ตรวจสอบว่าสาย LAN/USB เสียบแน่นหรือไม่<br>• หากหมึกหมดหรือกระดาษติด สามารถแจ้งหมายเลขเครื่องพิมพ์ (Asset Tag) มาที่ส่วน <a href="#helpdesk" style="color:var(--primary-500); font-weight:700;">แบบฟอร์ม Helpdesk</a> ได้ทันทีครับ'
    },
    {
      keywords: ['ติดต่อ', 'โทร', 'เบอร์', 'เวลาทำการ', 'ด่วน', 'ฉุกเฉิน'],
      reply: '📞 <strong>ช่องทางติดต่อสายด่วน IT Helpdesk:</strong><br>• โทรภายใน: <strong>1122</strong> หรือ <strong>1123</strong><br>• โทรตรง: <strong>02-555-0199</strong><br>• เจ้าหน้าที่เวรฉุกเฉิน 24 ชม.: <strong>089-999-ITOK</strong>'
    },
    {
      keywords: ['ไวรัส', 'มัลแวร์', 'hack', 'แฮก', 'เมลปลอม', 'phishing'],
      reply: '⚠️ <strong>ขั้นตอนเมื่อสงสัยภัยคุกคาม:</strong><br>1. <strong>ถอดสาย LAN / ปิด Wi-Fi ทันที!</strong><br>2. ห้ามปิดเครื่องคอมพิวเตอร์<br>3. รีบโทรแจ้งทีม IT Security ที่เบอร์ <strong>1122</strong> เพื่อเข้าตรวจสอบทันทีครับ'
    }
  ];

  function appendMessage(text, sender = 'bot') {
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-msg ${sender}`;
    msgDiv.innerHTML = `<div class="msg-bubble">${text}</div>`;
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'chat-msg bot typing-indicator-msg';
    typingDiv.innerHTML = `
      <div class="msg-bubble">
        <div class="typing-dots"><span></span><span></span><span></span></div>
      </div>`;
    chatBody.appendChild(typingDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
    return typingDiv;
  }

  function handleUserMessage(queryText) {
    if (!queryText.trim()) return;

    appendMessage(queryText, 'user');
    if (chatInput) chatInput.value = '';

    const typingEl = showTypingIndicator();

    setTimeout(() => {
      if (typingEl) typingEl.remove();

      const lower = queryText.toLowerCase();
      let matched = knowledgeBase.find(item => item.keywords.some(kw => lower.includes(kw)));

      if (matched) {
        appendMessage(matched.reply, 'bot');
      } else {
        appendMessage(`🤖 ขออภัยครับ ผมยังไม่มีข้อมูลเฉพาะสำหรับข้อความนี้ <br><br>ท่านสามารถ <a href="#helpdesk" style="color:var(--primary-500); font-weight:700;">คลิกที่นี่เพื่อเปิด Ticket แจ้งปัญหา</a> หรือโทรสายด่วน <strong>1122</strong> ได้เลยครับ`, 'bot');
      }
    }, 700);
  }

  if (sendBtn && chatInput) {
    sendBtn.addEventListener('click', () => handleUserMessage(chatInput.value));
    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') handleUserMessage(chatInput.value);
    });
  }

  chipBtns.forEach(chip => {
    chip.addEventListener('click', () => {
      const query = chip.getAttribute('data-query');
      handleUserMessage(query);
    });
  });
}

/* ==========================================================================
   3. DETAILED SYSTEMS HEALTH & PING MONITOR MODAL
   ========================================================================== */
function initDetailedStatusModal() {
  const modal = document.getElementById('detailedStatusModal');
  const closeBtn = document.getElementById('closeStatusModal');
  const triggers = document.querySelectorAll('.status-pill, .server-item');
  const latencySpans = document.querySelectorAll('.dynamic-latency');

  if (!modal) return;

  const openModal = () => {
    modal.classList.add('active');
    updateDynamicPings();
  };

  const closeModal = () => {
    modal.classList.remove('active');
  };

  triggers.forEach(trig => {
    trig.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  function updateDynamicPings() {
    latencySpans.forEach(span => {
      const base = parseInt(span.getAttribute('data-base') || '15', 10);
      const jitter = Math.floor(Math.random() * 8) - 4;
      const finalLatency = Math.max(4, base + jitter);
      span.textContent = `${finalLatency} ms`;
    });
  }

  // Update ping periodically when modal is open
  setInterval(() => {
    if (modal.classList.contains('active')) {
      updateDynamicPings();
    }
  }, 3000);
}

/* ==========================================================================
   4. NAVBAR & MOBILE DRAWER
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

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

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

  const openDrawer = () => {
    mobileDrawer.classList.add('active');
    backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    mobileDrawer.classList.remove('active');
    backdrop.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (mobileToggle) mobileToggle.addEventListener('click', openDrawer);
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);

  mobileLinks.forEach(link => link.addEventListener('click', closeDrawer));
}

/* ==========================================================================
   5. INTERNAL SYSTEMS FILTER TABS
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
   6. HELPDESK TABS TOGGLE (New Ticket vs Track Ticket)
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
      if (targetPane) targetPane.classList.add('active');
    });
  });
}

/* ==========================================================================
   7. HELPDESK FORM SUBMISSION & TICKET GENERATOR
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

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newTicketId = `IT-2026-${randomNum}`;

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

    if (modalTicketId) modalTicketId.textContent = newTicketId;
    if (successModal) successModal.classList.add('active');

    const trackInput = document.getElementById('trackTicketInput');
    if (trackInput) trackInput.value = newTicketId;

    form.reset();
    showToast(`ส่งคำขอสำเร็จ! รหัสคำขอ: ${newTicketId}`, 'success');
  });

  if (modalCloseBtn && successModal) {
    modalCloseBtn.addEventListener('click', () => successModal.classList.remove('active'));
    successModal.addEventListener('click', (e) => {
      if (e.target === successModal) successModal.classList.remove('active');
    });
  }
}

/* ==========================================================================
   8. TICKET TRACKER LOOKUP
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

    const savedTickets = JSON.parse(localStorage.getItem('it_mock_tickets') || '[]');
    const found = savedTickets.find(t => t.id.toUpperCase() === query);

    trackResultCard.classList.add('active');

    if (found) {
      trackResultCard.innerHTML = `
        <div class="track-header">
          <div>
            <h4 style="color: var(--primary-600); font-weight:700;">#${found.id} : ${found.title}</h4>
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
      trackResultCard.innerHTML = `
        <div class="track-header">
          <div>
            <h4 style="color: var(--primary-600); font-weight:700;">#${query} : ขอเปิดสิทธิ์ VPN และรีเซ็ตรหัสผ่าน</h4>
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
   9. FAQ ACCORDION
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');

      faqItems.forEach(other => {
        other.classList.remove('active');
        other.querySelector('.faq-answer').style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  if (faqItems.length > 0) {
    faqItems[0].classList.add('active');
    const firstAnswer = faqItems[0].querySelector('.faq-answer');
    if (firstAnswer) firstAnswer.style.maxHeight = firstAnswer.scrollHeight + 'px';
  }
}

/* ==========================================================================
   10. QUICK SEARCH MODAL (Ctrl + K or Click)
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

  const closeSearch = () => searchModal.classList.remove('active');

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

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      searchModal.classList.contains('active') ? closeSearch() : openSearch();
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
        if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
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
   11. BACK TO TOP BUTTON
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ==========================================================================
   12. STATS COUNTER ANIMATION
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
  runCounter();
}

/* ==========================================================================
   13. SMOOTH SCROLL FOR IN-PAGE ANCHORS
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

        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    });
  });
}

/* ==========================================================================
   14. TOAST NOTIFICATION UTILITY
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
