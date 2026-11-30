(() => {
  const $ = (id) => document.getElementById(id);

  let toastTimer = 0;
  function showToast(msg) {
    const el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2200);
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

  // Stage screenshot switcher with keyboard arrow support
  const heroShot = $('heroShot');
  const heroMediaBtn = $('heroMediaBtn');
  const heroCaption = $('heroScreenCaption');
  const stageTabs = [...document.querySelectorAll('.stageTab')];
  let currentShot = {
    src: '/assets/screenshots/home.webp',
    caption: 'Home — Continue Watching, favorite Live TV & curated rows',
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
    if (heroMediaBtn) {
      heroMediaBtn.classList.add('isSwitching');
      heroMediaBtn.classList.toggle('isPhone', isPhone);
    }
    if (heroShot) {
      const clearFade = () => { if (heroMediaBtn) heroMediaBtn.classList.remove('isSwitching'); };
      heroShot.onload = clearFade;
      heroShot.onerror = clearFade;
      heroShot.src = src;
      heroShot.alt = alt;
      if (heroShot.complete) clearFade();
    }
    if (heroCaption) heroCaption.textContent = caption;
  }

  stageTabs.forEach((btn, idx) => {
    btn.addEventListener('click', () => selectShot(btn));
    btn.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const next = stageTabs[(idx + (e.key === 'ArrowRight' ? 1 : -1) + stageTabs.length) % stageTabs.length];
      if (next) { next.focus(); selectShot(next); }
    });
  });

  // Platform category filter
  const filterBtns = [...document.querySelectorAll('.filterBtn[data-filter]')];
  const platGrid = $('platformGrid');
  const platCards = [...document.querySelectorAll('.platCard[data-cat]')];
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const want = btn.dataset.filter || 'all';
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      if (platGrid) platGrid.classList.toggle('isFiltered', want !== 'all');
      platCards.forEach((card) => {
        const cats = (card.dataset.cat || '').split(/\s+/);
        card.hidden = want !== 'all' && !cats.includes(want);
      });
    });
  });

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

  // Tabbed panels (scoped per .pane so Self-Host and Cloud tabs operate independently)
  document.querySelectorAll('.pane').forEach((pane) => {
    const tabBtns = [...pane.querySelectorAll('.tabBtn')];
    const tabPanels = [...pane.querySelectorAll('.tabPanel')];
    if (!tabBtns.length) return;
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
  });

  // Copy buttons
  document.querySelectorAll('.copyBtn[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const codeEl = $(btn.dataset.copy);
      const text = codeEl ? codeEl.textContent.trim() : '';
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast('Copied to clipboard');
      } catch {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); showToast('Copied to clipboard'); } catch {}
        ta.remove();
      }
    });
  });

  // Live latest release tag from GitHub Releases
  const tagTextEl = $('releaseTagText');
  const heroNoteEl = $('heroReleaseNote');
  function applyReleaseTag(tag) {
    if (!/^v\d+\.\d+\.\d+/.test(tag)) return;
    if (tagTextEl) tagTextEl.textContent = tag;
    if (heroNoteEl) heroNoteEl.textContent = `Triboon ${tag} · Intro Skip, per-series track memory, sleep timers & mobile polish`;
  }
  if (tagTextEl) {
    const cacheKey = 'triboon_latest_tag_v2';
    try {
      const cached = sessionStorage.getItem(cacheKey);
      if (cached) applyReleaseTag(cached);
    } catch {}
    fetch('https://api.github.com/repos/d1same/triboon/releases/latest', {
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const tag = data && typeof data.tag_name === 'string' ? data.tag_name.trim() : '';
        if (!/^v\d+\.\d+\.\d+/.test(tag)) return;
        applyReleaseTag(tag);
        try { sessionStorage.setItem(cacheKey, tag); } catch {}
      })
      .catch(() => {});
  }
})();
