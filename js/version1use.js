	// 1. 中英文切換功能
  function switchLanguage(lang, btnElement) {
    const contents = document.querySelectorAll('.lang-content');
    contents.forEach(content => content.classList.remove('active'));
    
    const activeContent = document.getElementById(`content-${lang}`);
    if (activeContent) {
      activeContent.classList.add('active');
    }

    const buttons = document.querySelectorAll('.lang-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    if (btnElement) {
      btnElement.classList.add('active');
    }
  }

  // 2. 手機版漢堡選單控制
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (hamburgerBtn && mobileMenu) {
    hamburgerBtn.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      hamburgerBtn.classList.toggle('open', isOpen);
      hamburgerBtn.setAttribute('aria-expanded', isOpen);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        hamburgerBtn.classList.remove('open');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. 頁面捲動監聽 (導覽列收縮、進度條、水印視差、TOP按鈕)
  const navbar = document.querySelector('.navbar');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const scrollProgress = document.getElementById('scrollProgress');
  const heroWatermark = document.getElementById('heroWatermark');

  window.addEventListener(
    'scroll',
    () => {
      const scrollY = window.scrollY;
      
      // 導覽列與 TOP 按鈕狀態
      if (navbar) navbar.classList.toggle('scrolled', scrollY > 50);
      if (backToTopBtn) backToTopBtn.classList.toggle('show', scrollY > 300);

      // 計算頂部閱讀進度百分比
      if (scrollProgress) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
        scrollProgress.style.width = `${progress}%`;
      }

      // Hero 水印微視差位移 (僅在首屏範圍內計算，維持流暢效能)
      if (heroWatermark && scrollY < window.innerHeight) {
        heroWatermark.style.transform = `translate(-50%, calc(-50% + ${scrollY * 0.25}px))`;
      }
    },
    { passive: true }
  );

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 4. 多層次進場動畫觸發器 (支援遮罩揭幕、線條延伸、階梯卡片)
  const animatedItems = document.querySelectorAll(
    '.anim-title, .anim-curtain, .anim-line, .anim-fade-split, .anim-step'
  );
  const animObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          animObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  animatedItems.forEach((el) => animObserver.observe(el));

  // 5. 卡片游標追蹤聚光燈特效 (Spotlight Hover)
  const spotlightCards = document.querySelectorAll('.spotlight-card');
  spotlightCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });