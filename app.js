/* ==========================================================================
   MARVEL ORDER — Ultra-Clean Vertical Cinema Reel Controller (V2)
   Continuous rAF scroll-focus depth physics, living ambient color aura,
   1-Step discrete scroll & mobile swipe, 15s spoiler-free recaps,
   Newcomer/Fan Lore toggle, 8 Disney+ & Multiverse bridges, Story Web,
   Build My Watch Path quiz, and HD shareable MCU Passport.
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'marvel_order_watched_v1';
  const PREFS_KEY = 'marvel_order_prefs_v3';
  const LEGACY_PREFS_KEY = 'marvel_order_prefs_v2';

  // Enrich base 40 films with recaps, Fan Lore, chronological eras, and bridge hints
  const ENRICHED_FILMS = MCU_MOVIES.map((m) => {
    const extra = (typeof MCU_ENRICHMENT !== 'undefined' && MCU_ENRICHMENT[m.id]) || {};
    return {
      ...m,
      isBridge: false,
      isSeries: false,
      isLegacy: false,
      watchBefore: [...(m.watchBefore || [])],
      leadsInto: [...(m.leadsInto || [])],
      ...extra
    };
  });

  const BRIDGE_ENTRIES = (typeof MCU_BRIDGES !== 'undefined' ? MCU_BRIDGES : []).map((b) => ({
    ...b,
    watchBefore: [...(b.watchBefore || [])],
    leadsInto: [...(b.leadsInto || [])]
  }));
  const OFFICIAL_SERIES_COUNT = BRIDGE_ENTRIES.filter((b) => b.isSeries).length;
  const CROSSOVERS_LIST = typeof GUEST_HERO_CROSSOVERS !== 'undefined' ? GUEST_HERO_CROSSOVERS : [];
  const CAST_INTERVIEWS = typeof MCU_CAST_INTERVIEWS !== 'undefined' ? MCU_CAST_INTERVIEWS : [];
  const MAKER_INTERVIEWS = typeof MCU_MAKER_INTERVIEWS !== 'undefined' ? MCU_MAKER_INTERVIEWS : [];
  const BTS_MAP = typeof MCU_BTS !== 'undefined' ? MCU_BTS : {};
  const BTS_EXTRA_MAP = typeof MCU_BTS_EXTRA !== 'undefined' ? MCU_BTS_EXTRA : {};
  const ALL_ENTRIES = [...ENRICHED_FILMS, ...BRIDGE_ENTRIES];
  const entryById = new Map(ALL_ENTRIES.map((m) => [m.id, m]));

  // Mirror Disney+ series & bridge edges bidirectionally so films cleanly link to/from series
  BRIDGE_ENTRIES.forEach((b) => {
    b.watchBefore.forEach((preId) => {
      const pre = entryById.get(preId);
      if (pre && !pre.leadsInto.includes(b.id)) pre.leadsInto.push(b.id);
    });
    b.leadsInto.forEach((nextId) => {
      const next = entryById.get(nextId);
      if (next && !next.watchBefore.includes(b.id)) next.watchBefore.push(b.id);
    });
  });

  const savedPrefs = loadPrefs();

  const state = {
    mode: 'release', // 'release' | 'chronological' | 'essential' | 'custom'
    includeBridges: savedPrefs.includeBridges !== undefined ? Boolean(savedPrefs.includeBridges) : true,
    seriesOnly: false,
    loreMode: Boolean(savedPrefs.loreMode),
    fanName: savedPrefs.fanName || '',
    phaseFilter: 'all',
    heroFilter: 'all',
    searchQuery: '',
    unwatchedOnly: false,
    snapEnabled: true,
    focusedId: null,
    webTab: 'map', // 'map' | 'crossovers'
    webArc: 'all',
    webSelectedId: null,
    webActiveEdgeKey: null,
    webCrossoverHero: 'all',
    interviewTab: 'cast', // 'cast' | 'makers'
    interviewHero: 'all',
    makerGroup: 'all',
    interviewSearch: '',
    activeInterviewId: CAST_INTERVIEWS[0]?.id || null,
    activeMakerInterviewId: MAKER_INTERVIEWS[0]?.id || null,
    openRecapIds: new Set(),
    cardTabByMovie: new Map(), // movieId -> 'story' | 'bts'
    btsCatByMovie: new Map(), // movieId -> 'all' | 'incident' | 'stunt' | 'cast' | 'money'
    activeClipByMovie: new Map(),
    playingMovieId: null,
    playingVideoId: null,
    watchedIds: loadWatchedIds(),
    quiz: { start: 'new', vibe: 'doomsday', bridges: 'yes' },
    customPath: null // { key, title, ids: string[], chrono: boolean }
  };

  let visibleMovies = [];
  let sceneEls = [];
  let rafPending = false;
  let currentStepIdx = -1;
  let wheelLockUntil = 0;
  let stepSyncLockUntil = 0;
  let stoneToastTimer = null;
  let activeLoadedInterviewVideoId = null;

  const els = {
    modeSwitcher: document.getElementById('modeSwitcher'),
    modeBtns: Array.from(document.querySelectorAll('.mode-btn[data-mode]')),
    mobileModePills: Array.from(document.querySelectorAll('.mobile-mode-pill[data-mode]')),
    mobileWebPill: document.getElementById('mobileWebPill'),
    mobileInterviewsPill: document.getElementById('mobileInterviewsPill'),
    customModeTab: document.getElementById('customModeTab'),
    mobileCustomTab: document.getElementById('mobileCustomTab'),
    mobileLoreBtn: document.getElementById('mobileLoreBtn'),
    mobileQuizPill: document.getElementById('mobileQuizPill'),
    loreTabs: Array.from(document.querySelectorAll('.lore-tab[data-lore-mode]')),
    toggleFilterBtn: document.getElementById('toggleFilterBtn'),
    filterBar: document.getElementById('filterBar'),
    movieSearchInput: document.getElementById('movieSearchInput'),
    heroDropdown: document.getElementById('heroDropdown'),
    heroDropdownBtn: document.getElementById('heroDropdownBtn'),
    heroDropdownLabel: document.getElementById('heroDropdownLabel'),
    heroDropdownMenu: document.getElementById('heroDropdownMenu'),
    heroDropdownSearch: document.getElementById('heroDropdownSearch'),
    heroDropdownList: document.getElementById('heroDropdownList'),
    phaseFilterRow: document.getElementById('phaseFilterRow'),
    bridgesToggleBtn: document.getElementById('bridgesToggleBtn'),
    seriesOnlyToggleBtn: document.getElementById('seriesOnlyToggleBtn'),
    unwatchedToggleBtn: document.getElementById('unwatchedToggleBtn'),
    filterSummary: document.getElementById('filterSummary'),
    filterResetBtn: document.getElementById('filterResetBtn'),
    closeFilterBtn: document.getElementById('closeFilterBtn'),

    openPassportBtn: document.getElementById('openPassportBtn'),
    footerPassportBtn: document.getElementById('footerPassportBtn'),
    topbarProgressFill: document.getElementById('topbarProgressFill'),
    topbarProgressText: document.getElementById('topbarProgressText'),

    sharedBanner: document.getElementById('sharedBanner'),
    sharedBannerText: document.getElementById('sharedBannerText'),
    closeSharedBannerBtn: document.getElementById('closeSharedBannerBtn'),

    heroKicker: document.getElementById('heroKicker'),
    beginJourneyBtn: document.getElementById('beginJourneyBtn'),
    openQuizBtn: document.getElementById('openQuizBtn'),
    heroGuideBtn: document.getElementById('heroGuideBtn'),
    openGuideBtn: document.getElementById('openGuideBtn'),
    openWebBtn: document.getElementById('openWebBtn'),
    openInterviewsBtn: document.getElementById('openInterviewsBtn'),

    orderContextRibbon: document.getElementById('orderContextRibbon'),
    orderContextBadge: document.getElementById('orderContextBadge'),
    orderContextText: document.getElementById('orderContextText'),
    ribbonBridgesBtn: document.getElementById('ribbonBridgesBtn'),
    ribbonQuizBtn: document.getElementById('ribbonQuizBtn'),
    ribbonShareBtn: document.getElementById('ribbonShareBtn'),

    scrubberRail: document.getElementById('scrubberRail'),
    scrubberTrack: document.getElementById('scrubberTrack'),
    reelSection: document.getElementById('cinema-reel'),
    reelContainer: document.getElementById('reelContainer'),

    reelHud: document.getElementById('reelHud'),
    hudPrevBtn: document.getElementById('hudPrevBtn'),
    hudNextBtn: document.getElementById('hudNextBtn'),
    hudCounter: document.getElementById('hudCounter'),
    hudSnapBtn: document.getElementById('hudSnapBtn'),

    stoneToast: document.getElementById('stoneToast'),
    stoneToastOrb: document.getElementById('stoneToastOrb'),
    stoneToastKicker: document.getElementById('stoneToastKicker'),
    stoneToastTitle: document.getElementById('stoneToastTitle'),
    stoneToastOpenPassport: document.getElementById('stoneToastOpenPassport'),

    resetProgressBtn: document.getElementById('resetProgressBtn'),
    overlayBackdrop: document.getElementById('overlayBackdrop'),
    dossierDrawer: document.getElementById('dossierDrawer'),
    drawerKicker: document.getElementById('drawerKicker'),
    drawerTitle: document.getElementById('drawerTitle'),
    drawerBody: document.getElementById('drawerBody'),
    closeDrawerBtn: document.getElementById('closeDrawerBtn'),

    guideModal: document.getElementById('guideModal'),
    closeGuideBtn: document.getElementById('closeGuideBtn'),
    stonesModalGrid: document.getElementById('stonesModalGrid'),

    webModal: document.getElementById('webModal'),
    closeWebBtn: document.getElementById('closeWebBtn'),
    webViewTabs: Array.from(document.querySelectorAll('.web-view-tab[data-web-tab]')),
    webMapPane: document.getElementById('webMapPane'),
    webCrossoversPane: document.getElementById('webCrossoversPane'),
    webCrossoverHeroPills: document.getElementById('webCrossoverHeroPills'),
    webCrossoverMeta: document.getElementById('webCrossoverMeta'),
    webCrossoverShieldBar: document.getElementById('webCrossoverShieldBar'),
    webCrossoverShieldText: document.getElementById('webCrossoverShieldText'),
    webCrossoverRevealBtn: document.getElementById('webCrossoverRevealBtn'),
    webCrossoverGrid: document.getElementById('webCrossoverGrid'),
    webArcPills: document.getElementById('webArcPills'),
    webStageWrap: document.getElementById('webStageWrap'),
    webScroller: document.getElementById('webScroller'),
    webSvg: document.getElementById('webSvg'),

    interviewsModal: document.getElementById('interviewsModal'),
    interviewsModalKicker: document.getElementById('interviewsModalKicker'),
    interviewsViewTabs: document.getElementById('interviewsViewTabs'),
    interviewsTabBtns: Array.from(document.querySelectorAll('.interviews-view-tab[data-interview-tab]')),
    castTabCount: document.getElementById('castTabCount'),
    makersTabCount: document.getElementById('makersTabCount'),
    closeInterviewsBtn: document.getElementById('closeInterviewsBtn'),
    interviewsCountBadge: document.getElementById('interviewsCountBadge'),
    interviewsSearchInput: document.getElementById('interviewsSearchInput'),
    interviewsHeroPills: document.getElementById('interviewsHeroPills'),
    interviewsStage: document.getElementById('interviewsStage'),
    interviewsPlayerShell: document.getElementById('interviewsPlayerShell'),
    interviewsNowPlaying: document.getElementById('interviewsNowPlaying'),
    interviewsQueueKicker: document.getElementById('interviewsQueueKicker'),
    interviewsQueuePos: document.getElementById('interviewsQueuePos'),
    interviewsQueueList: document.getElementById('interviewsQueueList'),
    interviewsScopeFoot: document.getElementById('interviewsScopeFoot'),
    webEdgeTooltip: document.getElementById('webEdgeTooltip'),
    webCanvasExplain: document.getElementById('webCanvasExplain'),
    webExplainPill: document.getElementById('webExplainPill'),
    webExplainPair: document.getElementById('webExplainPair'),
    webExplainMode: document.getElementById('webExplainMode'),
    webExplainText: document.getElementById('webExplainText'),
    webInspTitle: document.getElementById('webInspTitle'),
    webInspLink: document.getElementById('webInspLink'),
    webConnChips: document.getElementById('webConnChips'),
    webJumpTimelineBtn: document.getElementById('webJumpTimelineBtn'),

    quizModal: document.getElementById('quizModal'),
    closeQuizBtn: document.getElementById('closeQuizBtn'),
    quizPreviewTitle: document.getElementById('quizPreviewTitle'),
    quizPreviewMeta: document.getElementById('quizPreviewMeta'),
    quizCopyLinkBtn: document.getElementById('quizCopyLinkBtn'),
    quizLaunchBtn: document.getElementById('quizLaunchBtn'),

    passportModal: document.getElementById('passportModal'),
    closePassportBtn: document.getElementById('closePassportBtn'),
    passportNameInput: document.getElementById('passportNameInput'),
    passportRankBadge: document.getElementById('passportRankBadge'),
    passportRankTitle: document.getElementById('passportRankTitle'),
    passportRankSub: document.getElementById('passportRankSub'),
    passportStatWatched: document.getElementById('passportStatWatched'),
    passportStatHours: document.getElementById('passportStatHours'),
    passportStatStones: document.getElementById('passportStatStones'),
    passportStatHero: document.getElementById('passportStatHero'),
    passportStonesTray: document.getElementById('passportStonesTray'),
    downloadStoryBtn: document.getElementById('downloadStoryBtn'),
    downloadWideBtn: document.getElementById('downloadWideBtn'),
    copyPassportUrlBtn: document.getElementById('copyPassportUrlBtn'),
    passportCanvas: document.getElementById('passportCanvas')
  };

  /* ------------------------------------------------------------------------
     PERSISTENCE & UTILITIES
     ------------------------------------------------------------------------ */
  function loadWatchedIds() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? new Set(parsed) : new Set();
    } catch {
      return new Set();
    }
  }

  function saveWatchedIds() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.watchedIds]));
    } catch {
      // Ignore private browsing quota limits
    }
  }

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (raw) return JSON.parse(raw);
      const legacyRaw = localStorage.getItem(LEGACY_PREFS_KEY);
      if (legacyRaw) {
        const legacy = JSON.parse(legacyRaw);
        return {
          loreMode: Boolean(legacy.loreMode),
          fanName: legacy.fanName || ''
        };
      }
      return {};
    } catch {
      return {};
    }
  }

  function savePrefs() {
    try {
      localStorage.setItem(
        PREFS_KEY,
        JSON.stringify({
          includeBridges: state.includeBridges,
          loreMode: state.loreMode,
          fanName: state.fanName
        })
      );
    } catch {
      // Ignore private browsing quota limits
    }
  }

  function formatRuntime(minutes) {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return `${h}h ${String(m).padStart(2, '0')}m`;
  }

  function padSeq(n) {
    return String(n).padStart(2, '0');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getYouTubeSearchUrl(movie) {
    const q = encodeURIComponent(`${movie.title} ${movie.releaseYear} marvel best iconic scenes clips`);
    return `https://www.youtube.com/results?search_query=${q}`;
  }

  function copyToClipboard(text, btn, defaultLabel) {
    const showCopied = () => {
      if (!btn) return;
      btn.textContent = '✓ Link Copied!';
      setTimeout(() => {
        btn.textContent = defaultLabel;
      }, 2000);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(showCopied).catch(showCopied);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch {
        // ignore
      }
      document.body.removeChild(ta);
      showCopied();
    }
  }

  function encodeWatchedMask() {
    // 40-bit hex mask of watched theatrical MCU_MOVIES
    let hi = 0;
    let lo = 0;
    ENRICHED_FILMS.forEach((m, idx) => {
      if (!state.watchedIds.has(m.id)) return;
      if (idx < 20) lo |= 1 << idx;
      else hi |= 1 << (idx - 20);
    });
    return hi.toString(36).padStart(4, '0') + '-' + lo.toString(36).padStart(4, '0');
  }

  function decodeWatchedMaskCount(code) {
    const parts = String(code || '').split('-');
    if (parts.length !== 2) return 0;
    const hi = parseInt(parts[0], 36) || 0;
    const lo = parseInt(parts[1], 36) || 0;
    let count = 0;
    for (let i = 0; i < 20; i++) {
      if ((lo >> i) & 1) count++;
      if ((hi >> i) & 1) count++;
    }
    return Math.min(ENRICHED_FILMS.length, count);
  }

  /* ------------------------------------------------------------------------
     WATCH PATH QUIZ ENGINE
     ------------------------------------------------------------------------ */
  function computeQuizPath(cfg) {
    const withBridges = cfg.bridges === 'yes';
    const pool = withBridges ? [...ALL_ENTRIES] : [...ENRICHED_FILMS];
    const chrono = cfg.start === 'rewatch';

    const sortFn = chrono
      ? (a, b) => a.chronoOrder - b.chronoOrder
      : (a, b) => a.releaseOrder - b.releaseOrder;

    let selected = [];
    let title = 'My Custom Marvel Path';

    if (cfg.vibe === 'doomsday') {
      const doomsdayIds = new Set([
        'iron-man', 'the-avengers', 'captain-america-2', 'guardians-1', 'avengers-2',
        'captain-america-3', 'doctor-strange', 'thor-3', 'avengers-infinity-war', 'avengers-endgame',
        'spider-man-3', 'doctor-strange-2', 'ant-man-3', 'deadpool-wolverine',
        'captain-america-4', 'thunderbolts', 'fantastic-four', 'spider-man-4',
        'avengers-doomsday', 'avengers-secret-wars',
        'bridge-wandavision', 'bridge-falcon-winter-soldier', 'bridge-loki',
        'bridge-hawkeye', 'bridge-ms-marvel', 'bridge-agatha',
        'bridge-daredevil-born-again', 'bridge-visionquest', 'bridge-legacy-deadpool'
      ]);
      selected = pool.filter((m) => doomsdayIds.has(m.id));
      title = cfg.start === 'post-endgame' ? 'Post-Endgame Runway to Doomsday' : 'Ready for Avengers: Doomsday';
    } else if (cfg.vibe === 'weekend') {
      const weekendIds = new Set([
        'iron-man', 'the-avengers', 'captain-america-2', 'guardians-1', 'avengers-2',
        'captain-america-3', 'thor-3', 'avengers-infinity-war', 'avengers-endgame',
        'spider-man-3', 'deadpool-wolverine', 'fantastic-four', 'avengers-doomsday',
        'bridge-wandavision', 'bridge-loki'
      ]);
      selected = pool.filter((m) => weekendIds.has(m.id));
      title = 'Fast-Track Tentpole Marathon';
    } else if (cfg.vibe === 'spiderman') {
      const spideyIds = new Set([
        'captain-america-3', 'spider-man-1', 'avengers-infinity-war', 'avengers-endgame',
        'spider-man-2', 'spider-man-3', 'spider-man-4', 'avengers-doomsday',
        'bridge-legacy-spiderman-tobey', 'bridge-legacy-spiderman-andrew',
        'bridge-daredevil-born-again'
      ]);
      selected = pool.filter((m) => spideyIds.has(m.id));
      title = 'Spider-Man Complete Multiverse Arc';
    } else if (cfg.vibe === 'cosmic') {
      const cosmicIds = new Set([
        'thor', 'the-avengers', 'thor-2', 'guardians-1', 'doctor-strange', 'guardians-2',
        'thor-3', 'avengers-infinity-war', 'captain-marvel', 'avengers-endgame',
        'doctor-strange-2', 'thor-4', 'ant-man-3', 'guardians-3', 'the-marvels',
        'deadpool-wolverine', 'fantastic-four', 'avengers-doomsday', 'avengers-secret-wars',
        'bridge-wandavision', 'bridge-loki', 'bridge-ms-marvel', 'bridge-gotg-holiday',
        'bridge-secret-invasion', 'bridge-agatha', 'bridge-visionquest'
      ]);
      selected = pool.filter((m) => cosmicIds.has(m.id));
      title = 'Cosmic & Multiverse Saga';
    } else {
      selected = [...pool];
      title = chrono ? 'Complete Chronological Saga' : 'Complete Marvel Saga';
    }

    if (cfg.start === 'post-endgame' && cfg.vibe !== 'spiderman') {
      selected = selected.filter((m) => m.phase >= 4);
      if (cfg.vibe === 'full') title = 'Post-Endgame Catch-Up (Phases 4–6)';
    }

    selected.sort(sortFn);
    const totalMin = selected.reduce((sum, m) => sum + (m.runtimeMin || 120), 0);
    const totalHours = Math.round(totalMin / 60);
    const weekends = Math.max(1, Math.ceil(totalHours / 12));

    return {
      key: `${cfg.start}_${cfg.vibe}`,
      title,
      ids: selected.map((m) => m.id),
      chrono,
      withBridges,
      count: selected.length,
      totalMin,
      weekends
    };
  }

  function updateQuizPreview() {
    const plan = computeQuizPath(state.quiz);
    els.quizPreviewTitle.textContent = plan.title;
    const h = Math.floor(plan.totalMin / 60);
    const m = plan.totalMin % 60;
    els.quizPreviewMeta.textContent = `${plan.count} titles · ${h}h ${String(m).padStart(2, '0')}m · ~${plan.weekends} weekend${plan.weekends > 1 ? 's' : ''}${plan.chrono ? ' · Chronological' : ''}`;
  }

  /* ------------------------------------------------------------------------
     ORDERING & FILTERING
     ------------------------------------------------------------------------ */
  function getActivePool() {
    return state.includeBridges ? [...ALL_ENTRIES] : [...ENRICHED_FILMS];
  }

  function getOrderedBaseList() {
    if (state.mode === 'custom' && state.customPath && state.customPath.ids.length) {
      const list = state.customPath.ids.map((id) => entryById.get(id)).filter(Boolean);
      return list.map((m, idx) => ({ ...m, activeSeq: idx + 1 }));
    }

    if (state.mode === 'essential') {
      const list = ENRICHED_FILMS.filter((m) => m.essential).sort((a, b) => a.releaseOrder - b.releaseOrder);
      return list.map((m, idx) => ({ ...m, activeSeq: idx + 1 }));
    }

    let list = getActivePool();
    if (state.mode === 'chronological') {
      list.sort((a, b) => a.chronoOrder - b.chronoOrder);
    } else {
      list.sort((a, b) => a.releaseOrder - b.releaseOrder);
    }
    return list.map((m, idx) => ({ ...m, activeSeq: idx + 1 }));
  }

  function getFilteredMovies() {
    const base = getOrderedBaseList();
    const q = state.searchQuery.trim().toLowerCase();

    return base.filter((movie) => {
      if (state.seriesOnly && !movie.isSeries) return false;
      if (state.phaseFilter !== 'all' && String(movie.phase) !== state.phaseFilter) return false;
      if (state.heroFilter !== 'all' && !movie.heroes.includes(state.heroFilter)) return false;
      if (state.unwatchedOnly && state.watchedIds.has(movie.id)) return false;
      if (q) {
        const hay = [
          movie.title,
          movie.saga,
          movie.bridgeType || '',
          `phase ${movie.phase}`,
          movie.releaseYear,
          movie.timelineYear,
          movie.artifact,
          movie.heroes.join(' ')
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  /* ------------------------------------------------------------------------
     STATIC POPULATORS (HERO FILTER & INFINITY STONES MODAL)
     ------------------------------------------------------------------------ */
  let heroOptionsData = [];

  function syncHeroDropdownUI() {
    if (!els.heroDropdown || !els.heroDropdownLabel) return;
    const active = state.heroFilter !== 'all';
    els.heroDropdown.classList.toggle('has-value', active);
    if (active) {
      const entry = heroOptionsData.find(([h]) => h === state.heroFilter);
      els.heroDropdownLabel.textContent = entry ? `${entry[0]} (${entry[1]})` : state.heroFilter;
    } else {
      els.heroDropdownLabel.textContent = `All Superheroes (${heroOptionsData.length})`;
    }
    renderHeroDropdownList(els.heroDropdownSearch ? els.heroDropdownSearch.value : '');
  }

  function renderHeroDropdownList(query = '') {
    if (!els.heroDropdownList) return;
    const q = query.trim().toLowerCase();
    const filtered = q ? heroOptionsData.filter(([h]) => h.toLowerCase().includes(q)) : heroOptionsData;

    const rows = [];
    if (!q) {
      const isAll = state.heroFilter === 'all';
      rows.push(`
        <button type="button" role="option" class="custom-select-option ${isAll ? 'is-selected' : ''}" data-hero-option="all" aria-selected="${isAll}">
          <span class="custom-option-name"><span class="custom-option-check">${isAll ? '✓' : ''}</span>All Superheroes</span>
          <span class="custom-option-count">${heroOptionsData.length}</span>
        </button>
      `);
    }

    filtered.forEach(([h, c]) => {
      const isSel = state.heroFilter === h;
      rows.push(`
        <button type="button" role="option" class="custom-select-option ${isSel ? 'is-selected' : ''}" data-hero-option="${escapeHtml(h)}" aria-selected="${isSel}">
          <span class="custom-option-name"><span class="custom-option-check">${isSel ? '✓' : ''}</span>${escapeHtml(h)}</span>
          <span class="custom-option-count">${c}</span>
        </button>
      `);
    });

    els.heroDropdownList.innerHTML = rows.length
      ? rows.join('')
      : '<div class="custom-select-empty">No superhero matches your search</div>';
  }

  function rebuildHeroOptions() {
    const counts = new Map();
    getOrderedBaseList().forEach((m) => m.heroes.forEach((h) => counts.set(h, (counts.get(h) || 0) + 1)));
    heroOptionsData = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }

  function setHeroDropdownOpen(open) {
    if (!els.heroDropdown || !els.heroDropdownMenu || !els.heroDropdownBtn) return;
    els.heroDropdown.classList.toggle('is-open', open);
    els.heroDropdownBtn.setAttribute('aria-expanded', String(open));
    els.heroDropdownMenu.hidden = !open;
    if (open) {
      rebuildHeroOptions();
      if (els.heroDropdownSearch) {
        els.heroDropdownSearch.value = '';
      }
      syncHeroDropdownUI();
      requestAnimationFrame(() => els.heroDropdownSearch?.focus());
    }
  }

  function initStaticControls() {
    rebuildHeroOptions();
    syncHeroDropdownUI();

    els.stonesModalGrid.innerHTML = INFINITY_STONES.map(
      (s) => `
      <button type="button" class="stone-btn" data-stone-jump="${s.firstFilmId}">
        <span class="stone-dot" style="background:${s.color}"></span>
        <div>
          <div style="font-weight:700;font-size:0.82rem;color:var(--ink-primary);">${escapeHtml(s.name)}</div>
          <div style="font-family:var(--font-mono);font-size:0.68rem;color:var(--brass);margin:2px 0;">${escapeHtml(s.vessel)}</div>
          <div style="font-size:0.74rem;color:var(--ink-secondary);line-height:1.35;">${escapeHtml(s.firstFilmTitle)}</div>
        </div>
      </button>
    `
    ).join('');

    els.passportNameInput.value = state.fanName;
    syncLoreToggleUI();
    syncBridgesToggleUI();
    updateQuizPreview();
  }

  function syncGlideGroup(group) {
    if (!group) return;
    const pill = group.querySelector('.tab-glide-pill');
    const active = group.querySelector('.is-active:not([hidden])');
    if (!pill || !active || group.offsetWidth === 0 || active.offsetWidth === 0) return;
    pill.style.transform = `translateX(${active.offsetLeft}px)`;
    pill.style.width = `${active.offsetWidth}px`;
    pill.classList.add('is-ready');
    group.classList.add('has-glide');
  }

  function syncAllGlidePills() {
    const topbarEl = document.querySelector('.topbar');
    if (topbarEl && topbarEl.offsetHeight) {
      document.documentElement.style.setProperty('--topbar-h', `${topbarEl.offsetHeight}px`);
    }
    document.querySelectorAll('.mode-switcher, .lore-switch-tabs, .web-view-tabs, .interviews-view-tabs, .card-tab-switch').forEach((group) => {
      syncGlideGroup(group);
    });
    if (els.modeSwitcher) {
      const customActive = els.customModeTab && els.customModeTab.classList.contains('is-active');
      els.modeSwitcher.classList.toggle('is-custom-active', Boolean(customActive));
    }
    if (els.interviewsViewTabs) {
      els.interviewsViewTabs.classList.toggle('is-makers-active', state.interviewTab === 'makers');
    }
    document.querySelectorAll('.lore-switch-tabs').forEach((g) => {
      g.classList.toggle('is-fan-active', state.loreMode);
    });
  }

  function syncMainTabsUI(overlayMode = false) {
    const webOpen = overlayMode === true || overlayMode === 'web';
    const interviewsOpen = overlayMode === 'interviews';
    const anyTabOverlay = webOpen || interviewsOpen;

    els.modeBtns.forEach((b) => {
      const on = !anyTabOverlay && b.getAttribute('data-mode') === state.mode;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
    });
    if (els.openWebBtn) {
      els.openWebBtn.classList.toggle('is-active', webOpen);
      els.openWebBtn.setAttribute('aria-selected', String(webOpen));
    }
    if (els.openInterviewsBtn) {
      els.openInterviewsBtn.classList.toggle('is-active', interviewsOpen);
      els.openInterviewsBtn.setAttribute('aria-selected', String(interviewsOpen));
    }
    els.mobileModePills.forEach((b) => {
      b.classList.toggle('is-active', !anyTabOverlay && b.getAttribute('data-mode') === state.mode);
    });
    if (els.mobileWebPill) {
      els.mobileWebPill.classList.toggle('is-active', webOpen);
    }
    if (els.mobileInterviewsPill) {
      els.mobileInterviewsPill.classList.toggle('is-active', interviewsOpen);
    }
    requestAnimationFrame(syncAllGlidePills);
  }

  let pageTransitionTimer = null;
  function transitionReelSwitch(workFn, afterFn) {
    clearTimeout(pageTransitionTimer);
    els.reelContainer.classList.add('is-page-transitioning');
    if (els.orderContextRibbon) els.orderContextRibbon.classList.add('is-ribbon-transitioning');
    pageTransitionTimer = setTimeout(() => {
      workFn();
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          els.reelContainer.classList.remove('is-page-transitioning');
          if (els.orderContextRibbon) els.orderContextRibbon.classList.remove('is-ribbon-transitioning');
          if (typeof afterFn === 'function') afterFn();
        });
      });
    }, 150);
  }

  function isCompactViewport() {
    return window.innerWidth <= 880;
  }

  function syncViewportSnapMode() {
    const compact = isCompactViewport();
    const allowCssSnap = state.snapEnabled && !compact;
    document.documentElement.classList.toggle('snap-enabled', allowCssSnap);
    if (els.hudSnapBtn) {
      els.hudSnapBtn.classList.toggle('is-active', state.snapEnabled);
      els.hudSnapBtn.setAttribute('aria-pressed', String(state.snapEnabled));
      els.hudSnapBtn.textContent = state.snapEnabled ? (compact ? 'Auto' : '1-Step') : 'Free';
      els.hudSnapBtn.title = compact
        ? 'Automatically focuses and aligns each movie card after scrolling (tap for Free scroll)'
        : 'One movie per scroll or arrow key (click for Free scroll)';
    }
  }

  function syncLoreToggleUI() {
    const activeMode = state.loreMode ? 'fan' : 'newcomer';
    els.loreTabs.forEach((tab) => {
      const on = tab.getAttribute('data-lore-mode') === activeMode;
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-selected', String(on));
    });
    if (els.mobileLoreBtn) {
      els.mobileLoreBtn.textContent = state.loreMode ? '✦ Fan Lore' : '🛡 Newcomer';
      els.mobileLoreBtn.classList.toggle('is-fan-active', state.loreMode);
      els.mobileLoreBtn.setAttribute('aria-pressed', String(state.loreMode));
    }
    requestAnimationFrame(syncAllGlidePills);
  }

  function syncBridgesToggleUI() {
    els.bridgesToggleBtn.classList.toggle('is-active', state.includeBridges);
    els.bridgesToggleBtn.setAttribute('aria-pressed', String(state.includeBridges));
    els.bridgesToggleBtn.textContent = state.includeBridges
      ? '✓ +Disney+ Series'
      : `+${OFFICIAL_SERIES_COUNT} Disney+ Series`;

    if (els.seriesOnlyToggleBtn) {
      els.seriesOnlyToggleBtn.classList.toggle('is-active', state.seriesOnly);
      els.seriesOnlyToggleBtn.setAttribute('aria-pressed', String(state.seriesOnly));
    }

    els.ribbonBridgesBtn.classList.toggle('is-active', state.includeBridges);
    els.ribbonBridgesBtn.setAttribute('aria-pressed', String(state.includeBridges));
    els.ribbonBridgesBtn.textContent = state.includeBridges
      ? '✓ Disney+ Series & Bridges ON'
      : `+${BRIDGE_ENTRIES.length} Disney+ Series & Bridges`;
    els.ribbonBridgesBtn.title = state.includeBridges
      ? `All ${OFFICIAL_SERIES_COUNT} official live-action Disney+ series & 3 legacy multiverse packs are in the mix — click for 40 Movies Only`
      : `Weave all ${OFFICIAL_SERIES_COUNT} official Disney+ MCU series & 3 legacy multiverse packs into the timeline`;
  }

  function updateOrderContextUI() {
    const exp = ORDER_EXPLAINERS[state.mode] || ORDER_EXPLAINERS.release;
    els.orderContextRibbon.classList.toggle('is-chronological', state.mode === 'chronological');
    els.orderContextRibbon.classList.toggle('is-custom', state.mode === 'custom');
    els.ribbonBridgesBtn.hidden = state.mode === 'essential';

    if (state.mode === 'custom' && state.customPath) {
      const h = Math.floor(state.customPath.totalMin / 60);
      const m = state.customPath.totalMin % 60;
      els.orderContextBadge.textContent = `MY PATH · ${state.customPath.title.toUpperCase()}`;
      els.orderContextText.textContent = `${state.customPath.count} curated titles (${h}h ${String(m).padStart(2, '0')}m total · ~${state.customPath.weekends} weekend${state.customPath.weekends > 1 ? 's' : ''}) — built from your Watch Path quiz.`;
    } else if (state.mode === 'essential') {
      els.orderContextBadge.textContent = exp.badge;
      els.orderContextText.textContent = exp.text;
    } else {
      els.orderContextBadge.textContent =
        exp.badge + (state.includeBridges ? ` · FILMS + ${OFFICIAL_SERIES_COUNT} DISNEY+ SERIES` : ' · 40 MOVIES ONLY');
      els.orderContextText.textContent = exp.text;
    }
  }

  /* ------------------------------------------------------------------------
     UPDATE TOPBAR PROGRESS, HERO CTA & PASSPORT STATS
     ------------------------------------------------------------------------ */
  function computePassportData() {
    const pool = state.includeBridges ? ALL_ENTRIES : ENRICHED_FILMS;
    const watchedEntries = pool.filter((m) => state.watchedIds.has(m.id));
    const watchedCount = watchedEntries.length;
    const totalCount = pool.length;
    const totalMin = watchedEntries.reduce((sum, m) => sum + (m.runtimeMin || 120), 0);
    const hoursWatched = Math.round(totalMin / 60);

    let rank = FAN_RANKS[0];
    FAN_RANKS.forEach((r) => {
      if (watchedCount >= r.min) rank = r;
    });

    const heroCounts = new Map();
    watchedEntries.forEach((m) => {
      m.heroes.forEach((h) => heroCounts.set(h, (heroCounts.get(h) || 0) + 1));
    });
    let topHero = 'Iron Man';
    let bestC = 0;
    heroCounts.forEach((c, h) => {
      if (c > bestC) {
        bestC = c;
        topHero = h;
      }
    });

    const stones = INFINITY_STONES.map((s) => ({
      ...s,
      unlocked: state.watchedIds.has(s.firstFilmId)
    }));
    const stonesUnlocked = stones.filter((s) => s.unlocked).length;

    const base = getOrderedBaseList();
    const next = base.find((m) => !state.watchedIds.has(m.id)) || null;

    return {
      fanName: state.fanName.trim() || 'MCU Explorer',
      watchedCount,
      totalCount,
      hoursWatched,
      rank,
      topHero,
      stones,
      stonesUnlocked,
      nextTitle: next ? `#${padSeq(next.activeSeq)} ${next.title}` : 'All Titles Complete!'
    };
  }

  function updateProgressUI() {
    const data = computePassportData();
    const pct = data.totalCount ? Math.round((data.watchedCount / data.totalCount) * 100) : 0;
    els.topbarProgressFill.style.width = `${pct}%`;
    els.topbarProgressText.textContent = `${data.watchedCount} / ${data.totalCount}`;

    const base = getOrderedBaseList();
    const next = base.find((m) => !state.watchedIds.has(m.id)) || base[0];
    const modeName =
      state.mode === 'chronological'
        ? `Chronological Timeline · 1942 to Multiverse (${base.length} titles)`
        : state.mode === 'essential'
          ? `${base.length} Core Essential Movies`
          : state.mode === 'custom' && state.customPath
            ? `My Path: ${state.customPath.title} (${base.length} titles)`
            : state.includeBridges
              ? `40 Feature Films + ${OFFICIAL_SERIES_COUNT} Official Disney+ Series · Phases 1–6`
              : `${base.length} Feature Films · Phases 1–6 · Release Order`;
    els.heroKicker.textContent = `${modeName} · Official Disney+ App Links`;

    if (data.watchedCount > 0 && next) {
      els.beginJourneyBtn.textContent = `Continue at #${padSeq(next.activeSeq)} · ${next.title} ↓`;
    } else if (next) {
      els.beginJourneyBtn.textContent = `Begin at #01 · ${next.title} ↓`;
    }

    updateOrderContextUI();
  }

  /* ------------------------------------------------------------------------
     RENDER WIDESCREEN MEDIA FRAME FOR A SINGLE MOVIE SCENE
     ------------------------------------------------------------------------ */
  function renderSceneMediaHtml(movie) {
    const clips = Array.isArray(movie.clips) ? movie.clips : [];
    const activeIdx = state.activeClipByMovie.get(movie.id) || 0;
    const clip = clips[activeIdx] || clips[0];
    if (!clip) return '';

    const isPlaying = state.playingMovieId === movie.id && state.playingVideoId === clip.videoId;
    const vid = encodeURIComponent(clip.videoId);
    const thumbMax = `https://i.ytimg.com/vi/${vid}/maxresdefault.jpg`;
    const thumbHq = `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`;
    const ytWatchUrl = `https://www.youtube.com/watch?v=${vid}`;
    const moreClipsUrl = getYouTubeSearchUrl(movie);

    const frameInner = isPlaying
      ? `
        <iframe
          src="https://www.youtube.com/embed/${vid}?autoplay=1&rel=0&modestbranding=1"
          title="${escapeHtml(clip.title)}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        ></iframe>
      `
      : `
        <button
          type="button"
          class="cinema-poster-trigger"
          data-play-scene="${movie.id}"
          data-video-id="${escapeHtml(clip.videoId)}"
          aria-label="Play YouTube clip: ${escapeHtml(clip.title)}"
        >
          <img class="cinema-thumb" src="${thumbMax}" onload="if(this.naturalWidth<=120){this.onload=null;this.src='${thumbHq}';}" onerror="this.onerror=null;this.src='${thumbHq}';" alt="${escapeHtml(clip.title)}" loading="lazy" />
          <div class="cinema-scrim">
            <div class="cinema-top-row">
              <span class="cinema-clip-tag">${escapeHtml(clip.tag)}</span>
              <span class="cinema-clip-sub">YouTube Clip</span>
            </div>
            <span class="cinema-play-btn" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" style="margin-left:2px;">
                <path d="M8 5.14v14l11-7-11-7z"></path>
              </svg>
            </span>
            <div class="cinema-caption">
              <span class="cinema-clip-title">${escapeHtml(clip.title)}</span>
              <span class="cinema-clip-sub">Play Inline</span>
            </div>
          </div>
        </button>
      `;

    const hasDupTag = clips.length > 1 && clips.every((c) => c.tag === clips[0].tag);
    const clipPills = clips
      .map((c, idx) => {
        const active = idx === activeIdx ? 'is-active' : '';
        const pillText = hasDupTag ? `${c.tag} ${idx + 1}` : c.tag;
        return `
          <button
            type="button"
            class="clip-pill ${active}"
            data-select-clip="${movie.id}"
            data-clip-idx="${idx}"
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
            ${escapeHtml(pillText)}
          </button>
        `;
      })
      .join('');

    return `
      <div class="cinema-frame">${frameInner}</div>
      <div class="cinema-clips-bar">
        <div class="clip-pills">${clipPills}</div>
        <div class="clip-yt-links">
          ${isPlaying ? `<button type="button" class="clip-yt-link" style="background:none;border:none;padding:0;" data-stop-clip="${movie.id}">Close Video</button>` : ''}
          <a class="clip-yt-link" href="${ytWatchUrl}" target="_blank" rel="noopener noreferrer">YouTube ↗</a>
          <a class="clip-yt-link" href="${moreClipsUrl}" target="_blank" rel="noopener noreferrer">More Clips ↗</a>
        </div>
      </div>
    `;
  }

  function renderRecapPanelHtml(movie) {
    const recapBullets = Array.isArray(movie.recap) ? movie.recap : [];
    if (!state.openRecapIds.has(movie.id) || !recapBullets.length) return '';
    return `
      <div class="scene-recap-panel">
        <div class="scene-recap-title">Previously in the MCU (15-Sec Spoiler-Free Recap)</div>
        <ul>${recapBullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>
      </div>
    `;
  }

  function refreshSceneMedia(movieId) {
    const movie = entryById.get(movieId);
    const sceneEl = document.getElementById(`scene-${movieId}`);
    if (!movie || !sceneEl) return;
    const mediaBox = sceneEl.querySelector('.scene-media');
    if (mediaBox) mediaBox.innerHTML = renderSceneMediaHtml(movie) + renderRecapPanelHtml(movie);
  }

  /* ------------------------------------------------------------------------
     RENDER LEFT PRECISION SCRUBBER RAIL
     ------------------------------------------------------------------------ */
  function renderScrubber() {
    const dotsHtml = visibleMovies
      .map((m, idx) => {
        const watched = state.watchedIds.has(m.id) ? 'is-watched' : '';
        const ess = m.essential ? 'is-essential' : '';
        const active = idx === 0 ? 'is-active' : '';
        return `
          <button
            type="button"
            class="scrubber-dot ${ess} ${watched} ${active}"
            data-scrub-id="${m.id}"
            aria-label="Jump to #${padSeq(m.activeSeq)} ${escapeHtml(m.title)}"
          >
            <span class="scrubber-dot-tip">#${padSeq(m.activeSeq)} · ${escapeHtml(m.title)}</span>
          </button>
        `;
      })
      .join('');

    els.scrubberTrack.innerHTML = `
      <div class="scrubber-line" aria-hidden="true">
        <div class="scrubber-line-fill" id="scrubberLineFill"></div>
      </div>
      ${dotsHtml}
    `;
  }

  /* ------------------------------------------------------------------------
     BEHIND THE SCENES ARCHIVE PANE & INLINE SMOOTH CARD TAB SWITCHER
     ------------------------------------------------------------------------ */
  const BTS_CAT_META = {
    incident: { label: '⚡ On-Set Incident', short: '⚡ Incidents', cls: 'is-incident' },
    stunt: { label: '🎬 Stunt, VFX & Craft', short: '🎬 Stunts/VFX', cls: 'is-stunt' },
    cast: { label: '🎭 Cast & Improv', short: '🎭 Cast', cls: 'is-cast' },
    money: { label: '💰 Money & Records', short: '💰 Records', cls: 'is-money' }
  };

  function isMovieUpcoming(movie) {
    return movie.id === 'avengers-doomsday' || movie.id === 'avengers-secret-wars';
  }

  function getMovieBtsFacts(movieId) {
    const bts = BTS_MAP[movieId];
    if (!bts) return { facts: [], hasSpoilerGate: false };

    const extra = Array.isArray(BTS_EXTRA_MAP[movieId]) ? BTS_EXTRA_MAP[movieId] : [];
    const facts = [
      {
        cat: 'incident',
        title: 'Wild On-Set Incident',
        text: !state.loreMode && bts.spoilerSafeIncident ? bts.spoilerSafeIncident : bts.incident,
        hasSpoiler: Boolean(bts.spoilerSafeIncident)
      },
      {
        cat: 'stunt',
        title: 'Mind-Blowing Production Secret',
        text: !state.loreMode && bts.spoilerSafeMindBlower ? bts.spoilerSafeMindBlower : bts.mindBlower,
        hasSpoiler: Boolean(bts.spoilerSafeMindBlower)
      },
      {
        cat: 'money',
        title: 'Record & Cultural Legacy',
        text: bts.legacy,
        hasSpoiler: false
      },
      ...extra.map((item) => ({
        cat: item.cat || 'stunt',
        title: item.title,
        text: !state.loreMode && item.safe ? item.safe : item.text,
        hasSpoiler: Boolean(item.safe)
      }))
    ];

    const hasSpoilerGate = facts.some((f) => f.hasSpoiler);
    return { facts, hasSpoilerGate };
  }

  function renderBtsFactCardsHtml(facts) {
    const total = facts.length;
    return facts
      .map((fact, idx) => {
        const meta = BTS_CAT_META[fact.cat] || BTS_CAT_META.stunt;
        return `
          <div class="bts-fact-card ${meta.cls}">
            <div class="bts-fact-head">
              <span class="bts-fact-label">${meta.label}</span>
              <span class="bts-fact-num">${padSeq(idx + 1)} / ${padSeq(total)}</span>
            </div>
            <div class="bts-fact-title">${escapeHtml(fact.title)}</div>
            <p class="bts-fact-text">${escapeHtml(fact.text)}</p>
          </div>
        `;
      })
      .join('');
  }

  function renderSceneBtsHtml(movie) {
    const bts = BTS_MAP[movie.id];
    if (!bts) return '';

    const upcoming = isMovieUpcoming(movie);
    const isSeries = Boolean(movie.isBridge && bts.boxOffice === 'Disney+ Original');
    const { facts: allFacts, hasSpoilerGate } = getMovieBtsFacts(movie.id);
    const activeCat = state.btsCatByMovie.get(movie.id) || 'all';

    const catCounts = { incident: 0, stunt: 0, cast: 0, money: 0 };
    allFacts.forEach((f) => {
      if (catCounts[f.cat] !== undefined) catCounts[f.cat] += 1;
    });

    const filteredFacts = activeCat === 'all' ? allFacts : allFacts.filter((f) => f.cat === activeCat);

    const boxOfficeCaption = isSeries
      ? 'Streaming platform'
      : upcoming
        ? 'Theatrical premiere'
        : 'Worldwide gross';

    const ratioPct = Math.max(8, Math.min(100, Number(bts.ratioPct) || 30));
    const showMoneyBar = !upcoming && !isSeries && ratioPct < 100;
    const barCaptionLeft = `Budget (${bts.budget})`;
    const barCaptionRight = `${bts.boxOffice} Global Box Office`;

    const barHtml = showMoneyBar
      ? `
        <div class="bts-ratio-card" aria-label="Production budget compared to worldwide box office">
          <div class="bts-ratio-head">
            <span>${escapeHtml(barCaptionLeft)}</span>
            <strong class="is-tone-${escapeHtml(bts.roiTone)}">${escapeHtml(barCaptionRight)}</strong>
          </div>
          <div class="bts-ratio-track">
            <span class="bts-ratio-budget" style="width:${ratioPct}%" title="Production budget share"></span>
            <span class="bts-ratio-gross is-tone-${escapeHtml(bts.roiTone)}" style="width:${100 - ratioPct}%" title="Box office surplus"></span>
          </div>
        </div>
      `
      : `
        <div class="bts-ratio-card is-milestone">
          <div class="bts-ratio-head">
            <span>${upcoming ? 'Upcoming Release Milestone' : isSeries ? 'Streaming Milestone' : 'Box Office Context'}</span>
            <strong class="is-tone-${escapeHtml(bts.roiTone)}">${escapeHtml(bts.returnVal)}</strong>
          </div>
          <div class="bts-milestone-sub">${escapeHtml(bts.returnSub)}</div>
        </div>
      `;

    const spoilerShieldHtml =
      hasSpoilerGate && !state.loreMode
        ? `<button type="button" class="bts-spoiler-chip" data-bts-enable-lore="true" title="Switch to Fan Lore to unlock uncensored behind-the-scenes twists">🛡 Spoiler-safe · Unlock twists ✦</button>`
        : '';

    const disneyLabel = upcoming
      ? 'Disney+ Hub'
      : 'Disney+';

    const catPillsHtml = [
      { key: 'all', label: `All (${allFacts.length})` },
      { key: 'incident', label: `⚡ Incidents (${catCounts.incident})` },
      { key: 'stunt', label: `🎬 Stunts/VFX (${catCounts.stunt})` },
      { key: 'cast', label: `🎭 Cast (${catCounts.cast})` },
      { key: 'money', label: `💰 Records (${catCounts.money})` }
    ]
      .filter((c) => c.key === 'all' || catCounts[c.key] > 0)
      .map(
        (c) => `
          <button
            type="button"
            class="bts-cat-pill ${activeCat === c.key ? 'is-active' : ''}"
            data-bts-cat="${c.key}"
            data-bts-movie="${movie.id}"
            aria-pressed="${activeCat === c.key}"
          >${c.label}</button>
        `
      )
      .join('');

    const scrollCueHtml =
      filteredFacts.length > 2
        ? `<button type="button" class="bts-scroll-cue-btn" data-bts-scroll-next="${movie.id}" title="Scroll through all ${filteredFacts.length} behind-the-scenes facts">↓ Scroll · ${filteredFacts.length} Facts</button>`
        : '';

    return `
      <div class="scene-bts-grid">
        <div class="bts-left">
          <div class="bts-header-block">
            <span class="bts-kicker">BEHIND THE SCENES · ${allFacts.length} ARCHIVAL FACTS</span>
            <h3 class="scene-title bts-title">${escapeHtml(movie.title)}</h3>
          </div>

          <div class="bts-stats-grid">
            <div class="bts-stat-tile">
              <span class="bts-stat-label">Budget</span>
              <strong class="bts-stat-value">${escapeHtml(bts.budget)}</strong>
              <span class="bts-stat-sub">Production cost</span>
            </div>
            <div class="bts-stat-tile">
              <span class="bts-stat-label">${upcoming ? 'Release' : isSeries ? 'Format' : 'Box Office'}</span>
              <strong class="bts-stat-value">${escapeHtml(bts.boxOffice)}</strong>
              <span class="bts-stat-sub">${escapeHtml(boxOfficeCaption)}</span>
            </div>
            <div class="bts-stat-tile is-tone-${escapeHtml(bts.roiTone)}">
              <span class="bts-stat-label">${upcoming ? 'Momentum' : isSeries ? 'Impact' : 'Return'}</span>
              <strong class="bts-stat-value">${escapeHtml(bts.returnVal)}</strong>
              <span class="bts-stat-sub">${escapeHtml(bts.returnSub)}</span>
            </div>
          </div>

          ${barHtml}

          <div class="bts-meta-pills">
            <span class="bts-meta-pill" title="Primary filming locations">📍 ${escapeHtml(bts.locations)}</span>
            <span class="bts-meta-pill is-award" title="Awards & records">★ ${escapeHtml(bts.award)}</span>
          </div>

          <div class="bts-actions">
            <button type="button" class="bts-back-btn" data-card-tab="story" data-card-movie="${movie.id}">
              ← Story &amp; Clips
            </button>
            <a
              href="${movie.disneyUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-disney btn-sm"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v14l11-7-11-7z"></path></svg>
              ${disneyLabel}
            </a>
            <button type="button" class="bts-vault-btn" data-open-bts-dossier="${movie.id}" title="Read all ${allFacts.length} facts in the full-height Vault Drawer">
              Full Vault ↗
            </button>
            ${spoilerShieldHtml}
          </div>
        </div>

        <div class="bts-right">
          <div class="bts-feed-bar" role="group" aria-label="Filter behind the scenes facts">
            ${catPillsHtml}
          </div>
          <div class="bts-scroll-shell">
            <div class="bts-facts-scroll" data-bts-scroll="${movie.id}" tabindex="0" aria-label="${escapeHtml(movie.title)} behind the scenes facts list">
              ${renderBtsFactCardsHtml(filteredFacts)}
            </div>
            ${scrollCueHtml}
          </div>
        </div>
      </div>
    `;
  }

  function setBtsCategory(movieId, cat) {
    state.btsCatByMovie.set(movieId, cat);
    const sceneEl = document.getElementById(`scene-${movieId}`);
    if (!sceneEl) return;

    const { facts: allFacts } = getMovieBtsFacts(movieId);
    const filteredFacts = cat === 'all' ? allFacts : allFacts.filter((f) => f.cat === cat);

    sceneEl.querySelectorAll('.bts-cat-pill[data-bts-cat]').forEach((btn) => {
      const on = btn.getAttribute('data-bts-cat') === cat;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });

    const scrollBox = sceneEl.querySelector('.bts-facts-scroll');
    if (scrollBox) {
      scrollBox.innerHTML = renderBtsFactCardsHtml(filteredFacts);
      scrollBox.scrollTop = 0;
      scrollBox.classList.remove('is-bts-filter-flash');
      void scrollBox.offsetWidth;
      scrollBox.classList.add('is-bts-filter-flash');
    }

    const cueBtn = sceneEl.querySelector('.bts-scroll-cue-btn');
    if (cueBtn) {
      if (filteredFacts.length <= 2) {
        cueBtn.hidden = true;
      } else {
        cueBtn.hidden = false;
        cueBtn.classList.remove('is-at-bottom');
        cueBtn.textContent = `↓ Scroll · ${filteredFacts.length} Facts`;
      }
    }
  }

  function setCardTab(movieId, tabName) {
    const nextTab = tabName === 'bts' ? 'bts' : 'story';
    const currentTab = state.cardTabByMovie.get(movieId) || 'story';
    if (currentTab === nextTab) return;

    const sceneEl = document.getElementById(`scene-${movieId}`);
    const movie = entryById.get(movieId);
    if (!sceneEl || !movie) return;

    state.cardTabByMovie.set(movieId, nextTab);

    // Cleanly stop any playing YouTube video on this card when flipping to Behind the Scenes
    if (nextTab === 'bts' && state.playingMovieId === movieId) {
      state.playingMovieId = null;
      state.playingVideoId = null;
      refreshSceneMedia(movieId);
    }

    const tabSwitch = sceneEl.querySelector('.card-tab-switch');
    if (tabSwitch) {
      tabSwitch.classList.toggle('is-bts-active', nextTab === 'bts');
      tabSwitch.querySelectorAll('.card-tab-btn').forEach((btn) => {
        const on = btn.getAttribute('data-card-tab') === nextTab;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-selected', String(on));
      });
      syncGlideGroup(tabSwitch);
    }

    const storyPane = sceneEl.querySelector('.scene-story-grid');
    const btsPane = sceneEl.querySelector('.scene-bts-pane');
    if (!storyPane || !btsPane) return;

    if (nextTab === 'bts') {
      btsPane.innerHTML = renderSceneBtsHtml(movie);
      storyPane.hidden = true;
      btsPane.hidden = false;
      btsPane.classList.remove('is-card-pane-entering');
      void btsPane.offsetWidth;
      btsPane.classList.add('is-card-pane-entering');
    } else {
      btsPane.hidden = true;
      storyPane.hidden = false;
      storyPane.classList.remove('is-card-pane-entering');
      void storyPane.offsetWidth;
      storyPane.classList.add('is-card-pane-entering');
    }
  }

  /* ------------------------------------------------------------------------
     RENDER FULL-STAGE VERTICAL CINEMA REEL
     ------------------------------------------------------------------------ */
  function renderReel() {
    visibleMovies = getFilteredMovies();
    els.filterSummary.textContent = `${visibleMovies.length} title${visibleMovies.length === 1 ? '' : 's'}`;
    if (els.filterResetBtn) {
      const hasActiveFilter =
        state.phaseFilter !== 'all' ||
        state.heroFilter !== 'all' ||
        Boolean(state.searchQuery.trim()) ||
        state.unwatchedOnly ||
        state.seriesOnly;
      els.filterResetBtn.hidden = !hasActiveFilter;
    }
    updateProgressUI();
    renderScrubber();

    if (!visibleMovies.length) {
      els.reelContainer.innerHTML = `
        <div class="empty-reel">
          <h2>No Marvel Titles Match</h2>
          <p>Try clearing your search or switching back to all phases.</p>
          <button type="button" class="btn btn-primary" id="clearFiltersBtn">Reset Filters</button>
        </div>
      `;
      sceneEls = [];
      document.getElementById('clearFiltersBtn')?.addEventListener('click', resetFilters);
      return;
    }

    const parts = [];
    let lastDividerKey = null;
    let shownMultiverseInterlude = false;

    const phaseSubtitles = {
      1: 'Origins & The First Assembly',
      2: 'Expanding the Cosmos',
      3: 'The Infinity War Climax',
      4: 'New Heroes & Reality Cracks',
      5: 'Kang, The Void & Colliding Worlds',
      6: 'Doomsday & Secret Wars'
    };

    const isChronoMode = state.mode === 'chronological' || (state.mode === 'custom' && state.customPath?.chrono);

    visibleMovies.forEach((movie, idx) => {
      // Visual Multiverse Saga Interlude right before Phase 4
      if (
        !shownMultiverseInterlude &&
        movie.saga === 'Multiverse Saga' &&
        idx > 0 &&
        state.phaseFilter === 'all' &&
        !state.searchQuery.trim()
      ) {
        shownMultiverseInterlude = true;
        parts.push(`
          <div class="saga-interlude" aria-label="Saga II: The Multiverse Saga">
            <div class="saga-interlude-bg" aria-hidden="true"></div>
            <div class="saga-interlude-scrim" aria-hidden="true"></div>
            <div class="saga-interlude-inner">
              <span class="reel-chapter-kicker">Saga II · Phases 4–6</span>
              <h2>The Multiverse Saga</h2>
              <p>Following the fallout of Endgame, alternate Spider-Men, colliding universes, Thunderbolts*, and the Fantastic Four converge toward Avengers: Doomsday.</p>
            </div>
          </div>
        `);
      }

      // Chapter / In-Universe Era Divider
      const dividerKey = isChronoMode
        ? movie.chronoEra || movie.saga
        : `phase-${movie.phase}`;

      if (dividerKey !== lastDividerKey) {
        lastDividerKey = dividerKey;
        const kicker = isChronoMode
          ? `TIMELINE ERA · ${movie.saga.toUpperCase()}`
          : `${movie.saga} · Phase ${movie.phase}`;
        const heading = isChronoMode
          ? movie.chronoEra || movie.saga
          : `Phase ${movie.phase} — ${phaseSubtitles[movie.phase] || ''}`;

        parts.push(`
          <div class="reel-chapter-divider">
            <span class="reel-chapter-line" aria-hidden="true"></span>
            <div class="reel-chapter-badge">
              <div class="reel-chapter-kicker">${escapeHtml(kicker)}</div>
              <h2 class="reel-chapter-title">${escapeHtml(heading)}</h2>
            </div>
            <span class="reel-chapter-line" aria-hidden="true"></span>
          </div>
        `);
      }

      const isWatched = state.watchedIds.has(movie.id);
      const isUpcoming = isMovieUpcoming(movie);
      const isRecapOpen = state.openRecapIds.has(movie.id);
      const hasBts = Boolean(BTS_MAP[movie.id]);
      const btsFactCount = hasBts ? 3 + (Array.isArray(BTS_EXTRA_MAP[movie.id]) ? BTS_EXTRA_MAP[movie.id].length : 0) : 0;
      const activeCardTab = hasBts && state.cardTabByMovie.get(movie.id) === 'bts' ? 'bts' : 'story';
      const disneyLabel = isUpcoming
        ? 'Disney+ Marvel Hub'
        : movie.isBridge
          ? 'Watch on Disney+'
          : 'Watch on Disney+ App';

      const accentGrad = `linear-gradient(90deg, transparent 0%, ${movie.palette[0]} 25%, ${movie.palette[1]} 75%, transparent 100%)`;

      const chronoWarnHtml =
        isChronoMode && movie.chronoSpoilerWarn
          ? `<div class="chrono-spoiler-pill">🛡 ${escapeHtml(movie.chronoSpoilerWarn)}</div>`
          : '';

      const bridgeHintHtml =
        !movie.isBridge && !state.includeBridges && movie.bridgeHint && movie.phase >= 4
          ? `<div class="bridge-hint-chip">◈ ${escapeHtml(movie.bridgeHint)}</div>`
          : '';

      const loreHtml =
        state.loreMode && movie.lore
          ? `<div class="scene-lore-strip"><strong>✦ Fan Lore</strong>${escapeHtml(movie.lore.easterEgg)}</div>`
          : '';

      const recapBullets = Array.isArray(movie.recap) ? movie.recap : [];
      const recapPanelHtml =
        isRecapOpen && recapBullets.length
          ? `
            <div class="scene-recap-panel">
              <div class="scene-recap-title">Previously in the MCU (15-Sec Spoiler-Free Recap)</div>
              <ul>${recapBullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>
            </div>
          `
          : '';

      const movieCrossovers = CROSSOVERS_LIST.filter(
        (c) => c.movieId === movie.id && (state.loreMode || !c.spoiler)
      );
      const guestNames = movieCrossovers.slice(0, 2).map((c) => c.hero.split(' (')[0]);
      const guestTagHtml = guestNames.length
        ? `<button type="button" class="scene-tag is-guest" data-open-dossier="${movie.id}" title="Click to see why guest superheroes appear in ${escapeHtml(movie.title)}">⚡ Guest: ${escapeHtml(guestNames.join(' · '))}${movieCrossovers.length > 2 ? ` +${movieCrossovers.length - 2}` : ''}</button>`
        : '';

      const cardTabSwitchHtml = hasBts
        ? `
          <div class="card-tab-switch ${activeCardTab === 'bts' ? 'is-bts-active' : ''}" role="tablist" aria-label="${escapeHtml(movie.title)} card view">
            <span class="tab-glide-pill" aria-hidden="true"></span>
            <button
              type="button"
              role="tab"
              class="card-tab-btn ${activeCardTab === 'story' ? 'is-active' : ''}"
              data-card-tab="story"
              data-card-movie="${movie.id}"
              aria-selected="${activeCardTab === 'story'}"
            >
              Story &amp; Clips
            </button>
            <button
              type="button"
              role="tab"
              class="card-tab-btn is-bts-tab ${activeCardTab === 'bts' ? 'is-active' : ''}"
              data-card-tab="bts"
              data-card-movie="${movie.id}"
              aria-selected="${activeCardTab === 'bts'}"
              title="Budget, worldwide box office & ${btsFactCount} mind-blowing behind-the-scenes facts"
            >
              <span class="bts-tab-spark" aria-hidden="true">✦</span> Behind the Scenes <span class="bts-tab-count">${btsFactCount}</span>
            </button>
          </div>
        `
        : '';

      parts.push(`
        <article
          class="reel-scene ${idx === 0 ? 'is-focused' : ''}"
          id="scene-${movie.id}"
          data-movie-id="${movie.id}"
          data-scene-index="${idx}"
          style="--focus: ${idx === 0 ? '1' : '0.2'};"
        >
          <div class="reel-scene-card">
            <div class="reel-scene-accent" style="background: ${accentGrad};" aria-hidden="true"></div>
            <div class="scene-watermark" aria-hidden="true">${padSeq(movie.activeSeq)}</div>

            <div class="scene-card-topbar">
              <div class="scene-meta-top">
                <span class="scene-seq-pill">#${padSeq(movie.activeSeq)} / ${padSeq(visibleMovies.length)}</span>
                ${
                  movie.isBridge
                    ? `<span class="bridge-type-badge ${movie.isLegacy ? 'is-legacy' : ''}">${escapeHtml(movie.bridgeType)}</span><span>·</span><span>Phase ${movie.phase}</span>`
                    : `<span>Phase ${movie.phase}</span>`
                }
                <span>·</span>
                <span>${movie.releaseYear}</span>
                <span>·</span>
                <span>Story: ${escapeHtml(movie.timelineYear)}</span>
                ${movie.essential ? '<span class="scene-essential-dot">Essential</span>' : ''}
              </div>
              ${cardTabSwitchHtml}
            </div>

            <div class="scene-pane-stage">
              <div class="scene-story-grid" ${activeCardTab === 'bts' ? 'hidden' : ''}>
                <div class="scene-copy">
                  <h3 class="scene-title">${escapeHtml(movie.title)}</h3>
                  <p class="scene-hook">${escapeHtml(movie.starterHook || movie.hook || '')}</p>
                  ${chronoWarnHtml}
                  ${loreHtml || `<p class="scene-why">${escapeHtml(movie.whyItMatters)}</p>`}
                  ${bridgeHintHtml}

                  <div class="scene-tags">
                    <span class="scene-tag">${formatRuntime(movie.runtimeMin)}</span>
                    <span class="scene-tag is-artifact">★ ${escapeHtml(movie.artifact)}</span>
                    ${guestTagHtml}
                  </div>

                  <div class="scene-actions">
                    <a
                      href="${movie.disneyUrl}"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="btn btn-disney btn-sm"
                      title="Opens directly in the Disney+ app on mobile or DisneyPlus.com on desktop"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v14l11-7-11-7z"></path></svg>
                      ${disneyLabel}
                    </a>

                    ${
                      recapBullets.length
                        ? `<button type="button" class="recap-toggle-btn ${isRecapOpen ? 'is-open' : ''}" data-toggle-recap="${movie.id}" aria-expanded="${isRecapOpen}">
                            ${isRecapOpen ? 'Hide Recap' : '↺ 15s Recap'}
                          </button>`
                        : ''
                    }

                    <button
                      type="button"
                      class="watch-pill-btn ${isWatched ? 'is-watched' : ''}"
                      data-toggle-watch="${movie.id}"
                      aria-pressed="${isWatched}"
                    >
                      ${isWatched ? '✓ Watched' : 'Mark Watched'}
                    </button>

                    <button type="button" class="scene-more-btn" data-open-dossier="${movie.id}">
                      ${state.loreMode ? 'Full Lore & Credits →' : 'Connections & Credits →'}
                    </button>
                  </div>
                </div>

                <div class="scene-media">
                  ${renderSceneMediaHtml(movie)}
                  ${recapPanelHtml}
                </div>
              </div>

              <div class="scene-bts-pane" ${activeCardTab === 'bts' ? '' : 'hidden'}>
                ${activeCardTab === 'bts' ? renderSceneBtsHtml(movie) : ''}
              </div>
            </div>

            ${renderStoryChainHtml(movie)}
          </div>
        </article>
      `);
    });

    els.reelContainer.innerHTML = parts.join('');
    sceneEls = Array.from(els.reelContainer.querySelectorAll('.reel-scene'));

    requestAnimationFrame(() => {
      updateReelPhysics();
      syncAllGlidePills();
    });
  }

  function renderStoryChainHtml(movie) {
    const ordered = getOrderedBaseList();
    const seqMap = new Map(ordered.map((m) => [m.id, m.activeSeq]));
    const activeIds = new Set(getActivePool().map((m) => m.id));

    const prereqAll = movie.watchBefore
      .filter((id) => activeIds.has(id))
      .map((id) => entryById.get(id))
      .filter(Boolean);
    const prereqShown = prereqAll.slice(0, 2);
    const prereqExtra = prereqAll.length - prereqShown.length;
    const prereqPills =
      prereqShown
        .map((m) => {
          const seq = seqMap.get(m.id) || Math.round(m.releaseOrder);
          return `<button type="button" class="chain-pill is-prereq" data-chain-jump="${m.id}" title="Jump to prerequisite: ${escapeHtml(m.title)}"><span class="chain-pill-seq">#${padSeq(seq)}</span><span class="chain-pill-name">${escapeHtml(m.title)}</span></button>`;
        })
        .join('') +
      (prereqExtra > 0
        ? `<button type="button" class="chain-pill is-prereq is-more" data-open-web-for="${movie.id}" title="View all ${prereqAll.length} prerequisites in the Story Web">+${prereqExtra} in Web</button>`
        : '');

    const sequelAll = movie.leadsInto
      .filter((id) => activeIds.has(id))
      .map((id) => entryById.get(id))
      .filter(Boolean);
    const sequelShown = sequelAll.slice(0, 2);
    const sequelExtra = sequelAll.length - sequelShown.length;
    const sequelPills =
      sequelShown
        .map((m) => {
          const seq = seqMap.get(m.id) || Math.round(m.releaseOrder);
          return `<button type="button" class="chain-pill is-sequel" data-chain-jump="${m.id}" title="Jump to what this unlocks: ${escapeHtml(m.title)}"><span class="chain-pill-name">${escapeHtml(m.title)}</span><span class="chain-pill-seq">#${padSeq(seq)}</span></button>`;
        })
        .join('') +
      (sequelExtra > 0
        ? `<button type="button" class="chain-pill is-sequel is-more" data-open-web-for="${movie.id}" title="View all ${sequelAll.length} sequels in the Story Web">+${sequelExtra} in Web</button>`
        : '');

    const arrowSvg = `<svg class="chain-arrow" width="18" height="12" viewBox="0 0 24 12" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><line x1="0" y1="6" x2="20" y2="6"/><polyline points="15 1 21 6 15 11"/></svg>`;

    return `
      <div class="story-chain-strip" aria-label="How this movie connects to the Marvel story">
        <div class="chain-col">
          <span class="chain-label is-prereq">Builds On</span>
          <div class="chain-pills">
            ${prereqPills || '<span class="chain-empty">Origin starting point</span>'}
          </div>
        </div>
        ${arrowSvg}
        <div class="chain-col is-center">
          <span class="chain-label">How It Fits The Puzzle</span>
          <span class="chain-bridge-text">${escapeHtml(movie.storyLink || movie.whyItMatters)}</span>
        </div>
        ${arrowSvg}
        <div class="chain-col is-right">
          <span class="chain-label is-sequel">Unlocks Next</span>
          <div class="chain-pills">
            ${sequelPills || '<span class="chain-empty">Saga climax chapter</span>'}
          </div>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     CONTINUOUS FRAME-ACCURATE SCROLL FOCUS & LIVING AMBIENT AURA ENGINE
     ------------------------------------------------------------------------ */
  function updateReelPhysics() {
    rafPending = false;
    if (!sceneEls.length) return;

    const vh = window.innerHeight;
    const viewportCenter = vh * 0.5;
    const spread = Math.max(vh * 0.62, 420);

    const reelRect = els.reelSection.getBoundingClientRect();
    const inReel = reelRect.top < vh * 0.72;
    els.scrubberRail.classList.toggle('is-visible', inReel);
    els.reelHud.classList.toggle('is-visible', inReel);
    const legendHud = document.getElementById('scrubberLegendHud');
    if (legendHud) legendHud.classList.toggle('is-visible', inReel);

    let closestIdx = 0;
    let closestAbs = Infinity;
    let bestCompactScore = -1;
    const compact = isCompactViewport();
    const topbarH = compact ? (document.querySelector('.topbar')?.offsetHeight || 98) : 60;
    const safeTop = topbarH + 10;
    const visibleH = Math.max(220, vh - safeTop);
    const compactAnchorY = safeTop + visibleH * 0.34;

    sceneEls.forEach((el, idx) => {
      const rect = el.getBoundingClientRect();

      if (compact) {
        const card = el.querySelector('.reel-scene-card') || el;
        const cRect = card.getBoundingClientRect();
        const visTop = Math.max(cRect.top, safeTop);
        const visBot = Math.min(cRect.bottom, vh);
        const overlap = Math.max(0, visBot - visTop);
        const coversAnchor = cRect.top <= compactAnchorY && cRect.bottom >= compactAnchorY;
        const anchorDist = Math.abs((cRect.top + Math.min(cRect.height * 0.38, visibleH * 0.4)) - compactAnchorY);
        const score = (coversAnchor ? 10000 : 0) + overlap * 4 - anchorDist * 0.25;

        if (score > bestCompactScore) {
          bestCompactScore = score;
          closestIdx = idx;
        }

        const denom = Math.max(120, Math.min(cRect.height, visibleH * 0.62));
        const rawFocus = Math.max(0, Math.min(1, overlap / denom));
        const easedMobile = 0.5 - 0.5 * Math.cos(rawFocus * Math.PI);
        el.style.setProperty('--focus', easedMobile.toFixed(3));
        el.style.setProperty('--parallax', '0px');
        return;
      }

      const center = rect.top + rect.height * 0.5;
      const dist = center - viewportCenter;
      const absDist = Math.abs(dist);

      if (absDist < closestAbs) {
        closestAbs = absDist;
        closestIdx = idx;
      }

      if (rect.bottom < -vh || rect.top > vh * 2) return;

      const norm = Math.max(-1, Math.min(1, dist / spread));
      const absNorm = Math.abs(norm);
      const adjusted = absNorm <= 0.14 ? 0 : (absNorm - 0.14) / 0.86;
      const linear = 1 - Math.min(1, adjusted);
      const eased = 0.5 - 0.5 * Math.cos(linear * Math.PI);
      const parallaxPx = (norm * 40).toFixed(1);

      el.style.setProperty('--focus', eased.toFixed(3));
      el.style.setProperty('--parallax', `${parallaxPx}px`);
    });

    const focusedMovie = visibleMovies[closestIdx];
    if (!focusedMovie) return;

    if (state.playingMovieId && state.playingMovieId !== focusedMovie.id) {
      const prevPlaying = state.playingMovieId;
      state.playingMovieId = null;
      state.playingVideoId = null;
      refreshSceneMedia(prevPlaying);
    }

    if (Date.now() >= stepSyncLockUntil) {
      if (!inReel) {
        currentStepIdx = -1;
      } else {
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
        currentStepIdx = atBottom ? visibleMovies.length : closestIdx;
      }
    }

    if (state.focusedId !== focusedMovie.id) {
      state.focusedId = focusedMovie.id;

      sceneEls.forEach((el, i) => {
        el.classList.toggle('is-focused', i === closestIdx);
      });

      document.documentElement.style.setProperty('--aura-a', focusedMovie.palette[0]);
      document.documentElement.style.setProperty('--aura-b', focusedMovie.palette[1]);

      const prereqSet = new Set(focusedMovie.watchBefore);
      const sequelSet = new Set(focusedMovie.leadsInto);
      const dots = els.scrubberTrack.querySelectorAll('.scrubber-dot');
      dots.forEach((d, i) => {
        const dotId = d.getAttribute('data-scrub-id');
        const isActive = i === closestIdx;
        const isPrereq = prereqSet.has(dotId);
        const isSequel = sequelSet.has(dotId);
        d.classList.toggle('is-active', isActive);
        d.classList.toggle('is-prereq', isPrereq);
        d.classList.toggle('is-sequel', isSequel);

        const tip = d.querySelector('.scrubber-dot-tip');
        const m = visibleMovies[i];
        if (tip && m) {
          let badge = '';
          if (isActive) {
            badge = '<span class="tip-color-dot is-now"></span><span class="tip-color-meta">Now viewing</span>';
          } else if (isPrereq) {
            badge = '<span class="tip-color-dot is-prereq"></span><span class="tip-color-meta">Builds into this film</span>';
          } else if (isSequel) {
            badge = '<span class="tip-color-dot is-next"></span><span class="tip-color-meta">Unlocks next</span>';
          } else if (state.watchedIds.has(dotId)) {
            badge = '<span class="tip-color-dot is-watched"></span><span class="tip-color-meta">Watched</span>';
          } else if (m.essential) {
            badge = '<span class="tip-color-meta" style="color:var(--brass);opacity:0.85;">Essential</span>';
          }
          tip.innerHTML = badge
            ? `${badge}<span class="tip-sep">·</span><span>#${padSeq(m.activeSeq)} ${escapeHtml(m.title)}</span>`
            : `#${padSeq(m.activeSeq)} · ${escapeHtml(m.title)}`;
        }
      });
      const fillEl = document.getElementById('scrubberLineFill');
      if (fillEl) {
        const pct = visibleMovies.length > 1 ? (closestIdx / (visibleMovies.length - 1)) * 100 : 100;
        fillEl.style.height = `${pct}%`;
      }

      els.hudCounter.textContent = `${padSeq(closestIdx + 1)} / ${padSeq(visibleMovies.length)}`;
      els.hudPrevBtn.disabled = closestIdx <= 0;
      els.hudNextBtn.disabled = closestIdx >= visibleMovies.length - 1;
    }
  }

  function schedulePhysics() {
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(updateReelPhysics);
    }
  }

  function stepToIndex(targetIdx) {
    if (!visibleMovies.length) return;
    const clamped = Math.max(-1, Math.min(visibleMovies.length, targetIdx));
    currentStepIdx = clamped;
    stepSyncLockUntil = Date.now() + 720;

    if (clamped === -1) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (clamped >= visibleMovies.length) {
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
      return;
    }

    const movie = visibleMovies[clamped];
    const targetEl = document.getElementById(`scene-${movie.id}`);
    if (!targetEl) return;

    els.hudCounter.textContent = `${padSeq(clamped + 1)} / ${padSeq(visibleMovies.length)}`;
    els.hudPrevBtn.disabled = clamped <= 0;
    els.hudNextBtn.disabled = clamped >= visibleMovies.length - 1;

    if (isCompactViewport()) {
      const topbarH = document.querySelector('.topbar')?.offsetHeight || 104;
      const targetCard = targetEl.querySelector('.reel-scene-card') || targetEl;
      const top = targetCard.getBoundingClientRect().top + window.scrollY - topbarH - 10;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    } else {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function stepByDelta(direction) {
    if (!visibleMovies.length) return;
    if (currentStepIdx === -1 && direction > 0) {
      stepToIndex(0);
      return;
    }
    if (currentStepIdx === -1 && direction < 0) return;

    const nextIdx = currentStepIdx + direction;
    if (nextIdx < -1 || nextIdx > visibleMovies.length) return;
    stepToIndex(nextIdx);
  }

  function scrollToMovie(movieId) {
    let idx = visibleMovies.findIndex((m) => m.id === movieId);
    if (idx === -1) {
      const target = entryById.get(movieId);
      if (target && target.isBridge && !state.includeBridges) {
        state.includeBridges = true;
        syncBridgesToggleUI();
        savePrefs();
      }
      resetFilters(false);
      if (state.mode === 'essential' || state.mode === 'custom') {
        setMode('release', false);
      }
      renderReel();
      idx = visibleMovies.findIndex((m) => m.id === movieId);
    }
    if (idx !== -1) stepToIndex(idx);
  }

  /* ------------------------------------------------------------------------
     OVERLAYS: DOSSIER DRAWER, GUIDE MODAL, STORY WEB, QUIZ MODAL, PASSPORT
     ------------------------------------------------------------------------ */
  function setPageScrollLock(locked) {
    document.documentElement.style.overflow = locked ? 'hidden' : '';
    document.body.style.overflow = locked ? 'hidden' : '';
  }

  function anyOverlayOpen() {
    return (
      els.dossierDrawer.classList.contains('is-open') ||
      els.guideModal.classList.contains('is-open') ||
      els.webModal.classList.contains('is-open') ||
      (els.interviewsModal && els.interviewsModal.classList.contains('is-open')) ||
      els.quizModal.classList.contains('is-open') ||
      els.passportModal.classList.contains('is-open')
    );
  }

  function closeAllOverlays() {
    hideWebEdgeTooltip();
    [els.dossierDrawer, els.guideModal, els.webModal, els.interviewsModal, els.quizModal, els.passportModal]
      .filter(Boolean)
      .forEach((el) => {
        el.classList.remove('is-open');
        el.setAttribute('aria-hidden', 'true');
      });
    if (els.interviewsPlayerShell) {
      els.interviewsPlayerShell.innerHTML = '';
      activeLoadedInterviewVideoId = null;
    }
    els.overlayBackdrop.classList.remove('is-open');
    setPageScrollLock(false);
    syncMainTabsUI(false);
  }

  function openOverlayEl(el) {
    closeAllOverlays();
    setPageScrollLock(true);
    els.overlayBackdrop.classList.add('is-open');
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
  }

  function openDossier(movieId, focusBts = false) {
    const movie = visibleMovies.find((m) => m.id === movieId) || entryById.get(movieId);
    if (!movie) return;

    const seqNum = movie.activeSeq || Math.round(movie.releaseOrder);
    const isWatched = state.watchedIds.has(movie.id);

    els.drawerKicker.textContent = movie.isBridge
      ? `${movie.bridgeType} · Phase ${movie.phase} · ${movie.saga}`
      : `Sequence #${padSeq(seqNum)} · Phase ${movie.phase} · ${movie.saga}`;
    els.drawerTitle.textContent = movie.title;

    const activeIds = new Set(getActivePool().map((m) => m.id));
    const beforeLinks = movie.watchBefore
      .filter((id) => activeIds.has(id))
      .map((id) => entryById.get(id))
      .filter(Boolean)
      .map((m) => `<button type="button" class="conn-jump-btn" data-drawer-jump="${m.id}">← ${escapeHtml(m.title)} (${m.releaseYear})</button>`)
      .join('');

    const afterLinks = movie.leadsInto
      .filter((id) => activeIds.has(id))
      .map((id) => entryById.get(id))
      .filter(Boolean)
      .map((m) => `<button type="button" class="conn-jump-btn" data-drawer-jump="${m.id}">${escapeHtml(m.title)} (${m.releaseYear}) →</button>`)
      .join('');

    const recapHtml =
      Array.isArray(movie.recap) && movie.recap.length
        ? `
          <div class="scene-recap-panel">
            <div class="scene-recap-title">Previously in the MCU (15-Sec Spoiler-Free Recap)</div>
            <ul>${movie.recap.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>
          </div>
        `
        : '';

    const loreBlockHtml = movie.lore
      ? state.loreMode
        ? `
          <div>
            <p class="drawer-section-label">✦ Fan Lore Vault (Easter Eggs, Cameos &amp; Comic Origins)</p>
            <div class="lore-dossier-card">
              <div><strong>Easter Egg:</strong> ${escapeHtml(movie.lore.easterEgg)}</div>
              <div><strong>Secret Cameo:</strong> ${escapeHtml(movie.lore.cameo)}</div>
              <div><strong>Comic Origin:</strong> ${escapeHtml(movie.lore.comicOrigin)}</div>
            </div>
          </div>
        `
        : `
          <div class="lore-dossier-card">
            <div><strong>🛡 Newcomer Spoiler-Shield Active</strong> — Hidden Easter eggs, secret cameos, and comic origins are tucked away.</div>
            <button type="button" class="btn btn-brass btn-sm" id="drawerEnableLoreBtn" style="align-self:flex-start;">
              ✦ Reveal Fan Lore Vault
            </button>
          </div>
        `
      : '';

    const allMovieGuests = CROSSOVERS_LIST.filter((c) => c.movieId === movie.id);
    const shownGuests = allMovieGuests.filter((c) => state.loreMode || !c.spoiler);
    const hiddenGuestsCount = allMovieGuests.length - shownGuests.length;
    const guestCrossoversHtml = allMovieGuests.length
      ? `
        <div>
          <p class="drawer-section-label">⚡ Guest Superheroes &amp; Crossovers (Who Appeared &amp; Why)</p>
          <div class="dossier-crossover-list">
            ${shownGuests
              .map((g) => {
                const roleCls = g.role === 'Surprise Cameo' || g.role === 'Post-Credits' ? 'is-cameo' : g.role === 'Crossover Guest' ? 'is-guest' : '';
                return `
                  <div class="dossier-crossover-item">
                    <div class="crossover-card-top">
                      <div>
                        <div class="crossover-hero-name">${escapeHtml(g.hero)}</div>
                        <div class="crossover-hero-home">From ${escapeHtml(g.home)}</div>
                      </div>
                      <span class="crossover-role-badge ${roleCls}">${escapeHtml(g.role)}</span>
                    </div>
                    <p>${escapeHtml(state.loreMode ? g.loreWhy : g.safeWhy)}</p>
                  </div>
                `;
              })
              .join('')}
            ${
              hiddenGuestsCount > 0
                ? `<div class="lore-dossier-card" style="padding:0.65rem 0.85rem;">
                    <div><strong>🛡 ${hiddenGuestsCount} Surprise Superhero ${hiddenGuestsCount === 1 ? 'Cameo' : 'Cameos'} Hidden</strong> — Protected in Newcomer mode so we don’t spoil secret appearances.</div>
                    <button type="button" class="btn btn-brass btn-sm" id="drawerRevealGuestsBtn" style="align-self:flex-start;">✦ Switch to Fan Lore to Reveal</button>
                  </div>`
                : ''
            }
          </div>
        </div>
      `
      : '';

    const btsInfo = BTS_MAP[movie.id];
    const { facts: dossierBtsFacts, hasSpoilerGate: dossierBtsSpoiler } = getMovieBtsFacts(movie.id);
    const dossierBtsHtml =
      btsInfo && dossierBtsFacts.length
        ? `
          <div id="dossierBtsSection">
            <p class="drawer-section-label">✦ Complete Behind the Scenes Vault (${dossierBtsFacts.length} Verified Facts)</p>
            <div class="bts-stats-grid" style="margin-bottom:0.65rem;">
              <div class="bts-stat-tile">
                <span class="bts-stat-label">Budget</span>
                <strong class="bts-stat-value">${escapeHtml(btsInfo.budget)}</strong>
              </div>
              <div class="bts-stat-tile">
                <span class="bts-stat-label">Box Office</span>
                <strong class="bts-stat-value">${escapeHtml(btsInfo.boxOffice)}</strong>
              </div>
              <div class="bts-stat-tile is-tone-${escapeHtml(btsInfo.roiTone)}">
                <span class="bts-stat-label">Return</span>
                <strong class="bts-stat-value">${escapeHtml(btsInfo.returnVal)}</strong>
              </div>
            </div>
            ${
              dossierBtsSpoiler && !state.loreMode
                ? `<div class="lore-dossier-card" style="padding:0.55rem 0.8rem;margin-bottom:0.6rem;">
                    <div><strong>🛡 Newcomer Spoiler-Safe Mode</strong> — Plot-heavy BTS twists are safely phrased below.</div>
                    <button type="button" class="btn btn-brass btn-sm" id="drawerRevealBtsBtn" style="align-self:flex-start;">✦ Switch to Fan Lore for Uncensored Twists</button>
                  </div>`
                : ''
            }
            <div class="dossier-bts-list">
              ${renderBtsFactCardsHtml(dossierBtsFacts)}
            </div>
          </div>
        `
        : '';

    els.drawerBody.innerHTML = `
      <div style="display:flex;gap:0.6rem;flex-wrap:wrap;">
        <a href="${movie.disneyUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-disney btn-sm" style="flex:1;">
          ▶ Open in Disney+ App
        </a>
        <button type="button" class="watch-pill-btn ${isWatched ? 'is-watched' : ''}" id="drawerWatchBtn">
          ${isWatched ? '✓ Watched' : 'Mark Watched'}
        </button>
        <button type="button" class="nav-pill-btn" id="drawerShareMovieBtn" title="Copy direct link to this movie">
          Share Film
        </button>
      </div>

      ${recapHtml}

      ${guestCrossoversHtml}

      <div class="post-credit-alert">
        <strong>Post-Credit Alert:</strong> ${escapeHtml(movie.postCredits)}
      </div>

      ${loreBlockHtml}

      ${
        (() => {
          const matchedCast = CAST_INTERVIEWS.filter((iv) => iv.movieIds.includes(movie.id));
          const matchedMakers = MAKER_INTERVIEWS.filter((iv) => iv.movieIds.includes(movie.id));
          const totalCount = matchedCast.length + matchedMakers.length;
          if (!totalCount) return '';
          return `
            <div>
              <p class="drawer-section-label">🎙 Cast &amp; Makers Interviews — YouTube Theater (${totalCount})</p>
              <div class="dossier-interview-list">
                ${matchedCast
                  .map(
                    (iv) => `
                      <button type="button" class="dossier-interview-btn" data-open-interview="${iv.id}" data-open-interview-tab="cast">
                        <img src="https://i.ytimg.com/vi/${encodeURIComponent(iv.videoId)}/hqdefault.jpg" alt="${escapeHtml(iv.title)}" loading="lazy" />
                        <div class="dossier-interview-meta">
                          <span class="dossier-interview-kicker">▶ Superhero Cast · ${escapeHtml(iv.hero)} · ${escapeHtml(iv.outlet)}</span>
                          <span class="dossier-interview-title">${escapeHtml(iv.title)}</span>
                          <span class="dossier-interview-sub">${escapeHtml(iv.actor)} (${iv.year})</span>
                        </div>
                      </button>
                    `
                  )
                  .join('')}
                ${matchedMakers
                  .map(
                    (iv) => `
                      <button type="button" class="dossier-interview-btn is-maker" data-open-interview="${iv.id}" data-open-interview-tab="makers">
                        <img src="https://i.ytimg.com/vi/${encodeURIComponent(iv.videoId)}/hqdefault.jpg" alt="${escapeHtml(iv.title)}" loading="lazy" />
                        <div class="dossier-interview-meta">
                          <span class="dossier-interview-kicker">🎬 ${escapeHtml(iv.roleGroup)} · ${escapeHtml(iv.outlet)}</span>
                          <span class="dossier-interview-title">${escapeHtml(iv.title)}</span>
                          <span class="dossier-interview-sub">${escapeHtml(iv.person)} · ${escapeHtml(iv.roleTitle)} (${iv.year})</span>
                        </div>
                      </button>
                    `
                  )
                  .join('')}
              </div>
            </div>
          `;
        })()
      }

      ${dossierBtsHtml}

      <div>
        <p class="drawer-section-label">Story Connections (Click to Glide Along Timeline)</p>
        <div class="connections-grid">
          <div class="conn-box">
            <span class="conn-label">Watch Before</span>
            ${beforeLinks || '<span style="font-size:0.78rem;color:var(--ink-muted)">Great starting point — no prerequisites.</span>'}
          </div>
          <div class="conn-box">
            <span class="conn-label">Leads Directly Into</span>
            ${afterLinks || '<span style="font-size:0.78rem;color:var(--ink-muted)">Culminating chapter of this arc.</span>'}
          </div>
        </div>
      </div>

      <div>
        <p class="drawer-section-label">Featured Heroes (Click to Filter Timeline)</p>
        <div class="hero-pills">
          ${movie.heroes.map((h) => `<button type="button" class="hero-pill" data-drawer-hero="${escapeHtml(h)}">${escapeHtml(h)}</button>`).join('')}
        </div>
      </div>

      <div class="meta-grid">
        <div><div class="meta-key">Director</div><strong>${escapeHtml(movie.director)}</strong></div>
        <div><div class="meta-key">Key Artifact</div><strong>${escapeHtml(movie.artifact)}</strong></div>
        <div><div class="meta-key">Release Order</div><strong>#${Math.round(movie.releaseOrder)}</strong></div>
        <div><div class="meta-key">In-Universe Era</div><strong>${escapeHtml(movie.timelineYear)}</strong></div>
      </div>
    `;

    document.getElementById('drawerWatchBtn')?.addEventListener('click', () => {
      toggleWatched(movie.id);
      openDossier(movie.id, focusBts);
    });
    document.getElementById('drawerShareMovieBtn')?.addEventListener('click', (e) => {
      const url = `${window.location.origin}${window.location.pathname}?movie=${encodeURIComponent(movie.id)}${state.includeBridges ? '&bridges=1' : ''}`;
      copyToClipboard(url, e.currentTarget, 'Share Film');
    });
    const enableLoreFromDrawer = () => {
      state.loreMode = true;
      savePrefs();
      syncLoreToggleUI();
      renderReel();
      openDossier(movie.id, focusBts);
    };
    document.getElementById('drawerEnableLoreBtn')?.addEventListener('click', enableLoreFromDrawer);
    document.getElementById('drawerRevealGuestsBtn')?.addEventListener('click', enableLoreFromDrawer);
    document.getElementById('drawerRevealBtsBtn')?.addEventListener('click', enableLoreFromDrawer);

    openOverlayEl(els.dossierDrawer);
    if (focusBts) {
      requestAnimationFrame(() => {
        const btsSec = document.getElementById('dossierBtsSection');
        if (btsSec) btsSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    } else if (els.drawerBody) {
      els.drawerBody.scrollTop = 0;
    }
  }

  function openGuideModal() {
    openOverlayEl(els.guideModal);
  }

  function openQuizModal() {
    updateQuizPreview();
    openOverlayEl(els.quizModal);
  }

  function openPassportModal() {
    renderPassportUI();
    openOverlayEl(els.passportModal);
  }

  /* ------------------------------------------------------------------------
     STRICT-SCOPE YOUTUBE CAST & STUDIO MAKERS INTERVIEWS THEATER WIDGET
     ------------------------------------------------------------------------ */
  function isMakersTab() {
    return state.interviewTab === 'makers';
  }

  function getActiveInterviewSource() {
    return isMakersTab() ? MAKER_INTERVIEWS : CAST_INTERVIEWS;
  }

  function getActiveInterviewId() {
    return isMakersTab() ? state.activeMakerInterviewId : state.activeInterviewId;
  }

  function setActiveInterviewId(id) {
    if (isMakersTab()) {
      state.activeMakerInterviewId = id;
    } else {
      state.activeInterviewId = id;
    }
  }

  function getFilteredInterviews() {
    const q = state.interviewSearch.trim().toLowerCase();
    const makers = isMakersTab();
    const source = makers ? MAKER_INTERVIEWS : CAST_INTERVIEWS;
    const activeFilter = makers ? state.makerGroup : state.interviewHero;

    return source.filter((iv) => {
      const groupVal = makers ? iv.roleGroup : iv.heroGroup;
      if (activeFilter !== 'all' && groupVal !== activeFilter) return false;
      if (q) {
        const linkedTitles = iv.movieIds
          .map((id) => entryById.get(id)?.title || '')
          .join(' ');
        const hay = makers
          ? `${iv.person} ${iv.roleTitle} ${iv.roleGroup} ${iv.title} ${iv.outlet} ${iv.year} ${iv.topic} ${linkedTitles}`.toLowerCase()
          : `${iv.actor} ${iv.hero} ${iv.heroGroup} ${iv.title} ${iv.outlet} ${iv.year} ${iv.topic} ${linkedTitles}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function syncInterviewTabButtons() {
    const makers = isMakersTab();
    els.interviewsTabBtns.forEach((btn) => {
      const on = btn.getAttribute('data-interview-tab') === state.interviewTab;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', String(on));
    });
    if (els.interviewsViewTabs) {
      els.interviewsViewTabs.classList.toggle('is-makers-active', makers);
    }
    if (els.interviewsModal) {
      els.interviewsModal.classList.toggle('is-makers-mode', makers);
    }
    if (els.castTabCount) els.castTabCount.textContent = String(CAST_INTERVIEWS.length);
    if (els.makersTabCount) els.makersTabCount.textContent = String(MAKER_INTERVIEWS.length);
  }

  function setInterviewTab(tab, shouldAutoplay = false) {
    state.interviewTab = tab === 'makers' ? 'makers' : 'cast';
    state.interviewSearch = '';
    if (els.interviewsSearchInput) els.interviewsSearchInput.value = '';
    syncInterviewTabButtons();
    renderInterviewsModal(shouldAutoplay);
    requestAnimationFrame(syncAllGlidePills);
  }

  function openInterviewsModal(opts = {}) {
    if (!els.interviewsModal) return;

    // Auto-detect tab from explicit option or matched interviewId
    if (opts.tab === 'makers' || opts.tab === 'cast') {
      state.interviewTab = opts.tab;
    } else if (typeof opts.interviewId === 'string') {
      if (MAKER_INTERVIEWS.some((iv) => iv.id === opts.interviewId)) {
        state.interviewTab = 'makers';
      } else if (CAST_INTERVIEWS.some((iv) => iv.id === opts.interviewId)) {
        state.interviewTab = 'cast';
      }
    }

    if (typeof opts.heroGroup === 'string') {
      state.interviewTab = 'cast';
      state.interviewHero = opts.heroGroup;
    }
    if (typeof opts.makerGroup === 'string') {
      state.interviewTab = 'makers';
      state.makerGroup = opts.makerGroup;
    }
    if (typeof opts.interviewId === 'string') {
      const src = getActiveInterviewSource();
      if (src.some((iv) => iv.id === opts.interviewId)) {
        if (isMakersTab()) {
          state.makerGroup = 'all';
        } else {
          state.interviewHero = 'all';
        }
        state.interviewSearch = '';
        if (els.interviewsSearchInput) els.interviewsSearchInput.value = '';
        setActiveInterviewId(opts.interviewId);
      }
    }

    syncInterviewTabButtons();
    openOverlayEl(els.interviewsModal);
    syncMainTabsUI('interviews');
    renderInterviewsModal(Boolean(opts.autoplay));
    setTimeout(syncAllGlidePills, 60);
  }

  function renderInterviewsModal(shouldAutoplay = false) {
    const makers = isMakersTab();
    const source = getActiveInterviewSource();
    if (!els.interviewsModal || !source.length) return;

    syncInterviewTabButtons();

    // Update tab-specific copy, badges & placeholder
    if (els.interviewsModalKicker) {
      els.interviewsModalKicker.textContent = makers
        ? 'Masterclass Scope · Disney & Marvel Execs, Directors, Writers & Craft Crew'
        : 'Strict Scope · Real Marvel Superhero Cast Interviews Only';
    }
    if (els.interviewsSearchInput) {
      els.interviewsSearchInput.placeholder = makers
        ? 'Search exec, director, writer, craft, or movie...'
        : 'Search actor, superhero, or Marvel title...';
    }
    if (els.interviewsQueueKicker) {
      els.interviewsQueueKicker.textContent = makers
        ? 'UP NEXT · EXECS, DIRECTORS & CREW'
        : 'UP NEXT · REAL CAST INTERVIEWS ONLY';
    }
    if (els.interviewsScopeFoot) {
      els.interviewsScopeFoot.textContent = makers
        ? '✦ Masterclass scope: Authentic real-life interviews with Disney & Marvel Studios executives, directors, screenwriters, showrunners, casting, composers, costume & VFX leaders — zero trailers or third-party commentary.'
        : '✦ Strict scope: Authentic real-life interviews with MCU superhero actors talking about their Marvel roles & on-set experiences — zero trailers, fan edits, or commentary.';
    }

    // Build Hero or Craft Role filter pills dynamically
    const groups = [];
    const groupCounts = new Map();
    source.forEach((iv) => {
      const g = makers ? iv.roleGroup : iv.heroGroup;
      if (!groupCounts.has(g)) groups.push(g);
      groupCounts.set(g, (groupCounts.get(g) || 0) + 1);
    });

    const activeFilter = makers ? state.makerGroup : state.interviewHero;

    if (els.interviewsCountBadge) {
      els.interviewsCountBadge.textContent = makers
        ? `${MAKER_INTERVIEWS.length} Maker Talks · ${groups.length} Crafts`
        : `${CAST_INTERVIEWS.length} Real Interviews · ${groups.length} Heroes`;
    }

    if (els.interviewsHeroPills) {
      const allLabel = makers
        ? `All Makers (${MAKER_INTERVIEWS.length})`
        : `All Heroes (${CAST_INTERVIEWS.length})`;
      els.interviewsHeroPills.innerHTML = [
        `<button type="button" class="web-arc-btn ${activeFilter === 'all' ? 'is-active' : ''}" data-interview-filter="all">${allLabel}</button>`,
        ...groups.map(
          (g) =>
            `<button type="button" class="web-arc-btn ${activeFilter === g ? 'is-active' : ''}" data-interview-filter="${escapeHtml(g)}">${escapeHtml(g)} (${groupCounts.get(g)})</button>`
        )
      ].join('');
    }

    const filtered = getFilteredInterviews();
    const curId = getActiveInterviewId();
    let active = filtered.find((iv) => iv.id === curId) || filtered[0] || null;
    if (active) {
      setActiveInterviewId(active.id);
    }

    const activeIdx = active ? filtered.findIndex((iv) => iv.id === active.id) : -1;
    if (els.interviewsQueuePos) {
      els.interviewsQueuePos.textContent = filtered.length
        ? `${padSeq(activeIdx + 1)} / ${padSeq(filtered.length)}`
        : '00 / 00';
    }

    if (!active) {
      if (els.interviewsPlayerShell) {
        els.interviewsPlayerShell.innerHTML = '';
        activeLoadedInterviewVideoId = null;
      }
      if (els.interviewsNowPlaying) {
        els.interviewsNowPlaying.innerHTML = `
          <div class="yt-queue-empty">
            No ${makers ? 'director, executive, or crew' : 'real cast'} interviews match “${escapeHtml(state.interviewSearch)}”. Try another ${makers ? 'filmmaker, craft, or Marvel movie' : 'actor, superhero, or Marvel movie'}!
          </div>
        `;
      }
      if (els.interviewsQueueList) {
        els.interviewsQueueList.innerHTML = '<div class="yt-queue-empty">No matching interviews.</div>';
      }
      return;
    }

    // Load live embedded YouTube widget iframe only when active video changes
    if (els.interviewsPlayerShell && activeLoadedInterviewVideoId !== active.videoId) {
      const vid = encodeURIComponent(active.videoId);
      const autoplayParam = shouldAutoplay ? '&autoplay=1' : '';
      els.interviewsPlayerShell.innerHTML = `
        <iframe
          src="https://www.youtube.com/embed/${vid}?rel=0&modestbranding=1${autoplayParam}"
          title="${escapeHtml(active.title)}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        ></iframe>
      `;
      activeLoadedInterviewVideoId = active.videoId;
    }

    // Render Now Playing metadata + timeline links + Prev/Next controls
    const linkedChips = active.movieIds
      .map((id) => entryById.get(id))
      .filter(Boolean)
      .slice(0, 3)
      .map(
        (m) =>
          `<button type="button" class="yt-movie-jump-pill" data-interview-jump-movie="${m.id}" title="Jump straight to ${escapeHtml(m.title)} in the Marvel timeline">↗ ${escapeHtml(m.title)}</button>`
      )
      .join('');

    const spoilerPillHtml =
      active.spoiler && !state.loreMode
        ? `<span class="yt-spoiler-badge">🛡 ${escapeHtml(active.spoilerLabel || 'Contains Plot Spoilers')}</span>`
        : '';

    const ytWatchUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(active.videoId)}`;
    const primaryBadgeText = makers ? active.roleGroup : active.hero;
    const featuringHtml = makers
      ? `Featuring: ${escapeHtml(active.person)} <span class="yt-now-role">— ${escapeHtml(active.roleTitle)}</span>`
      : `Featuring: ${escapeHtml(active.actor)}`;

    if (els.interviewsNowPlaying) {
      els.interviewsNowPlaying.innerHTML = `
        <div class="yt-meta-row">
          <span class="yt-hero-badge ${makers ? 'is-maker' : ''}">${escapeHtml(primaryBadgeText)}</span>
          <span class="yt-outlet-badge">${escapeHtml(active.outlet)} · ${active.year}</span>
          ${spoilerPillHtml}
        </div>
        <h3 class="yt-now-title">${escapeHtml(active.title)}</h3>
        <div class="yt-now-actor">${featuringHtml}</div>
        <p class="yt-now-topic">${escapeHtml(active.topic)}</p>
        <div class="yt-stage-actions">
          <button type="button" class="yt-nav-btn" data-interview-step="-1" ${activeIdx <= 0 ? 'disabled' : ''}>← Prev</button>
          <button type="button" class="yt-nav-btn" data-interview-step="1" ${activeIdx >= filtered.length - 1 ? 'disabled' : ''}>Next →</button>
          ${linkedChips}
          <a href="${ytWatchUrl}" target="_blank" rel="noopener noreferrer" class="yt-ext-link">Watch on YouTube ↗</a>
        </div>
      `;
    }

    // Render Right-Hand YouTube Up-Next Playlist Queue
    if (els.interviewsQueueList) {
      els.interviewsQueueList.innerHTML = filtered
        .map((iv) => {
          const isCurrent = iv.id === active.id;
          const thumb = `https://i.ytimg.com/vi/${encodeURIComponent(iv.videoId)}/hqdefault.jpg`;
          const queueTag = makers ? iv.roleGroup : iv.hero;
          const queueSub = makers ? `${iv.person} · ${iv.outlet}` : `${iv.actor} · ${iv.outlet}`;
          return `
            <button type="button" class="yt-queue-item ${makers ? 'is-maker' : ''} ${isCurrent ? 'is-active' : ''}" data-select-interview="${iv.id}" aria-pressed="${isCurrent}">
              <div class="yt-queue-thumb">
                <img src="${thumb}" alt="${escapeHtml(iv.title)}" loading="lazy" />
                <span class="yt-queue-badge">${isCurrent ? '▶ PLAYING' : iv.year}</span>
              </div>
              <div class="yt-queue-copy">
                <span class="yt-queue-hero">${escapeHtml(queueTag)}</span>
                <span class="yt-queue-title">${escapeHtml(iv.title)}</span>
                <span class="yt-queue-sub">${escapeHtml(queueSub)}</span>
              </div>
            </button>
          `;
        })
        .join('');
    }
  }

  function renderPassportUI() {
    const data = computePassportData();
    els.passportRankBadge.textContent = data.rank.badge;
    els.passportRankBadge.style.color = data.rank.color;
    els.passportRankTitle.textContent = data.rank.title;
    const remaining = Math.max(0, data.rank.nextAt - data.watchedCount);
    els.passportRankSub.textContent =
      remaining > 0
        ? `Mark ${remaining} more ${remaining === 1 ? 'title' : 'titles'} watched to rank up`
        : 'Maximum Multiverse Watcher clearance achieved!';

    els.passportStatWatched.textContent = `${data.watchedCount} / ${data.totalCount}`;
    els.passportStatHours.textContent = `${data.hoursWatched}h`;
    els.passportStatStones.textContent = `${data.stonesUnlocked} / 6`;
    els.passportStatHero.textContent = data.topHero;

    els.passportStonesTray.innerHTML = data.stones
      .map((s) => {
        const glowStyle = s.unlocked
          ? `background:${s.color};box-shadow:0 0 18px ${s.color}, 0 0 6px #fff;`
          : '';
        return `
          <button
            type="button"
            class="passport-stone-slot ${s.unlocked ? 'is-unlocked' : ''}"
            data-stone-jump="${s.firstFilmId}"
            title="${s.unlocked ? 'Unlocked! Click to visit ' : 'Mark watched to unlock: '}${escapeHtml(s.firstFilmTitle)}"
          >
            <span class="passport-stone-gem" style="${glowStyle}"></span>
            <span class="passport-stone-name">${escapeHtml(s.name.replace(' Stone', ''))}</span>
            <span class="passport-stone-film">${s.unlocked ? '✓ Powered' : escapeHtml(s.vessel)}</span>
          </button>
        `;
      })
      .join('');
  }

  function triggerStoneCelebration(stone) {
    clearTimeout(stoneToastTimer);
    els.stoneToastOrb.style.background = stone.color;
    els.stoneToastOrb.style.boxShadow = `0 0 22px ${stone.color}`;
    els.stoneToastKicker.textContent = 'INFINITY STONE UNLOCKED';
    els.stoneToastTitle.textContent = `${stone.name} · ${stone.vessel}`;
    els.stoneToast.classList.add('is-visible');
    els.stoneToast.setAttribute('aria-hidden', 'false');
    stoneToastTimer = setTimeout(() => {
      els.stoneToast.classList.remove('is-visible');
      els.stoneToast.setAttribute('aria-hidden', 'true');
    }, 4200);
  }

  function downloadPassportPng(format) {
    if (!window.PassportRenderer || !els.passportCanvas) return;
    const data = computePassportData();
    window.PassportRenderer.renderPassportPoster(els.passportCanvas, data, format);
    const link = document.createElement('a');
    link.download = `marvel-order-passport-${format}.png`;
    link.href = els.passportCanvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  /* ------------------------------------------------------------------------
     INTERACTIVE STORY WEB CONSTELLATION MODAL
     ------------------------------------------------------------------------ */
  function getEdgeExplanation(fromMovie, toMovie) {
    const key = `${fromMovie.id}->${toMovie.id}`;
    const curated = typeof STORY_EDGE_NOTES !== 'undefined' ? STORY_EDGE_NOTES[key] : null;
    if (curated) {
      return state.loreMode ? curated.lore : curated.safe;
    }

    // Smart automatic fallback respecting Newcomer (Spoiler-Free) vs Fan Lore
    const sharedHeroes = fromMovie.heroes.filter((h) => toMovie.heroes.includes(h));
    if (state.loreMode) {
      const linkPart = fromMovie.storyLink || fromMovie.whyItMatters;
      return `${linkPart} — setting up ${toMovie.title} (${toMovie.artifact}).`;
    }
    if (sharedHeroes.length) {
      return `Continues ${sharedHeroes.slice(0, 2).join(' & ')}’s journey from ${fromMovie.title} directly into ${toMovie.title} (spoiler-free).`;
    }
    return `Introduces key world-building and characters from ${fromMovie.title} that pay off when you watch ${toMovie.title}.`;
  }

  function quadPointAndAngle(x1, y1, cx, cy, x2, y2, t) {
    const mt = 1 - t;
    const x = mt * mt * x1 + 2 * mt * t * cx + t * t * x2;
    const y = mt * mt * y1 + 2 * mt * t * cy + t * t * y2;
    const dx = 2 * mt * (cx - x1) + 2 * t * (x2 - cx);
    const dy = 2 * mt * (cy - y1) + 2 * t * (y2 - cy);
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
    return { x, y, angle };
  }

  let activeHoveredEdgeKey = null;

  function positionWebEdgeTooltip(clientX, clientY) {
    const tip = els.webEdgeTooltip;
    const stage = els.webStageWrap;
    if (!tip || !stage || !tip.classList.contains('is-visible')) return;

    const stageRect = stage.getBoundingClientRect();
    const relX = clientX - stageRect.left;
    const relY = clientY - stageRect.top;
    const tipW = tip.offsetWidth || 300;
    const tipH = tip.offsetHeight || 110;
    const pad = 12;

    const left = Math.max(pad, Math.min(stageRect.width - tipW - pad, relX - tipW * 0.5));
    // Prefer above the cursor so the arrow and line stay unobstructed; flip below if near the top
    let top = relY - tipH - 18;
    if (top < pad) {
      top = Math.min(stageRect.height - tipH - pad, relY + 20);
    }

    tip.style.left = `${Math.round(left)}px`;
    tip.style.top = `${Math.round(top)}px`;
  }

  function showWebEdgeTooltip(edgeKey, clientX, clientY) {
    const tip = els.webEdgeTooltip;
    if (!tip || !edgeKey) return;

    const [fromId, toId] = edgeKey.split('->');
    const fromM = entryById.get(fromId);
    const toM = entryById.get(toId);
    if (!fromM || !toM) return;

    const isPrereq = toId === state.webSelectedId;
    const isSequel = fromId === state.webSelectedId;
    const roleCls = isPrereq ? 'is-prereq' : isSequel ? 'is-sequel' : 'is-ambient';
    const roleLabel = isPrereq ? 'BUILDS INTO SELECTED' : isSequel ? 'UNLOCKS NEXT' : 'STORY CONNECTION';

    if (activeHoveredEdgeKey !== edgeKey) {
      activeHoveredEdgeKey = edgeKey;
      els.webSvg.querySelectorAll('.web-edge-group').forEach((g) => {
        g.classList.toggle('is-hovered', g.getAttribute('data-web-edge') === edgeKey);
      });

      const explanation = getEdgeExplanation(fromM, toM);
      const modeBadge = state.loreMode ? '✦ Fan Lore' : '🛡 Spoiler-Free';

      tip.className = `web-edge-tooltip is-visible ${roleCls}`;
      tip.setAttribute('aria-hidden', 'false');
      tip.innerHTML = `
        <div class="web-tip-head">
          <span class="web-tip-pill">${roleLabel}</span>
          <span class="web-tip-mode ${state.loreMode ? 'is-lore' : ''}">${modeBadge}</span>
        </div>
        <div class="web-tip-flow">
          <span>${escapeHtml(fromM.title)} <em class="web-tip-yr">(${fromM.releaseYear})</em></span>
          <span class="web-tip-arrow" aria-hidden="true">──➤</span>
          <span>${escapeHtml(toM.title)} <em class="web-tip-yr">(${toM.releaseYear})</em></span>
        </div>
        <p class="web-tip-body">${escapeHtml(explanation)}</p>
        <div class="web-tip-foot">${isPrereq || isSequel ? 'Direction shows chronological story flow · Click to lock' : 'Direction shows story flow · Click line to focus these films'}</div>
      `;
    }

    positionWebEdgeTooltip(clientX, clientY);
  }

  function hideWebEdgeTooltip() {
    activeHoveredEdgeKey = null;
    if (els.webEdgeTooltip) {
      els.webEdgeTooltip.classList.remove('is-visible');
      els.webEdgeTooltip.setAttribute('aria-hidden', 'true');
    }
    if (els.webSvg) {
      els.webSvg.querySelectorAll('.web-edge-group.is-hovered').forEach((g) => {
        g.classList.remove('is-hovered');
      });
    }
  }

  function spotlightWebEdge(edgeKey) {
    state.webActiveEdgeKey = edgeKey;
    const edgeGroups = els.webSvg.querySelectorAll('.web-edge-group.is-direct');
    edgeGroups.forEach((g) => {
      const k = g.getAttribute('data-web-edge');
      const isSpot = k === edgeKey;
      g.classList.toggle('is-spotlit', isSpot);
      const vis = g.querySelector('.web-edge-visual');
      if (vis) {
        vis.setAttribute('stroke-width', isSpot ? '3.6' : '2.2');
        vis.setAttribute('stroke-opacity', edgeKey ? (isSpot ? '1' : '0.35') : '0.92');
      }
      g.querySelectorAll('.web-edge-arrow').forEach((arr) => {
        arr.setAttribute('fill-opacity', edgeKey ? (isSpot ? '1' : '0.42') : '0.95');
      });
    });

    if (els.webConnChips) {
      els.webConnChips.querySelectorAll('.web-conn-chip').forEach((chip) => {
        chip.classList.toggle('is-active', chip.getAttribute('data-web-edge-chip') === edgeKey);
      });
    }

    if (!edgeKey) return;
    const [fromId, toId] = edgeKey.split('->');
    const fromM = entryById.get(fromId);
    const toM = entryById.get(toId);
    if (!fromM || !toM) return;

    const isPrereq = toId === state.webSelectedId;
    const isSequel = fromId === state.webSelectedId;
    els.webCanvasExplain.classList.toggle('is-prereq', isPrereq);
    els.webCanvasExplain.classList.toggle('is-sequel', isSequel);
    els.webExplainPill.textContent = isPrereq ? 'BUILDS INTO THIS FILM' : isSequel ? 'UNLOCKS NEXT' : 'STORY CONNECTION';
    els.webExplainPair.textContent = `${fromM.title}  ──➤  ${toM.title}`;
    els.webExplainMode.textContent = state.loreMode ? '✦ Fan Lore Mode' : '🛡 Newcomer · Spoiler-Free';
    els.webExplainMode.classList.toggle('is-lore', state.loreMode);
    els.webExplainText.textContent = getEdgeExplanation(fromM, toM);
  }

  const CROSSOVER_HERO_FILTERS = [
    { id: 'all', label: 'All Crossovers', match: () => true },
    { id: 'iron-man', label: 'Iron Man', match: (c) => /iron man|tony|happy/i.test(c.hero) },
    { id: 'nick-fury', label: 'Nick Fury', match: (c) => /nick fury/i.test(c.hero) },
    { id: 'black-widow', label: 'Black Widow', match: (c) => /black widow|yelena/i.test(c.hero) },
    { id: 'hulk', label: 'Hulk', match: (c) => /hulk|banner/i.test(c.hero) },
    { id: 'cap', label: 'Cap & Bucky', match: (c) => /captain america|bucky|falcon/i.test(c.hero) },
    { id: 'strange', label: 'Doctor Strange', match: (c) => /strange|wong/i.test(c.hero) },
    { id: 'spider-man', label: 'Spider-Man', match: (c) => /spider-man|spider-men|daredevil/i.test(c.hero) },
    { id: 'xmen', label: 'X-Men & Multiverse', match: (c) => /wolverine|professor x|beast|blade|gambit|fantastic|scarlet/i.test(c.hero + ' ' + c.home) }
  ];

  function setWebTab(tab) {
    hideWebEdgeTooltip();
    state.webTab = tab === 'crossovers' ? 'crossovers' : 'map';
    els.webViewTabs.forEach((b) => {
      const on = b.getAttribute('data-web-tab') === state.webTab;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
    });
    const activePane = state.webTab === 'crossovers' ? els.webCrossoversPane : els.webMapPane;
    if (els.webMapPane) els.webMapPane.hidden = state.webTab !== 'map';
    if (els.webCrossoversPane) els.webCrossoversPane.hidden = state.webTab !== 'crossovers';
    if (activePane) {
      activePane.classList.remove('is-pane-entering');
      void activePane.offsetWidth;
      activePane.classList.add('is-pane-entering');
    }
    if (state.webTab === 'crossovers') {
      renderWebCrossovers();
    } else {
      renderStoryWeb(false);
    }
    requestAnimationFrame(syncAllGlidePills);
  }

  function renderWebCrossovers() {
    if (!els.webCrossoverGrid) return;

    els.webCrossoverHeroPills.innerHTML = CROSSOVER_HERO_FILTERS.map((f) => {
      const active = state.webCrossoverHero === f.id ? 'is-active' : '';
      return `<button type="button" class="web-arc-btn ${active}" data-crossover-hero="${f.id}">${escapeHtml(f.label)}</button>`;
    }).join('');

    const filterObj = CROSSOVER_HERO_FILTERS.find((f) => f.id === state.webCrossoverHero) || CROSSOVER_HERO_FILTERS[0];
    const matchedAll = CROSSOVERS_LIST.filter((c) => filterObj.match(c));
    const visible = matchedAll.filter((c) => state.loreMode || !c.spoiler);
    const hiddenCount = matchedAll.length - visible.length;

    els.webCrossoverMeta.textContent = `${visible.length} crossover${visible.length === 1 ? '' : 's'}${state.loreMode ? ' · All Secrets Shown' : ' · Spoiler-Free'}`;

    if (hiddenCount > 0 && !state.loreMode) {
      els.webCrossoverShieldBar.hidden = false;
      els.webCrossoverShieldText.textContent = `🛡 ${hiddenCount} surprise superhero cameo${hiddenCount === 1 ? '' : 's'} & post-credit guest${hiddenCount === 1 ? '' : 's'} hidden in Newcomer mode.`;
    } else {
      els.webCrossoverShieldBar.hidden = true;
    }

    const seqMap = new Map(getOrderedBaseList().map((m) => [m.id, m.activeSeq]));

    els.webCrossoverGrid.innerHTML = visible
      .map((c) => {
        const movie = entryById.get(c.movieId);
        if (!movie) return '';
        const seq = seqMap.get(movie.id) || Math.round(movie.releaseOrder);
        const roleCls =
          c.role === 'Surprise Cameo' || c.role === 'Post-Credits'
            ? 'is-cameo'
            : c.role === 'Crossover Guest'
              ? 'is-guest'
              : '';
        const whyText = state.loreMode ? c.loreWhy : c.safeWhy;

        return `
          <article class="crossover-card">
            <div class="crossover-card-top">
              <div>
                <div class="crossover-hero-name">${escapeHtml(c.hero)}</div>
                <div class="crossover-hero-home">From ${escapeHtml(c.home)}</div>
              </div>
              <span class="crossover-role-badge ${roleCls}">${escapeHtml(c.role)}</span>
            </div>
            <div class="crossover-in-film">Appears in #${padSeq(seq)} ${escapeHtml(movie.title)} (${movie.releaseYear})</div>
            <p class="crossover-why">${escapeHtml(whyText)}</p>
            <div class="crossover-card-foot">
              <span class="crossover-hero-home">Phase ${movie.phase} · ${escapeHtml(movie.saga)}</span>
              <button type="button" class="crossover-jump-btn" data-crossover-jump="${movie.id}">Glide to Film →</button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function openWebModal(targetMovieId) {
    hideWebEdgeTooltip();
    const chosenId = typeof targetMovieId === 'string' && entryById.has(targetMovieId) ? targetMovieId : null;
    state.webSelectedId = chosenId || state.focusedId || (visibleMovies[0] && visibleMovies[0].id) || 'iron-man';
    state.webActiveEdgeKey = null;
    if (chosenId) {
      state.webArc = 'all';
      state.webTab = 'map';
    }
    syncLoreToggleUI();
    openOverlayEl(els.webModal);
    syncMainTabsUI(true);
    setWebTab(state.webTab);
    if (state.webTab === 'map') renderStoryWeb(true);
    setTimeout(syncAllGlidePills, 60);
  }

  function renderStoryWeb(centerSelected = false) {
    hideWebEdgeTooltip();
    const movies = getOrderedBaseList();
    const hasSeriesInWeb = movies.some((m) => m.isSeries);
    if (state.webArc === 'series' && !hasSeriesInWeb) state.webArc = 'all';

    els.webArcPills.innerHTML = STORY_ARCS.filter((arc) => arc.id !== 'series' || hasSeriesInWeb)
      .map((arc) => {
        const active = state.webArc === arc.id ? 'is-active' : '';
        return `
          <button type="button" class="web-arc-btn ${active}" data-web-arc="${arc.id}">
            <span class="web-arc-dot" style="background:${arc.color}"></span>
            ${escapeHtml(arc.label)}
          </button>
        `;
      })
      .join('');

    const stepX = 138;
    const padX = 76;
    const width = Math.max(960, padX * 2 + (movies.length - 1) * stepX);
    const height = 318;
    const centerY = 164;

    els.webSvg.setAttribute('width', String(width));
    els.webSvg.setAttribute('height', String(height));
    els.webSvg.setAttribute('viewBox', `0 0 ${width} ${height}`);

    const posMap = new Map();
    movies.forEach((m, i) => {
      const x = padX + i * stepX;
      let yOff = i % 2 === 0 ? -34 : 36;
      if (m.arcs.includes('avengers') && m.title.startsWith('Avengers')) yOff = -54;
      posMap.set(m.id, { x, y: centerY + yOff, movie: m, idx: i });
    });

    const selected = posMap.get(state.webSelectedId)?.movie || movies[0];
    if (!selected) return;
    state.webSelectedId = selected.id;

    let hlSet = null;
    if (state.webArc === 'series') {
      hlSet = new Set();
      movies.forEach((m) => {
        if (m.isSeries) {
          hlSet.add(m.id);
          m.watchBefore.forEach((id) => {
            if (posMap.has(id)) hlSet.add(id);
          });
          m.leadsInto.forEach((id) => {
            if (posMap.has(id)) hlSet.add(id);
          });
        }
      });
    } else if (state.webArc !== 'all') {
      hlSet = new Set(movies.filter((m) => m.arcs.includes(state.webArc)).map((m) => m.id));
    } else if (selected) {
      hlSet = new Set([selected.id, ...selected.watchBefore, ...selected.leadsInto]);
    }

    const parts = [];
    const spans = [];
    movies.forEach((m, i) => {
      const key = state.mode === 'chronological' ? (m.chronoEra || m.saga) : `Phase ${m.phase}`;
      const last = spans[spans.length - 1];
      if (!last || last.key !== key) spans.push({ key, start: i, end: i, saga: m.saga });
      else last.end = i;
    });

    spans.forEach((sp, idx) => {
      const x1 = padX + sp.start * stepX - 48;
      const x2 = padX + sp.end * stepX + 48;
      const fill = idx % 2 === 0 ? 'rgba(245,241,232,0.015)' : 'rgba(245,241,232,0.032)';
      const col = sp.saga === 'Infinity Saga' ? '#D9A441' : '#38BDF8';
      parts.push(`
        <rect x="${x1}" y="10" width="${x2 - x1}" height="${height - 20}" rx="8" fill="${fill}" pointer-events="none" />
        <text x="${(x1 + x2) / 2}" y="26" text-anchor="middle" fill="${col}" font-family="JetBrains Mono, monospace" font-size="10.5" letter-spacing="1.2" pointer-events="none">${escapeHtml(sp.key.toUpperCase())}</text>
      `);
    });

    let spineD = '';
    movies.forEach((m, i) => {
      const p = posMap.get(m.id);
      if (i === 0) spineD += `M ${p.x} ${p.y}`;
      else {
        const prev = posMap.get(movies[i - 1].id);
        const mx = (prev.x + p.x) / 2;
        spineD += ` C ${mx} ${prev.y}, ${mx} ${p.y}, ${p.x} ${p.y}`;
      }
    });
    parts.push(`<path d="${spineD}" fill="none" stroke="rgba(245,241,232,0.12)" stroke-width="1.6" pointer-events="none" />`);

    const directEdges = [];
    const ambientEdgeParts = [];
    const directEdgeParts = [];
    const arcObj = STORY_ARCS.find((a) => a.id === state.webArc);
    movies.forEach((m) => {
      const from = posMap.get(m.id);
      m.leadsInto.forEach((tid) => {
        const to = posMap.get(tid);
        if (!to) return;

        const isPrereqEdge = tid === selected.id;
        const isSequelEdge = m.id === selected.id;
        const isDirect = isPrereqEdge || isSequelEdge;
        const isArcEdge =
          state.webArc !== 'all' &&
          (state.webArc === 'series'
            ? m.isSeries || to.movie.isSeries
            : m.arcs.includes(state.webArc) && to.movie.arcs.includes(state.webArc));

        if (state.webArc !== 'all' && !isArcEdge && !isDirect) return;

        const dx = Math.abs(to.x - from.x);
        const dy = Math.abs(to.y - from.y);
        const lift = Math.min(104, 28 + dx * 0.13);
        const dir = from.y <= centerY ? -1 : 1;
        const cpY = centerY + dir * lift;
        const midX = (from.x + to.x) / 2;

        const stroke = isPrereqEdge
          ? '#D9A441'
          : isSequelEdge
            ? '#38BDF8'
            : isArcEdge && arcObj
              ? arcObj.color
              : '#9ca3af';

        const pathD = `M ${from.x} ${from.y} Q ${midX} ${cpY} ${to.x} ${to.y}`;
        const edgeKey = `${m.id}->${tid}`;
        const approxLen = Math.hypot(to.x - from.x, to.y - from.y) + lift * 0.45;
        const targetR = tid === selected.id ? 18 : to.movie.essential ? 15 : 12.5;
        const midPt = quadPointAndAngle(from.x, from.y, midX, cpY, to.x, to.y, 0.5);

        if (isDirect) {
          directEdges.push({ key: edgeKey, from: m, to: to.movie, isPrereq: isPrereqEdge });
          const endT = Math.max(0.7, Math.min(0.93, 1 - (targetR + 13) / Math.max(approxLen, 80)));
          const endPt = quadPointAndAngle(from.x, from.y, midX, cpY, to.x, to.y, endT);
          const roleClass = isPrereqEdge ? 'is-prereq' : 'is-sequel';

          directEdgeParts.push(`
            <g class="web-edge-group is-direct ${roleClass}" data-web-edge="${edgeKey}" role="button" tabindex="0" aria-label="${escapeHtml(m.title)} to ${escapeHtml(to.movie.title)}">
              <path class="web-edge-hit" d="${pathD}" fill="none" stroke="transparent" stroke-width="18" pointer-events="stroke" />
              <path class="web-edge-visual" d="${pathD}" fill="none" stroke="${stroke}" stroke-opacity="0.92" stroke-width="2.5" pointer-events="none" />
              <path class="web-edge-flow" d="${pathD}" fill="none" stroke="#ffffff" stroke-opacity="0.65" stroke-width="1.6" stroke-dasharray="6 18" pointer-events="none" />
              <path class="web-edge-arrow is-mid-arrow" d="M -7 -4.8 L 6.8 0 L -7 4.8 L -3.6 0 Z" transform="translate(${midPt.x.toFixed(1)} ${midPt.y.toFixed(1)}) rotate(${midPt.angle.toFixed(1)})" fill="${stroke}" stroke="#0b0c12" stroke-width="1.2" stroke-linejoin="round" pointer-events="none" />
              <path class="web-edge-arrow is-end-arrow" d="M -5.8 -4 L 5.6 0 L -5.8 4 L -2.9 0 Z" transform="translate(${endPt.x.toFixed(1)} ${endPt.y.toFixed(1)}) rotate(${endPt.angle.toFixed(1)})" fill="${stroke}" stroke="#0b0c12" stroke-width="1.1" stroke-linejoin="round" pointer-events="none" />
            </g>
          `);
        } else {
          const baseOp = isArcEdge ? 0.66 : 0.16;
          const baseW = isArcEdge ? 1.85 : 1.15;
          const arrOp = isArcEdge ? 0.8 : 0.24;
          ambientEdgeParts.push(`
            <g class="web-edge-group is-ambient ${isArcEdge ? 'is-arc-edge' : ''}" data-web-edge="${edgeKey}" role="button" tabindex="0" aria-label="${escapeHtml(m.title)} to ${escapeHtml(to.movie.title)}">
              <path class="web-edge-hit" d="${pathD}" fill="none" stroke="transparent" stroke-width="14" pointer-events="stroke" />
              <path class="web-edge-visual" d="${pathD}" fill="none" stroke="${stroke}" stroke-opacity="${baseOp}" stroke-width="${baseW}" stroke-dasharray="${isArcEdge ? 'none' : '4 4'}" pointer-events="none" />
              <path class="web-edge-arrow is-mid-arrow" d="M -5.5 -3.6 L 5.2 0 L -5.5 3.6 L -2.8 0 Z" transform="translate(${midPt.x.toFixed(1)} ${midPt.y.toFixed(1)}) rotate(${midPt.angle.toFixed(1)})" fill="${stroke}" fill-opacity="${arrOp}" stroke="#0b0c12" stroke-width="0.9" stroke-linejoin="round" pointer-events="none" />
            </g>
          `);
        }
      });
    });

    parts.push(...ambientEdgeParts, ...directEdgeParts);

    const prereqSet = new Set(selected.watchBefore);
    const sequelSet = new Set(selected.leadsInto);

    movies.forEach((m) => {
      const { x, y } = posMap.get(m.id);
      const isSel = m.id === selected.id;
      const isPre = prereqSet.has(m.id);
      const isSeq = sequelSet.has(m.id);
      const isDim = hlSet && !hlSet.has(m.id);

      const r = isSel ? 18 : m.essential ? 15 : m.isSeries ? 13.5 : 12.5;
      const fill = isSel
        ? '#D62828'
        : isPre
          ? '#B88424'
          : isSeq
            ? '#0072D2'
            : m.isSeries
              ? '#0B3B66'
              : m.isBridge
                ? '#3D2E18'
                : m.saga === 'Infinity Saga'
                  ? '#3A2024'
                  : '#18313D';
      const stroke = isSel
        ? '#F5F1E8'
        : isPre
          ? '#ECC26C'
          : isSeq
            ? '#7DD3FC'
            : m.isSeries
              ? '#3B9EFF'
              : 'rgba(245,241,232,0.32)';

      const above = y < centerY;
      const ty = above ? y - r - 22 : y + r + 18;
      const yy = above ? y - r - 9 : y + r + 31;
      const hitY = above ? ty - 14 : y - r - 6;
      const hitH = above ? y + r + 6 - hitY : yy + 8 - hitY;
      const shortT = m.title.length > 21 ? m.title.slice(0, 19) + '…' : m.title;
      const subLabel = m.isSeries ? `D+ · ${m.releaseYear}` : String(m.releaseYear);

      parts.push(`
        <g class="web-node ${m.isSeries ? 'is-series' : ''} ${isDim ? 'is-dimmed' : ''}" data-web-node="${m.id}" tabindex="0" role="button">
          <rect x="${x - 54}" y="${hitY}" width="108" height="${hitH}" rx="8" fill="transparent" />
          ${isSel ? `<circle cx="${x}" cy="${y}" r="${r + 6}" fill="none" stroke="#D9A441" stroke-width="1.6" stroke-dasharray="3 3" pointer-events="none" />` : ''}
          <circle class="web-node-circle" cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${isSel || isPre || isSeq ? 2.2 : m.isSeries ? 1.7 : 1.2}" />
          <text x="${x}" y="${y + 4}" text-anchor="middle" fill="#FFF" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" pointer-events="none">${padSeq(m.activeSeq)}</text>
          <text x="${x}" y="${ty}" text-anchor="middle" fill="${isSel ? '#ECC26C' : m.isSeries ? '#BAE6FD' : '#F5F1E8'}" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="${isSel || isPre || isSeq ? '700' : '500'}" pointer-events="none">${escapeHtml(shortT)}</text>
          <text x="${x}" y="${yy}" text-anchor="middle" fill="${m.isSeries ? '#60A5FA' : '#8A857C'}" font-family="JetBrains Mono, monospace" font-size="9" pointer-events="none">${subLabel}</text>
        </g>
      `);
    });

    els.webSvg.innerHTML = parts.join('');

    // Inspector copy respects Newcomer (Spoiler-Free) vs Fan Lore!
    els.webInspTitle.textContent = `#${padSeq(selected.activeSeq)} · ${selected.title} (${selected.releaseYear})${selected.isSeries ? ' · Disney+ Series' : ''}`;
    els.webInspLink.textContent = state.loreMode
      ? selected.storyLink || selected.whyItMatters
      : selected.starterHook || selected.hook || selected.whyItMatters;

    // Interactive connection chips (hover/click spotlights the curve & explains the connection!)
    const preChips = directEdges
      .filter((e) => e.isPrereq)
      .map(
        (e) =>
          `<button type="button" class="web-conn-chip is-prereq" data-web-edge-chip="${e.key}" data-web-target="${e.from.id}" title="Click to explain · Click again to jump to ${escapeHtml(e.from.title)}">← ${escapeHtml(e.from.title)}</button>`
      )
      .join('');
    const seqChips = directEdges
      .filter((e) => !e.isPrereq)
      .map(
        (e) =>
          `<button type="button" class="web-conn-chip is-sequel" data-web-edge-chip="${e.key}" data-web-target="${e.to.id}" title="Click to explain · Click again to jump to ${escapeHtml(e.to.title)}">${escapeHtml(e.to.title)} →</button>`
      )
      .join('');

    els.webConnChips.innerHTML =
      preChips || seqChips
        ? `${preChips}${seqChips}`
        : '<span style="font-size:0.74rem;color:var(--ink-muted)">Standalone starting point — click another node to trace connections.</span>';

    // Immediately explain the primary connection right on the visualization!
    const preferredKey =
      state.webActiveEdgeKey && directEdges.some((e) => e.key === state.webActiveEdgeKey)
        ? state.webActiveEdgeKey
        : directEdges[0]?.key || null;

    if (preferredKey) {
      spotlightWebEdge(preferredKey);
    } else {
      els.webCanvasExplain.classList.remove('is-prereq', 'is-sequel');
      els.webExplainPill.textContent = selected.isSeries ? 'DISNEY+ SERIES' : 'ORIGIN CHAPTER';
      els.webExplainPair.textContent = selected.title;
      els.webExplainMode.textContent = state.loreMode ? '✦ Fan Lore Mode' : '🛡 Newcomer · Spoiler-Free';
      els.webExplainMode.classList.toggle('is-lore', state.loreMode);
      els.webExplainText.textContent = state.loreMode
        ? selected.storyLink || selected.whyItMatters
        : selected.starterHook || selected.hook || selected.whyItMatters;
    }

    if (centerSelected && posMap.has(selected.id)) {
      const targetX = Math.max(0, posMap.get(selected.id).x - els.webScroller.clientWidth / 2);
      els.webScroller.scrollTo({ left: targetX, behavior: 'smooth' });
    }
  }

  /* ------------------------------------------------------------------------
     STATE ACTIONS
     ------------------------------------------------------------------------ */
  function setMode(mode, shouldRender = true) {
    state.mode = mode;
    state.focusedId = null;
    state.playingMovieId = null;
    state.playingVideoId = null;
    if (mode === 'essential' && state.seriesOnly) {
      state.seriesOnly = false;
      syncBridgesToggleUI();
    }

    syncMainTabsUI(false);
    rebuildHeroOptions();
    syncHeroDropdownUI();
    if (shouldRender) renderReel();
  }

  function toggleBridges(forceVal) {
    state.includeBridges = typeof forceVal === 'boolean' ? forceVal : !state.includeBridges;
    if (!state.includeBridges) {
      state.seriesOnly = false;
      if (state.webArc === 'series') state.webArc = 'all';
    }
    savePrefs();
    syncBridgesToggleUI();
    rebuildHeroOptions();
    syncHeroDropdownUI();
    renderReel();
  }

  function toggleWatched(movieId) {
    const wasWatched = state.watchedIds.has(movieId);
    if (wasWatched) state.watchedIds.delete(movieId);
    else state.watchedIds.add(movieId);
    saveWatchedIds();

    updateProgressUI();
    const btn = document.querySelector(`[data-toggle-watch="${movieId}"]`);
    if (btn) {
      const on = state.watchedIds.has(movieId);
      btn.classList.toggle('is-watched', on);
      btn.setAttribute('aria-pressed', String(on));
      btn.textContent = on ? '✓ Watched' : 'Mark Watched';
    }
    const dot = els.scrubberTrack.querySelector(`[data-scrub-id="${movieId}"]`);
    if (dot) dot.classList.toggle('is-watched', state.watchedIds.has(movieId));

    // Celebrate unlocking an Infinity Stone!
    if (!wasWatched) {
      const unlockedStone = INFINITY_STONES.find((s) => s.firstFilmId === movieId);
      if (unlockedStone) triggerStoneCelebration(unlockedStone);
    }

    if (els.passportModal.classList.contains('is-open')) renderPassportUI();
    if (state.unwatchedOnly) renderReel();
  }

  function resetFilters(shouldRender = true) {
    state.phaseFilter = 'all';
    state.heroFilter = 'all';
    state.searchQuery = '';
    state.unwatchedOnly = false;
    state.seriesOnly = false;
    els.movieSearchInput.value = '';
    syncHeroDropdownUI();
    syncBridgesToggleUI();
    setHeroDropdownOpen(false);
    els.unwatchedToggleBtn.classList.remove('is-active');
    els.unwatchedToggleBtn.setAttribute('aria-pressed', 'false');
    els.phaseFilterRow.querySelectorAll('.phase-chip').forEach((c) => {
      c.classList.toggle('is-active', c.getAttribute('data-phase') === 'all');
    });
    if (shouldRender) renderReel();
  }

  function buildShareOrderUrl() {
    const url = new URL(window.location.href.split('?')[0]);
    if (state.mode === 'custom' && state.customPath) {
      url.searchParams.set('path', state.customPath.key);
    } else {
      url.searchParams.set('mode', state.mode);
    }
    url.searchParams.set('bridges', state.includeBridges ? '1' : '0');
    return url.toString();
  }

  function applyInitialUrlParams() {
    const params = new URLSearchParams(window.location.search);
    const bridgesParam = params.get('bridges');
    if (bridgesParam === '1' || bridgesParam === '0') {
      state.includeBridges = bridgesParam === '1';
      syncBridgesToggleUI();
    }

    const pathParam = params.get('path');
    if (pathParam && pathParam.includes('_')) {
      const [start, vibe] = pathParam.split('_');
      state.quiz = {
        start: ['new', 'post-endgame', 'rewatch'].includes(start) ? start : 'new',
        vibe: ['doomsday', 'weekend', 'spiderman', 'cosmic', 'full'].includes(vibe) ? vibe : 'doomsday',
        bridges: bridgesParam === '0' ? 'no' : 'yes'
      };
      const plan = computeQuizPath(state.quiz);
      state.customPath = plan;
      els.customModeTab.hidden = false;
      els.mobileCustomTab.hidden = false;
      setMode('custom', false);
      showSharedBanner(`Loaded shared watch path: “${plan.title}” (${plan.count} titles)`);
    } else {
      const modeParam = params.get('mode');
      if (modeParam && ['release', 'chronological', 'essential'].includes(modeParam)) {
        setMode(modeParam, false);
      }
    }

    const passportParam = params.get('p');
    if (passportParam && passportParam.includes(':')) {
      const [rawName, mask] = passportParam.split(':');
      const count = decodeWatchedMaskCount(mask);
      const name = decodeURIComponent(rawName || 'A Marvel Fan').slice(0, 24);
      let rank = FAN_RANKS[0];
      FAN_RANKS.forEach((r) => {
        if (count >= r.min) rank = r;
      });
      showSharedBanner(`${name} shared their MCU Passport: ${count} / 40 films watched · Rank: ${rank.title}! Mark your own progress to build yours.`);
    }

    renderReel();

    const movieParam = params.get('movie');
    if (movieParam && entryById.has(movieParam)) {
      setTimeout(() => scrollToMovie(movieParam), 220);
    }
  }

  function showSharedBanner(message) {
    els.sharedBannerText.textContent = message;
    els.sharedBanner.hidden = false;
  }

  /* ------------------------------------------------------------------------
     EVENT DELEGATION, WHEEL STEPPING, KEYBOARD & MOBILE SWIPE
     ------------------------------------------------------------------------ */
  function bindEvents() {
    window.addEventListener('scroll', schedulePhysics, { passive: true });
    window.addEventListener(
      'resize',
      () => {
        syncViewportSnapMode();
        schedulePhysics();
        syncAllGlidePills();
      },
      { passive: true }
    );

    const onModeClick = (mode) => {
      if (anyOverlayOpen()) closeAllOverlays();
      const targetMode = mode;
      // Slide the topbar pill immediately for instant tactile feedback
      state.mode = targetMode;
      syncMainTabsUI(false);
      transitionReelSwitch(
        () => setMode(targetMode, true),
        () => {
          if (els.orderContextRibbon) {
            els.orderContextRibbon.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setTimeout(() => {
              if (visibleMovies[0]) stepToIndex(0);
            }, 140);
          } else if (visibleMovies[0]) {
            scrollToMovie(visibleMovies[0].id);
          }
        }
      );
    };

    els.modeBtns.forEach((b) => {
      b.addEventListener('click', () => onModeClick(b.getAttribute('data-mode')));
    });

    els.mobileModePills.forEach((b) => {
      b.addEventListener('click', () => onModeClick(b.getAttribute('data-mode')));
    });

    if (els.mobileWebPill) {
      els.mobileWebPill.addEventListener('click', () => openWebModal());
    }

    let loreFadeTimer = null;
    const setLoreMode = (isFan) => {
      const next = Boolean(isFan);
      if (state.loreMode === next) return;
      state.loreMode = next;
      savePrefs();
      syncLoreToggleUI();

      // Smooth crossfade on the timeline page when flipping Newcomer <-> Fan Lore
      clearTimeout(loreFadeTimer);
      els.reelContainer.classList.add('is-lore-transitioning');
      loreFadeTimer = setTimeout(() => {
        const prevFocused = state.focusedId;
        const prevY = window.scrollY;
        renderReel();
        window.scrollTo(0, prevY);
        if (prevFocused && visibleMovies.some((m) => m.id === prevFocused)) {
          const idx = visibleMovies.findIndex((m) => m.id === prevFocused);
          if (idx !== -1) currentStepIdx = idx;
        }
        requestAnimationFrame(() => {
          els.reelContainer.classList.remove('is-lore-transitioning');
        });
      }, 105);

      if (els.webModal.classList.contains('is-open')) {
        const activePane = state.webTab === 'crossovers' ? els.webCrossoversPane : els.webMapPane;
        if (state.webTab === 'crossovers') renderWebCrossovers();
        else renderStoryWeb(false);
        if (activePane) {
          activePane.classList.remove('is-pane-entering');
          void activePane.offsetWidth;
          activePane.classList.add('is-pane-entering');
        }
      }
    };

    els.loreTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        setLoreMode(tab.getAttribute('data-lore-mode') === 'fan');
      });
    });
    if (els.mobileLoreBtn) {
      els.mobileLoreBtn.addEventListener('click', () => setLoreMode(!state.loreMode));
    }
    if (els.webCrossoverRevealBtn) {
      els.webCrossoverRevealBtn.addEventListener('click', () => setLoreMode(true));
    }

    // Hovering any Story Web connection line illuminates its arrow, shows a cursor-tracking tooltip box, and updates the explanation bar
    els.webSvg.addEventListener('mousemove', (e) => {
      const edgeGroup = e.target.closest('[data-web-edge]');
      if (edgeGroup) {
        const key = edgeGroup.getAttribute('data-web-edge');
        if (edgeGroup.classList.contains('is-direct')) {
          spotlightWebEdge(key);
        }
        showWebEdgeTooltip(key, e.clientX, e.clientY);
      } else if (activeHoveredEdgeKey) {
        hideWebEdgeTooltip();
      }
    });
    els.webSvg.addEventListener('mouseleave', () => {
      hideWebEdgeTooltip();
    });
    if (els.webScroller) {
      els.webScroller.addEventListener(
        'scroll',
        () => {
          if (activeHoveredEdgeKey) hideWebEdgeTooltip();
        },
        { passive: true }
      );
    }
    if (els.webConnChips) {
      els.webConnChips.addEventListener('mouseover', (e) => {
        const chip = e.target.closest('[data-web-edge-chip]');
        if (chip) {
          spotlightWebEdge(chip.getAttribute('data-web-edge-chip'));
        }
      });
    }

    const setFilterBarOpen = (open) => {
      els.filterBar.classList.toggle('is-open', open);
      els.toggleFilterBtn.classList.toggle('is-active', open);
      els.toggleFilterBtn.setAttribute('aria-expanded', String(open));
      els.filterBar.setAttribute('aria-hidden', String(!open));
      if (!open) setHeroDropdownOpen(false);
    };

    els.toggleFilterBtn.addEventListener('click', () => {
      setFilterBarOpen(!els.filterBar.classList.contains('is-open'));
    });

    if (els.closeFilterBtn) {
      els.closeFilterBtn.addEventListener('click', () => setFilterBarOpen(false));
    }

    if (els.filterResetBtn) {
      els.filterResetBtn.addEventListener('click', () => resetFilters(true));
    }

    els.movieSearchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderReel();
    });

    if (els.heroDropdownBtn) {
      els.heroDropdownBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setHeroDropdownOpen(!els.heroDropdown.classList.contains('is-open'));
      });
    }

    if (els.heroDropdownSearch) {
      els.heroDropdownSearch.addEventListener('input', (e) => {
        renderHeroDropdownList(e.target.value);
      });
    }

    if (els.heroDropdownList) {
      els.heroDropdownList.addEventListener('click', (e) => {
        const opt = e.target.closest('[data-hero-option]');
        if (!opt) return;
        state.heroFilter = opt.getAttribute('data-hero-option');
        syncHeroDropdownUI();
        setHeroDropdownOpen(false);
        renderReel();
        if (visibleMovies[0]) scrollToMovie(visibleMovies[0].id);
      });
    }

    els.phaseFilterRow.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-phase]');
      if (!chip) return;
      state.phaseFilter = chip.getAttribute('data-phase');
      els.phaseFilterRow.querySelectorAll('.phase-chip').forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      renderReel();
      if (visibleMovies[0]) scrollToMovie(visibleMovies[0].id);
    });

    els.bridgesToggleBtn.addEventListener('click', () => toggleBridges());
    els.ribbonBridgesBtn.addEventListener('click', () => toggleBridges());

    if (els.seriesOnlyToggleBtn) {
      els.seriesOnlyToggleBtn.addEventListener('click', () => {
        const nextVal = !state.seriesOnly;
        state.seriesOnly = nextVal;
        if (nextVal) {
          if (!state.includeBridges) {
            state.includeBridges = true;
            savePrefs();
          }
          if (state.mode === 'essential') {
            state.mode = 'release';
            syncMainTabsUI(false);
          }
        }
        syncBridgesToggleUI();
        rebuildHeroOptions();
        syncHeroDropdownUI();
        renderReel();
        if (nextVal && visibleMovies[0]) scrollToMovie(visibleMovies[0].id);
      });
    }

    els.unwatchedToggleBtn.addEventListener('click', () => {
      state.unwatchedOnly = !state.unwatchedOnly;
      els.unwatchedToggleBtn.classList.toggle('is-active', state.unwatchedOnly);
      els.unwatchedToggleBtn.setAttribute('aria-pressed', String(state.unwatchedOnly));
      renderReel();
    });

    els.beginJourneyBtn.addEventListener('click', () => {
      const next = visibleMovies.find((m) => !state.watchedIds.has(m.id)) || visibleMovies[0];
      if (next) scrollToMovie(next.id);
    });

    els.openGuideBtn.addEventListener('click', openGuideModal);
    els.heroGuideBtn.addEventListener('click', openGuideModal);
    els.openWebBtn.addEventListener('click', () => openWebModal());
    if (els.openInterviewsBtn) {
      els.openInterviewsBtn.addEventListener('click', () => openInterviewsModal());
    }
    if (els.mobileInterviewsPill) {
      els.mobileInterviewsPill.addEventListener('click', () => openInterviewsModal());
    }
    els.openQuizBtn.addEventListener('click', openQuizModal);
    els.ribbonQuizBtn.addEventListener('click', openQuizModal);
    els.mobileQuizPill.addEventListener('click', openQuizModal);
    els.openPassportBtn.addEventListener('click', openPassportModal);
    els.footerPassportBtn.addEventListener('click', openPassportModal);
    els.stoneToastOpenPassport.addEventListener('click', openPassportModal);

    els.ribbonShareBtn.addEventListener('click', () => {
      copyToClipboard(buildShareOrderUrl(), els.ribbonShareBtn, 'Share Order');
    });

    els.closeSharedBannerBtn.addEventListener('click', () => {
      els.sharedBanner.hidden = true;
    });

    els.closeGuideBtn.addEventListener('click', closeAllOverlays);
    els.closeDrawerBtn.addEventListener('click', closeAllOverlays);
    els.closeWebBtn.addEventListener('click', closeAllOverlays);
    if (els.closeInterviewsBtn) {
      els.closeInterviewsBtn.addEventListener('click', closeAllOverlays);
    }
    els.closeQuizBtn.addEventListener('click', closeAllOverlays);
    els.closePassportBtn.addEventListener('click', closeAllOverlays);
    els.overlayBackdrop.addEventListener('click', closeAllOverlays);

    // Strictly Scoped YouTube Cast & Makers Interviews Theater Widget Interactions
    els.interviewsTabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextTab = btn.getAttribute('data-interview-tab');
        if (nextTab && nextTab !== state.interviewTab) {
          setInterviewTab(nextTab, false);
        }
      });
    });

    if (els.interviewsSearchInput) {
      els.interviewsSearchInput.addEventListener('input', (e) => {
        state.interviewSearch = e.target.value;
        renderInterviewsModal(false);
      });
    }

    if (els.interviewsHeroPills) {
      els.interviewsHeroPills.addEventListener('click', (e) => {
        const pill = e.target.closest('[data-interview-filter]');
        if (!pill) return;
        const val = pill.getAttribute('data-interview-filter');
        if (isMakersTab()) {
          state.makerGroup = val;
        } else {
          state.interviewHero = val;
        }
        const list = getFilteredInterviews();
        if (list.length) setActiveInterviewId(list[0].id);
        renderInterviewsModal(false);
      });
    }

    if (els.interviewsQueueList) {
      els.interviewsQueueList.addEventListener('click', (e) => {
        const item = e.target.closest('[data-select-interview]');
        if (!item) return;
        setActiveInterviewId(item.getAttribute('data-select-interview'));
        renderInterviewsModal(true);
        if (isCompactViewport() && els.interviewsModal) {
          const layout = els.interviewsModal.querySelector('.yt-widget-layout');
          if (layout) layout.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    }

    if (els.interviewsNowPlaying) {
      els.interviewsNowPlaying.addEventListener('click', (e) => {
        const stepBtn = e.target.closest('[data-interview-step]');
        if (stepBtn) {
          const delta = Number(stepBtn.getAttribute('data-interview-step')) || 0;
          const list = getFilteredInterviews();
          const curId = getActiveInterviewId();
          const curIdx = list.findIndex((iv) => iv.id === curId);
          const next = list[curIdx + delta];
          if (next) {
            setActiveInterviewId(next.id);
            renderInterviewsModal(true);
          }
          return;
        }
        const jumpMovie = e.target.closest('[data-interview-jump-movie]');
        if (jumpMovie) {
          const targetId = jumpMovie.getAttribute('data-interview-jump-movie');
          closeAllOverlays();
          scrollToMovie(targetId);
        }
      });
    }

    if (els.interviewsModal) {
      els.interviewsModal.addEventListener(
        'wheel',
        (e) => {
          if (!e.target.closest('.yt-queue-list, .yt-widget-stage, .interviews-hero-pills, .yt-widget-layout')) {
            e.preventDefault();
          }
        },
        { passive: false }
      );
    }

    // Watch Path Quiz options & actions
    els.quizModal.addEventListener('click', (e) => {
      const opt = e.target.closest('.quiz-opt');
      if (!opt) return;
      const groupEl = opt.closest('[data-quiz-group]');
      if (!groupEl) return;
      const group = groupEl.getAttribute('data-quiz-group');
      state.quiz[group] = opt.getAttribute('data-quiz-val');
      groupEl.querySelectorAll('.quiz-opt').forEach((b) => b.classList.remove('is-selected'));
      opt.classList.add('is-selected');
      updateQuizPreview();
    });

    els.quizLaunchBtn.addEventListener('click', () => {
      const plan = computeQuizPath(state.quiz);
      state.customPath = plan;
      state.includeBridges = plan.withBridges;
      savePrefs();
      syncBridgesToggleUI();
      els.customModeTab.hidden = false;
      els.mobileCustomTab.hidden = false;
      setMode('custom', true);
      closeAllOverlays();
      if (visibleMovies[0]) scrollToMovie(visibleMovies[0].id);
    });

    els.quizCopyLinkBtn.addEventListener('click', () => {
      const plan = computeQuizPath(state.quiz);
      const url = new URL(window.location.href.split('?')[0]);
      url.searchParams.set('path', plan.key);
      if (plan.withBridges) url.searchParams.set('bridges', '1');
      copyToClipboard(url.toString(), els.quizCopyLinkBtn, 'Copy Share Link');
    });

    // Passport inputs & HD PNG export
    els.passportNameInput.addEventListener('input', (e) => {
      state.fanName = e.target.value;
      savePrefs();
    });

    els.downloadStoryBtn.addEventListener('click', () => downloadPassportPng('story'));
    els.downloadWideBtn.addEventListener('click', () => downloadPassportPng('wide'));
    els.copyPassportUrlBtn.addEventListener('click', () => {
      const url = new URL(window.location.href.split('?')[0]);
      const name = (state.fanName.trim() || 'MCU Fan').slice(0, 24);
      url.searchParams.set('p', `${name}:${encodeWatchedMask()}`);
      copyToClipboard(url.toString(), els.copyPassportUrlBtn, 'Copy Share Link');
    });

    els.webJumpTimelineBtn.addEventListener('click', () => {
      const targetId = state.webSelectedId;
      closeAllOverlays();
      if (targetId) scrollToMovie(targetId);
    });

    // Drag-to-scroll & vertical-wheel-to-horizontal-pan inside Story Web canvas
    let webDown = false;
    let webStartX = 0;
    let webStartLeft = 0;
    els.webScroller.addEventListener('mousedown', (e) => {
      if (e.target.closest('.web-node')) return;
      webDown = true;
      webStartX = e.pageX - els.webScroller.offsetLeft;
      webStartLeft = els.webScroller.scrollLeft;
    });
    window.addEventListener('mouseup', () => {
      webDown = false;
    });
    els.webScroller.addEventListener('mousemove', (e) => {
      if (!webDown) return;
      e.preventDefault();
      els.webScroller.scrollLeft = webStartLeft - (e.pageX - els.webScroller.offsetLeft - webStartX) * 1.3;
    });
    els.webScroller.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        e.stopPropagation();
        const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        els.webScroller.scrollLeft += delta;
      },
      { passive: false }
    );
    els.webModal.addEventListener(
      'wheel',
      (e) => {
        if (!e.target.closest('#webScroller, .crossover-scroll-body')) {
          e.preventDefault();
        }
      },
      { passive: false }
    );

    els.hudPrevBtn.addEventListener('click', () => stepByDelta(-1));
    els.hudNextBtn.addEventListener('click', () => stepByDelta(1));

    els.hudSnapBtn.addEventListener('click', () => {
      state.snapEnabled = !state.snapEnabled;
      syncViewportSnapMode();
    });

    // Smart Magnetic Auto-Focus for touch mobiles & tablets (<=880px):
    // Gently locks straddling cards cleanly below the header after scroll inertia settles,
    // while NEVER yanking the user back while reading inside a tall card.
    let isTouchActive = false;
    let compactSnapTimer = null;
    let autoSnapLockUntil = 0;
    let lastScrollYTrack = window.scrollY;
    let lastScrollDir = 1;

    function runCompactAutoFocus() {
      compactSnapTimer = null;
      if (!isCompactViewport() || !state.snapEnabled || isTouchActive || anyOverlayOpen()) return;
      if (!sceneEls.length || Date.now() < autoSnapLockUntil || Date.now() < stepSyncLockUntil) return;

      const vh = window.innerHeight;
      const reelRect = els.reelSection.getBoundingClientRect();
      if (reelRect.top > vh * 0.52) return; // Still viewing Hero
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 28) return; // At footer

      const topbarH = document.querySelector('.topbar')?.offsetHeight || 98;
      const safeTop = topbarH + 10;

      // Guard: if user is calmly reading the middle/lower half of a tall card, do NOT pull them back up
      for (let i = 0; i < sceneEls.length; i++) {
        const card = sceneEls[i].querySelector('.reel-scene-card') || sceneEls[i];
        const r = card.getBoundingClientRect();
        if (r.top < safeTop - 28 && r.bottom > vh - 36) {
          return;
        }
      }

      // Find the card whose top edge is entering or straddling the reading zone
      let targetIdx = -1;
      let bestDist = Infinity;

      for (let i = 0; i < sceneEls.length; i++) {
        const card = sceneEls[i].querySelector('.reel-scene-card') || sceneEls[i];
        const r = card.getBoundingClientRect();
        if (r.bottom < safeTop + 20 || r.top > vh * 0.78) continue;

        // If already neatly aligned under the topbar, no nudge needed
        if (Math.abs(r.top - safeTop) <= 14) return;

        // Bias slightly toward incoming card when scrolling down
        const dist = Math.abs(r.top - safeTop) - (lastScrollDir > 0 && r.top > safeTop && r.top < vh * 0.66 ? 90 : 0);
        if (dist < bestDist) {
          bestDist = dist;
          targetIdx = i;
        }
      }

      if (targetIdx === -1) return;
      const targetCard = sceneEls[targetIdx].querySelector('.reel-scene-card') || sceneEls[targetIdx];
      const targetTop = targetCard.getBoundingClientRect().top + window.scrollY - safeTop;
      if (Math.abs(targetTop - window.scrollY) < 14) return;

      autoSnapLockUntil = Date.now() + 680;
      stepSyncLockUntil = Date.now() + 680;
      currentStepIdx = targetIdx;
      window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
    }

    function scheduleCompactAutoFocus(delayMs = 170) {
      if (!isCompactViewport() || !state.snapEnabled || anyOverlayOpen()) return;
      clearTimeout(compactSnapTimer);
      compactSnapTimer = setTimeout(runCompactAutoFocus, delayMs);
    }

    window.addEventListener(
      'scroll',
      () => {
        const y = window.scrollY;
        if (Math.abs(y - lastScrollYTrack) > 2) {
          lastScrollDir = y > lastScrollYTrack ? 1 : -1;
          lastScrollYTrack = y;
        }
        if (isCompactViewport() && state.snapEnabled && !isTouchActive && Date.now() >= autoSnapLockUntil && Date.now() >= stepSyncLockUntil) {
          scheduleCompactAutoFocus(175);
        }
      },
      { passive: true }
    );

    if ('onscrollend' in window) {
      window.addEventListener(
        'scrollend',
        () => {
          if (isCompactViewport() && state.snapEnabled && !isTouchActive && Date.now() >= autoSnapLockUntil && Date.now() >= stepSyncLockUntil) {
            scheduleCompactAutoFocus(40);
          }
        },
        { passive: true }
      );
    }

    // Discrete 1-movie-per-mouse-wheel scroll (desktop only; compact mobile uses native inertial scroll + Smart Magnetic Auto-Focus)
    window.addEventListener(
      'wheel',
      (e) => {
        if (!state.snapEnabled || isCompactViewport() || !visibleMovies.length) return;
        if (e.ctrlKey || e.metaKey) return;
        if (anyOverlayOpen()) return;
        if (e.target.closest('.dossier-drawer, .guide-modal, .web-modal, .quiz-modal, .passport-modal, .filter-bar, select, textarea')) return;
        const btsScroll = e.target.closest('.bts-facts-scroll');
        if (btsScroll && btsScroll.scrollHeight > btsScroll.clientHeight + 2) return;
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

        e.preventDefault();

        const now = Date.now();
        if (now < wheelLockUntil) return;
        if (Math.abs(e.deltaY) < 8) return;

        wheelLockUntil = now + 660;
        stepByDelta(e.deltaY > 0 ? 1 : -1);
      },
      { passive: false }
    );

    // Update BTS scroll cue button state when scrolling inside a movie's facts feed
    document.addEventListener(
      'scroll',
      (e) => {
        const scrollEl = e.target;
        if (!(scrollEl instanceof HTMLElement) || !scrollEl.classList.contains('bts-facts-scroll')) return;
        const cueBtn = scrollEl.parentElement?.querySelector('.bts-scroll-cue-btn');
        if (!cueBtn) return;
        const atBottom = scrollEl.scrollTop + scrollEl.clientHeight >= scrollEl.scrollHeight - 16;
        cueBtn.classList.toggle('is-at-bottom', atBottom);
        const total = scrollEl.querySelectorAll('.bts-fact-card').length;
        cueBtn.textContent = atBottom ? '↑ Back to #01' : `↓ Scroll · ${total} Facts`;
      },
      true
    );

    // Touch gesture tracking: smooth inertial scroll + magnetic auto-focus on compact touch screens,
    // and crisp 1-Step flick on wide tablets/touchscreens (> 880px).
    let touchStartY = 0;
    let touchStartX = 0;
    let touchStartTime = 0;
    window.addEventListener(
      'touchstart',
      (e) => {
        if (!e.touches.length || anyOverlayOpen()) return;
        isTouchActive = true;
        clearTimeout(compactSnapTimer);
        touchStartY = e.touches[0].clientY;
        touchStartX = e.touches[0].clientX;
        touchStartTime = Date.now();
      },
      { passive: true }
    );
    window.addEventListener(
      'touchcancel',
      () => {
        isTouchActive = false;
        scheduleCompactAutoFocus(190);
      },
      { passive: true }
    );
    window.addEventListener(
      'touchend',
      (e) => {
        isTouchActive = false;
        if (!state.snapEnabled || !visibleMovies.length || anyOverlayOpen()) return;
        if (!e.changedTouches.length) return;
        if (e.target.closest('.mobile-mode-strip, .filter-bar, .web-modal, .quiz-modal, .passport-modal, .bts-facts-scroll')) return;

        if (isCompactViewport()) {
          scheduleCompactAutoFocus(190);
          return;
        }

        const dy = touchStartY - e.changedTouches[0].clientY;
        const dx = Math.abs(touchStartX - e.changedTouches[0].clientX);
        const dt = Date.now() - touchStartTime;
        if (dt < 450 && Math.abs(dy) >= 54 && Math.abs(dy) > dx * 1.4) {
          const now = Date.now();
          if (now >= wheelLockUntil) {
            wheelLockUntil = now + 540;
            stepByDelta(dy > 0 ? 1 : -1);
          }
        }
      },
      { passive: true }
    );

    els.resetProgressBtn.addEventListener('click', () => {
      if (!state.watchedIds.size) return;
      state.watchedIds.clear();
      saveWatchedIds();
      renderReel();
    });

    // Global delegated clicks
    document.addEventListener('click', (e) => {
      const scrub = e.target.closest('[data-scrub-id]');
      if (scrub) {
        scrollToMovie(scrub.getAttribute('data-scrub-id'));
        return;
      }

      const chainJump = e.target.closest('[data-chain-jump]');
      if (chainJump) {
        scrollToMovie(chainJump.getAttribute('data-chain-jump'));
        return;
      }

      const openWebFor = e.target.closest('[data-open-web-for]');
      if (openWebFor) {
        openWebModal(openWebFor.getAttribute('data-open-web-for'));
        return;
      }

      const cardTabBtn = e.target.closest('[data-card-tab]');
      if (cardTabBtn) {
        const movieId = cardTabBtn.getAttribute('data-card-movie');
        const tabName = cardTabBtn.getAttribute('data-card-tab');
        if (movieId && tabName) setCardTab(movieId, tabName);
        return;
      }

      const btsCatBtn = e.target.closest('[data-bts-cat]');
      if (btsCatBtn) {
        const movieId = btsCatBtn.getAttribute('data-bts-movie');
        const cat = btsCatBtn.getAttribute('data-bts-cat');
        if (movieId && cat) setBtsCategory(movieId, cat);
        return;
      }

      const btsScrollNext = e.target.closest('[data-bts-scroll-next]');
      if (btsScrollNext) {
        const movieId = btsScrollNext.getAttribute('data-bts-scroll-next');
        const scrollEl = document.querySelector(`.bts-facts-scroll[data-bts-scroll="${movieId}"]`);
        if (scrollEl) {
          const atBottom = scrollEl.scrollTop + scrollEl.clientHeight >= scrollEl.scrollHeight - 16;
          scrollEl.scrollTo({
            top: atBottom ? 0 : scrollEl.scrollTop + 210,
            behavior: 'smooth'
          });
        }
        return;
      }

      const openBtsDossier = e.target.closest('[data-open-bts-dossier]');
      if (openBtsDossier) {
        openDossier(openBtsDossier.getAttribute('data-open-bts-dossier'), true);
        return;
      }

      const btsLoreBtn = e.target.closest('[data-bts-enable-lore]');
      if (btsLoreBtn) {
        setLoreMode(true);
        return;
      }

      const toggleRecap = e.target.closest('[data-toggle-recap]');
      if (toggleRecap) {
        const movieId = toggleRecap.getAttribute('data-toggle-recap');
        if (state.openRecapIds.has(movieId)) state.openRecapIds.delete(movieId);
        else state.openRecapIds.add(movieId);
        const prevY = window.scrollY;
        renderReel();
        window.scrollTo(0, prevY);
        return;
      }

      const webTabBtn = e.target.closest('[data-web-tab]');
      if (webTabBtn) {
        setWebTab(webTabBtn.getAttribute('data-web-tab'));
        return;
      }

      const crossoverHeroBtn = e.target.closest('[data-crossover-hero]');
      if (crossoverHeroBtn) {
        state.webCrossoverHero = crossoverHeroBtn.getAttribute('data-crossover-hero');
        renderWebCrossovers();
        return;
      }

      const crossoverJump = e.target.closest('[data-crossover-jump]');
      if (crossoverJump) {
        const targetId = crossoverJump.getAttribute('data-crossover-jump');
        closeAllOverlays();
        scrollToMovie(targetId);
        return;
      }

      const webArcBtn = e.target.closest('[data-web-arc]');
      if (webArcBtn) {
        state.webArc = webArcBtn.getAttribute('data-web-arc');
        renderStoryWeb(false);
        return;
      }

      const webEdge = e.target.closest('[data-web-edge]');
      if (webEdge) {
        const edgeKey = webEdge.getAttribute('data-web-edge');
        if (webEdge.classList.contains('is-direct')) {
          spotlightWebEdge(edgeKey);
          if (e.clientX || e.clientY) showWebEdgeTooltip(edgeKey, e.clientX, e.clientY);
        } else if (edgeKey) {
          const [fromId] = edgeKey.split('->');
          if (fromId && entryById.has(fromId)) {
            state.webSelectedId = fromId;
            state.webActiveEdgeKey = edgeKey;
            renderStoryWeb(false);
            if (e.clientX || e.clientY) showWebEdgeTooltip(edgeKey, e.clientX, e.clientY);
          }
        }
        return;
      }

      if (activeHoveredEdgeKey && !e.target.closest('#webEdgeTooltip')) {
        hideWebEdgeTooltip();
      }

      const webEdgeChip = e.target.closest('[data-web-edge-chip]');
      if (webEdgeChip) {
        const edgeKey = webEdgeChip.getAttribute('data-web-edge-chip');
        const targetId = webEdgeChip.getAttribute('data-web-target');
        if (state.webActiveEdgeKey === edgeKey && targetId && entryById.has(targetId)) {
          state.webSelectedId = targetId;
          state.webActiveEdgeKey = null;
          const targetMovie = entryById.get(targetId);
          if (state.webArc !== 'all' && targetMovie && !targetMovie.arcs.includes(state.webArc)) {
            state.webArc = 'all';
          }
          renderStoryWeb(true);
        } else {
          spotlightWebEdge(edgeKey);
        }
        return;
      }

      const webNode = e.target.closest('[data-web-node]');
      if (webNode) {
        const clickedId = webNode.getAttribute('data-web-node');
        const clickedMovie = entryById.get(clickedId);
        state.webSelectedId = clickedId;
        state.webActiveEdgeKey = null;
        if (state.webArc !== 'all' && clickedMovie && !clickedMovie.arcs.includes(state.webArc)) {
          state.webArc = 'all';
        }
        renderStoryWeb(false);
        return;
      }

      const playTrigger = e.target.closest('[data-play-scene]');
      if (playTrigger) {
        const prevPlaying = state.playingMovieId;
        const movieId = playTrigger.getAttribute('data-play-scene');
        const videoId = playTrigger.getAttribute('data-video-id');
        state.playingMovieId = movieId;
        state.playingVideoId = videoId;
        if (prevPlaying && prevPlaying !== movieId) refreshSceneMedia(prevPlaying);
        refreshSceneMedia(movieId);
        return;
      }

      const selectClip = e.target.closest('[data-select-clip]');
      if (selectClip) {
        const movieId = selectClip.getAttribute('data-select-clip');
        const clipIdx = Number(selectClip.getAttribute('data-clip-idx'));
        state.activeClipByMovie.set(movieId, clipIdx);
        if (state.playingMovieId === movieId) {
          const movie = entryById.get(movieId);
          state.playingVideoId = movie?.clips?.[clipIdx]?.videoId || null;
        }
        refreshSceneMedia(movieId);
        return;
      }

      const stopClip = e.target.closest('[data-stop-clip]');
      if (stopClip) {
        const movieId = stopClip.getAttribute('data-stop-clip');
        state.playingMovieId = null;
        state.playingVideoId = null;
        refreshSceneMedia(movieId);
        return;
      }

      const watchBtn = e.target.closest('[data-toggle-watch]');
      if (watchBtn) {
        toggleWatched(watchBtn.getAttribute('data-toggle-watch'));
        return;
      }

      const openBtn = e.target.closest('[data-open-dossier]');
      if (openBtn) {
        openDossier(openBtn.getAttribute('data-open-dossier'));
        return;
      }

      const openInterviewBtn = e.target.closest('[data-open-interview]');
      if (openInterviewBtn) {
        const interviewId = openInterviewBtn.getAttribute('data-open-interview');
        const tab = openInterviewBtn.getAttribute('data-open-interview-tab') || undefined;
        openInterviewsModal({ tab, interviewId, autoplay: true });
        return;
      }

      const drawerJump = e.target.closest('[data-drawer-jump]');
      if (drawerJump) {
        const targetId = drawerJump.getAttribute('data-drawer-jump');
        closeAllOverlays();
        scrollToMovie(targetId);
        return;
      }

      const drawerHero = e.target.closest('[data-drawer-hero]');
      if (drawerHero) {
        const hero = drawerHero.getAttribute('data-drawer-hero');
        state.heroFilter = hero;
        syncHeroDropdownUI();
        closeAllOverlays();
        renderReel();
        if (visibleMovies[0]) scrollToMovie(visibleMovies[0].id);
        return;
      }

      const stoneJump = e.target.closest('[data-stone-jump]');
      if (stoneJump) {
        const targetId = stoneJump.getAttribute('data-stone-jump');
        closeAllOverlays();
        scrollToMovie(targetId);
        return;
      }

      if (els.heroDropdown && els.heroDropdown.classList.contains('is-open') && !e.target.closest('#heroDropdown')) {
        setHeroDropdownOpen(false);
      }
    });

    // Keyboard stepping
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (els.heroDropdown && els.heroDropdown.classList.contains('is-open')) {
          setHeroDropdownOpen(false);
          return;
        }
        closeAllOverlays();
        if (els.filterBar.classList.contains('is-open')) els.toggleFilterBtn.click();
        return;
      }

      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (anyOverlayOpen()) return;

      const isNext =
        e.key === 'ArrowDown' ||
        e.key === 'PageDown' ||
        e.key === 'j' ||
        (e.key === ' ' && !e.shiftKey && tag !== 'BUTTON' && tag !== 'A');
      const isPrev =
        e.key === 'ArrowUp' ||
        e.key === 'PageUp' ||
        e.key === 'k' ||
        (e.key === ' ' && e.shiftKey && tag !== 'BUTTON' && tag !== 'A');

      if (isNext) {
        e.preventDefault();
        stepByDelta(1);
      } else if (isPrev) {
        e.preventDefault();
        stepByDelta(-1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        stepToIndex(-1);
      } else if (e.key === 'End' && visibleMovies.length) {
        e.preventDefault();
        stepToIndex(visibleMovies.length - 1);
      }
    });
  }

  // Bootstrap
  syncViewportSnapMode();
  initStaticControls();
  bindEvents();
  applyInitialUrlParams();
  requestAnimationFrame(syncAllGlidePills);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncAllGlidePills);
  }
})();
