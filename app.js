(() => {
  const $ = (id) => document.getElementById(id);

  let toastTimer = 0;
  function showToast(msg) {
    const el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2000);
  }

  // Mobile nav
  const menuBtn = $('menuBtn');
  const mobileNav = $('mobileNav');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      const open = mobileNav.hidden;
      mobileNav.hidden = !open;
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.hidden = true;
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Stage screenshot switcher
  const heroShot = $('heroShot');
  const heroMediaBtn = $('heroMediaBtn');
  const heroCaption = $('heroScreenCaption');
  const stageTabs = [...document.querySelectorAll('.stageTab')];
  let currentShot = {
    src: '/assets/screenshots/home.webp',
    caption: 'Home — Continue Watching and curated rows',
    alt: 'Triboon Home screen in Quiet Graphite',
  };

  function selectShot(btn) {
    const src = btn.dataset.src;
    const caption = btn.dataset.caption || '';
    const alt = btn.dataset.alt || caption;
    const isPhone = btn.dataset.phone === 'true';
    currentShot = { src, caption, alt };
    stageTabs.forEach((t) => {
      const active = t === btn;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    if (heroShot) {
      heroShot.src = src;
      heroShot.alt = alt;
    }
    if (heroCaption) heroCaption.textContent = caption;
    if (heroMediaBtn) heroMediaBtn.classList.toggle('isPhone', isPhone);
  }
  stageTabs.forEach((btn) => btn.addEventListener('click', () => selectShot(btn)));

  // Lightbox
  const lightbox = $('lightbox');
  const lightboxImg = $('lightboxImg');
  const lightboxCaption = $('lightboxCaption');
  function openLightbox(src, caption) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption || 'Triboon screenshot';
    if (lightboxCaption) lightboxCaption.textContent = caption || 'Screenshot';
    lightbox.hidden = false;
  }
  if (heroMediaBtn) heroMediaBtn.addEventListener('click', () => openLightbox(currentShot.src, currentShot.caption));
  document.querySelectorAll('[data-zoom]').forEach((el) => {
    el.addEventListener('click', () => openLightbox(el.dataset.zoom, el.dataset.caption));
  });

  // ElfHosted modal
  const elfModal = $('elfModal');
  const elfNotifyBtn = $('elfNotifyBtn');
  if (elfNotifyBtn && elfModal) {
    elfNotifyBtn.addEventListener('click', () => { elfModal.hidden = false; });
  }

  // Close modals
  document.querySelectorAll('[data-close]').forEach((el) => {
    el.addEventListener('click', () => {
      const target = $(el.dataset.close);
      if (target) target.hidden = true;
    });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (lightbox && !lightbox.hidden) lightbox.hidden = true;
    if (elfModal && !elfModal.hidden) elfModal.hidden = true;
  });

  // Self-host install tabs
  const tabBtns = [...document.querySelectorAll('.tabBtn')];
  const tabPanels = [...document.querySelectorAll('.tabPanel')];
  tabBtns.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = tab.dataset.panel;
      tabBtns.forEach((t) => {
        const on = t === tab;
        t.classList.toggle('active', on);
        t.setAttribute('aria-selected', String(on));
      });
      tabPanels.forEach((p) => { p.hidden = p.id !== targetId; });
    });
  });

  // Copy buttons
  document.querySelectorAll('.copyBtn[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const codeEl = $(btn.dataset.copy);
      const text = codeEl ? codeEl.textContent.trim() : '';
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast('Copied');
      } catch {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); showToast('Copied'); } catch {}
        ta.remove();
      }
    });
  });

  // Live latest release tag
  const tagEl = $('releaseTag');
  if (tagEl) {
    const cacheKey = 'triboon_latest_tag_v1';
    try {
      const cached = sessionStorage.getItem(cacheKey);
      if (cached && /^v\d+\.\d+\.\d+/.test(cached)) tagEl.textContent = cached;
    } catch {}
    fetch('https://api.github.com/repos/d1same/triboon/releases/latest', {
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const tag = data && typeof data.tag_name === 'string' ? data.tag_name.trim() : '';
        if (!/^v\d+\.\d+\.\d+/.test(tag)) return;
        tagEl.textContent = tag;
        try { sessionStorage.setItem(cacheKey, tag); } catch {}
      })
      .catch(() => {});
  }
})();
