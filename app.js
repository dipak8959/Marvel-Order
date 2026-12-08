/* ==========================================================================
   MARVEL ORDER — Ultra-Clean Vertical Cinema Reel Controller
   Continuous rAF scroll-focus depth physics, living ambient color aura,
   left precision scrubber rail, inline YouTube clips & Disney+ deep links.
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'marvel_order_watched_v1';

  const state = {
    mode: 'release', // 'release' | 'chronological' | 'essential'
    phaseFilter: 'all',
    heroFilter: 'all',
    searchQuery: '',
    unwatchedOnly: false,
    snapEnabled: true,
    focusedId: null,
    webArc: 'all',
    webSelectedId: null,
    activeClipByMovie: new Map(), // movieId -> selected clip index (0 or 1)
    playingMovieId: null,
    playingVideoId: null,
    watchedIds: loadWatchedIds()
  };

  let visibleMovies = [];
  let sceneEls = [];
  let rafPending = false;
  let currentStepIdx = -1; // -1 = Hero, 0..N-1 = Movie scene, N = Footer
  let wheelLockUntil = 0;
  let stepSyncLockUntil = 0;

  const movieById = new Map(MCU_MOVIES.map((m) => [m.id, m]));

  const els = {
    modeBtns: Array.from(document.querySelectorAll('.mode-btn')),
    mobileModeSelect: document.getElementById('mobileModeSelect'),
    toggleFilterBtn: document.getElementById('toggleFilterBtn'),
    filterBar: document.getElementById('filterBar'),
    movieSearchInput: document.getElementById('movieSearchInput'),
    heroFilterSelect: document.getElementById('heroFilterSelect'),
    phaseFilterRow: document.getElementById('phaseFilterRow'),
    unwatchedToggleBtn: document.getElementById('unwatchedToggleBtn'),
    filterSummary: document.getElementById('filterSummary'),

    topbarProgressFill: document.getElementById('topbarProgressFill'),
    topbarProgressText: document.getElementById('topbarProgressText'),
    heroKicker: document.getElementById('heroKicker'),
    beginJourneyBtn: document.getElementById('beginJourneyBtn'),
    heroGuideBtn: document.getElementById('heroGuideBtn'),
    openGuideBtn: document.getElementById('openGuideBtn'),
    openWebBtn: document.getElementById('openWebBtn'),

    scrubberRail: document.getElementById('scrubberRail'),
    scrubberTrack: document.getElementById('scrubberTrack'),
    reelSection: document.getElementById('cinema-reel'),
    reelContainer: document.getElementById('reelContainer'),

    reelHud: document.getElementById('reelHud'),
    hudPrevBtn: document.getElementById('hudPrevBtn'),
    hudNextBtn: document.getElementById('hudNextBtn'),
    hudCounter: document.getElementById('hudCounter'),
    hudSnapBtn: document.getElementById('hudSnapBtn'),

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
    webArcPills: document.getElementById('webArcPills'),
    webScroller: document.getElementById('webScroller'),
    webSvg: document.getElementById('webSvg'),
    webInspTitle: document.getElementById('webInspTitle'),
    webInspLink: document.getElementById('webInspLink'),
    webInspChain: document.getElementById('webInspChain'),
    webJumpTimelineBtn: document.getElementById('webJumpTimelineBtn')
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

  /* ------------------------------------------------------------------------
     ORDERING & FILTERING
     ------------------------------------------------------------------------ */
  function getOrderedBaseList() {
    let list = [...MCU_MOVIES];
    if (state.mode === 'essential') {
      list = list.filter((m) => m.essential).sort((a, b) => a.releaseOrder - b.releaseOrder);
    } else if (state.mode === 'chronological') {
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
      if (state.phaseFilter !== 'all' && String(movie.phase) !== state.phaseFilter) return false;
      if (state.heroFilter !== 'all' && !movie.heroes.includes(state.heroFilter)) return false;
      if (state.unwatchedOnly && state.watchedIds.has(movie.id)) return false;
      if (q) {
        const hay = [
          movie.title,
          movie.saga,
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
  function initStaticControls() {
    const counts = new Map();
    MCU_MOVIES.forEach((m) => m.heroes.forEach((h) => counts.set(h, (counts.get(h) || 0) + 1)));
    const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

    els.heroFilterSelect.innerHTML =
      `<option value="all">All Superheroes (${sorted.length})</option>` +
      sorted.map(([h, c]) => `<option value="${escapeHtml(h)}">${escapeHtml(h)} (${c})</option>`).join('');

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
  }

  /* ------------------------------------------------------------------------
     UPDATE TOPBAR PROGRESS & HERO CTA
     ------------------------------------------------------------------------ */
  function updateProgressUI() {
    const watchedAll = MCU_MOVIES.filter((m) => state.watchedIds.has(m.id)).length;
    const pct = Math.round((watchedAll / MCU_MOVIES.length) * 100);
    els.topbarProgressFill.style.width = `${pct}%`;
    els.topbarProgressText.textContent = `${watchedAll} / ${MCU_MOVIES.length}`;

    const base = getOrderedBaseList();
    const next = base.find((m) => !state.watchedIds.has(m.id)) || base[0];
    const modeName =
      state.mode === 'chronological'
        ? 'Chronological Timeline · 1942 to Multiverse'
        : state.mode === 'essential'
          ? `${base.length} Core Essential Films`
          : '40 Feature Films · Phases 1–6 · Release Order';
    els.heroKicker.textContent = `${modeName} · Official Disney+ App Links`;

    if (watchedAll > 0 && next) {
      els.beginJourneyBtn.textContent = `Continue at #${padSeq(next.activeSeq)} · ${next.title} ↓`;
    } else if (next) {
      els.beginJourneyBtn.textContent = `Begin at #01 · ${next.title} ↓`;
    }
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

  function refreshSceneMedia(movieId) {
    const movie = visibleMovies.find((m) => m.id === movieId);
    const mediaEl = document.querySelector(`#scene-${movieId} .scene-media`);
    if (!movie || !mediaEl) return;
    mediaEl.innerHTML = renderSceneMediaHtml(movie);
  }

  /* ------------------------------------------------------------------------
     RENDER FULL-STAGE VERTICAL CINEMA REEL + LEFT PRECISION SCRUBBER
     ------------------------------------------------------------------------ */
  function renderReel() {
    visibleMovies = getFilteredMovies();
    els.filterSummary.textContent = `${visibleMovies.length} of ${getOrderedBaseList().length} films`;
    updateProgressUI();

    if (!visibleMovies.length) {
      els.reelContainer.innerHTML = `
        <div class="empty-reel">
          <h2>No Films Match These Filters</h2>
          <p>Clear your search, hero, or phase filter to return to the Marvel timeline.</p>
          <button type="button" class="btn btn-primary" id="emptyResetBtn">Reset Filters</button>
        </div>
      `;
      els.scrubberTrack.innerHTML = '<div class="scrubber-line"><div class="scrubber-line-fill" id="scrubberLineFill"></div></div>';
      els.scrubberRail.classList.remove('is-visible');
      els.reelHud.classList.remove('is-visible');
      sceneEls = [];
      const btn = document.getElementById('emptyResetBtn');
      if (btn) btn.addEventListener('click', resetFilters);
      return;
    }

    // Build Left Precision Scrubber Dots
    const dotsHtml = visibleMovies
      .map((m) => {
        const isWatched = state.watchedIds.has(m.id);
        return `
          <button
            type="button"
            class="scrubber-dot ${m.essential ? 'is-essential' : ''} ${isWatched ? 'is-watched' : ''}"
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

    // Build Vertical Cinema Scenes
    let lastPhaseMarker = null;
    let insertedSaga2 = false;
    const parts = [];

    visibleMovies.forEach((movie) => {
      if (!insertedSaga2 && movie.saga === 'Multiverse Saga' && visibleMovies[0].saga === 'Infinity Saga') {
        insertedSaga2 = true;
        parts.push(`
          <div class="saga-interlude" aria-label="Saga II: The Multiverse Saga">
            <div class="saga-interlude-bg" aria-hidden="true"></div>
            <div class="saga-interlude-scrim" aria-hidden="true"></div>
            <div class="saga-interlude-inner">
              <div class="reel-chapter-kicker">Saga II · Phases 4, 5 &amp; 6</div>
              <h2>The Multiverse Saga</h2>
              <p>After <em>Avengers: Endgame</em>, reality splinters into infinite worlds—introducing Shang-Chi, Thunderbolts*, Deadpool &amp; Wolverine, and Marvel's First Family on the collision course to <em>Avengers: Doomsday</em>.</p>
            </div>
          </div>
        `);
      }

      const chapterKey =
        state.mode === 'chronological'
          ? movie.chronoOrder <= 6
            ? 'Chapter I · 1942–2011 · Before The Avengers'
            : movie.chronoOrder <= 14
              ? 'Chapter II · 2012–2015 · Assembly & Space'
              : movie.chronoOrder <= 23
                ? 'Chapter III · 2016–2023 · Civil War to Endgame'
                : movie.chronoOrder <= 34
                  ? 'Chapter IV · 2024–2026 · Multiverse Cracks'
                  : 'Chapter V · 2027+ · Road to Doomsday'
          : `Phase ${movie.phase}`;

      if (chapterKey !== lastPhaseMarker) {
        lastPhaseMarker = chapterKey;
        const kicker = state.mode === 'chronological' ? movie.saga : `${MCU_PHASES[movie.phase].saga} · ${MCU_PHASES[movie.phase].years}`;
        const title = state.mode === 'chronological' ? chapterKey : MCU_PHASES[movie.phase].name;
        parts.push(`
          <div class="reel-chapter-divider">
            <span class="reel-chapter-line" aria-hidden="true"></span>
            <div class="reel-chapter-badge">
              <div class="reel-chapter-kicker">${escapeHtml(kicker)}</div>
              <h2 class="reel-chapter-title">${escapeHtml(title)}</h2>
            </div>
            <span class="reel-chapter-line" aria-hidden="true"></span>
          </div>
        `);
      }

      const isWatched = state.watchedIds.has(movie.id);
      const accentGrad = `linear-gradient(90deg, ${movie.palette[0]}, ${movie.palette[1]}, #D9A441)`;
      const disneyLabel =
        movie.status === 'streaming'
          ? 'Watch on Disney+ App'
          : movie.status === 'theaters'
            ? 'In Theaters Dec 18 · Disney+'
            : 'Upcoming 2027 · Disney+';

      parts.push(`
        <article class="reel-scene" id="scene-${movie.id}" data-scene-id="${movie.id}">
          <div class="reel-scene-card">
            <div class="reel-scene-accent" style="background:${accentGrad}" aria-hidden="true"></div>
            <span class="scene-watermark" aria-hidden="true">${padSeq(movie.activeSeq)}</span>

            <div class="scene-copy">
              <div class="scene-meta-top">
                <span class="scene-seq-pill">#${padSeq(movie.activeSeq)} / ${padSeq(visibleMovies.length)}</span>
                <span>·</span>
                <span>Phase ${movie.phase}</span>
                <span>·</span>
                <span>${movie.releaseYear}</span>
                <span>·</span>
                <span>Story: ${escapeHtml(movie.timelineYear)}</span>
                ${movie.essential ? '<span class="scene-essential-dot">Essential</span>' : ''}
              </div>

              <h3 class="scene-title">${escapeHtml(movie.title)}</h3>
              <p class="scene-hook">${escapeHtml(movie.starterHook)}</p>
              <p class="scene-why">${escapeHtml(movie.whyItMatters)}</p>

              <div class="scene-tags">
                <span class="scene-tag">${formatRuntime(movie.runtimeMin)}</span>
                <span class="scene-tag is-artifact">★ ${escapeHtml(movie.artifact)}</span>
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

                <button
                  type="button"
                  class="watch-pill-btn ${isWatched ? 'is-watched' : ''}"
                  data-toggle-watch="${movie.id}"
                  aria-pressed="${isWatched}"
                >
                  ${isWatched ? '✓ Watched' : 'Mark Watched'}
                </button>

                <button type="button" class="scene-more-btn" data-open-dossier="${movie.id}">
                  Connections &amp; Post-Credits →
                </button>
              </div>
            </div>

            <div class="scene-media">
              ${renderSceneMediaHtml(movie)}
            </div>

            ${renderStoryChainHtml(movie)}
          </div>
        </article>
      `);
    });

    els.reelContainer.innerHTML = parts.join('');
    sceneEls = Array.from(els.reelContainer.querySelectorAll('.reel-scene'));

    // Run physics immediately so visible scene locks cleanly into focus
    requestAnimationFrame(updateReelPhysics);
  }

  function renderStoryChainHtml(movie) {
    const seqMap = new Map(getOrderedBaseList().map((m) => [m.id, m.activeSeq]));

    const prereqAll = movie.watchBefore.map((id) => movieById.get(id)).filter(Boolean);
    const prereqShown = prereqAll.slice(0, 2);
    const prereqExtra = prereqAll.length - prereqShown.length;
    const prereqPills =
      prereqShown
        .map((m) => {
          const seq = seqMap.get(m.id) || m.releaseOrder;
          return `<button type="button" class="chain-pill is-prereq" data-chain-jump="${m.id}" title="Jump to prerequisite: ${escapeHtml(m.title)}"><span class="chain-pill-seq">#${padSeq(seq)}</span><span class="chain-pill-name">${escapeHtml(m.title)}</span></button>`;
        })
        .join('') +
      (prereqExtra > 0
        ? `<button type="button" class="chain-pill is-prereq is-more" data-open-web-for="${movie.id}" title="View all ${prereqAll.length} prerequisites in the Story Web">+${prereqExtra} in Web</button>`
        : '');

    const sequelAll = movie.leadsInto.map((id) => movieById.get(id)).filter(Boolean);
    const sequelShown = sequelAll.slice(0, 2);
    const sequelExtra = sequelAll.length - sequelShown.length;
    const sequelPills =
      sequelShown
        .map((m) => {
          const seq = seqMap.get(m.id) || m.releaseOrder;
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

    // Show left scrubber rail & bottom-right HUD once user scrolls past Hero
    const reelRect = els.reelSection.getBoundingClientRect();
    const inReel = reelRect.top < vh * 0.72;
    els.scrubberRail.classList.toggle('is-visible', inReel);
    els.reelHud.classList.toggle('is-visible', inReel);

    let closestIdx = 0;
    let closestAbs = Infinity;

    sceneEls.forEach((el, idx) => {
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height * 0.5;
      const dist = center - viewportCenter;
      const absDist = Math.abs(dist);

      if (absDist < closestAbs) {
        closestAbs = absDist;
        closestIdx = idx;
      }

      // Only animate items near the viewport for buttery 60fps performance
      if (rect.bottom < -vh || rect.top > vh * 2) return;

      const norm = Math.max(-1, Math.min(1, dist / spread));
      const absNorm = Math.abs(norm);
      // Generous center sweet-spot so the active movie is 100% razor sharp
      const adjusted = absNorm <= 0.14 ? 0 : (absNorm - 0.14) / 0.86;
      const linear = 1 - Math.min(1, adjusted);
      const eased = 0.5 - 0.5 * Math.cos(linear * Math.PI);
      const parallaxPx = (norm * 40).toFixed(1);

      el.style.setProperty('--focus', eased.toFixed(3));
      el.style.setProperty('--parallax', `${parallaxPx}px`);
    });

    const focusedMovie = visibleMovies[closestIdx];
    if (!focusedMovie) return;

    // If user scrolled away from a playing YouTube clip, stop it cleanly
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

      // Morph living ambient cinema aura to match the focused movie's signature palette
      document.documentElement.style.setProperty('--aura-a', focusedMovie.palette[0]);
      document.documentElement.style.setProperty('--aura-b', focusedMovie.palette[1]);

      // Update left precision scrubber dots & constellation glow (gold=prereq, sapphire=sequel)
      const prereqSet = new Set(focusedMovie.watchBefore);
      const sequelSet = new Set(focusedMovie.leadsInto);
      const dots = els.scrubberTrack.querySelectorAll('.scrubber-dot');
      dots.forEach((d, i) => {
        const dotId = d.getAttribute('data-scrub-id');
        d.classList.toggle('is-active', i === closestIdx);
        d.classList.toggle('is-prereq', prereqSet.has(dotId));
        d.classList.toggle('is-sequel', sequelSet.has(dotId));
      });
      const fillEl = document.getElementById('scrubberLineFill');
      if (fillEl) {
        const pct = visibleMovies.length > 1 ? (closestIdx / (visibleMovies.length - 1)) * 100 : 100;
        fillEl.style.height = `${pct}%`;
      }

      // Update Floating Reel HUD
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

    // Update HUD immediately so rapid key/wheel taps advance smoothly
    els.hudCounter.textContent = `${padSeq(clamped + 1)} / ${padSeq(visibleMovies.length)}`;
    els.hudPrevBtn.disabled = clamped <= 0;
    els.hudNextBtn.disabled = clamped >= visibleMovies.length - 1;

    targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function stepByDelta(direction) {
    if (!visibleMovies.length) return;
    // If user is still on the Hero, first downward step goes straight to #01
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
      // Movie hidden by current filters/mode — reveal it cleanly
      resetFilters(false);
      if (state.mode === 'essential' && !movieById.get(movieId)?.essential) {
        setMode('release', false);
      }
      renderReel();
      idx = visibleMovies.findIndex((m) => m.id === movieId);
    }
    if (idx !== -1) stepToIndex(idx);
  }

  /* ------------------------------------------------------------------------
     SLIDE-OVER DETAILS & STORY CONNECTIONS DRAWER + GUIDE MODAL
     ------------------------------------------------------------------------ */
  function openDossier(movieId) {
    const movie = visibleMovies.find((m) => m.id === movieId) || movieById.get(movieId);
    if (!movie) return;

    closeGuideModal(false);
    const seqNum = movie.activeSeq || movie.releaseOrder;
    const isWatched = state.watchedIds.has(movie.id);

    els.drawerKicker.textContent = `Sequence #${padSeq(seqNum)} · Phase ${movie.phase} · ${movie.saga}`;
    els.drawerTitle.textContent = movie.title;

    const beforeLinks = movie.watchBefore
      .map((id) => movieById.get(id))
      .filter(Boolean)
      .map((m) => `<button type="button" class="conn-jump-btn" data-drawer-jump="${m.id}">← ${escapeHtml(m.title)} (${m.releaseYear})</button>`)
      .join('');

    const afterLinks = movie.leadsInto
      .map((id) => movieById.get(id))
      .filter(Boolean)
      .map((m) => `<button type="button" class="conn-jump-btn" data-drawer-jump="${m.id}">${escapeHtml(m.title)} (${m.releaseYear}) →</button>`)
      .join('');

    els.drawerBody.innerHTML = `
      <div style="display:flex;gap:0.6rem;flex-wrap:wrap;">
        <a href="${movie.disneyUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-disney btn-sm" style="flex:1;">
          ▶ Open in Disney+ App
        </a>
        <button type="button" class="watch-pill-btn ${isWatched ? 'is-watched' : ''}" id="drawerWatchBtn">
          ${isWatched ? '✓ Watched' : 'Mark Watched'}
        </button>
      </div>

      <div class="post-credit-alert">
        <strong>Post-Credit Alert:</strong> ${escapeHtml(movie.postCredits)}
      </div>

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
        <div><div class="meta-key">Release Order</div><strong>#${movie.releaseOrder} of ${MCU_MOVIES.length}</strong></div>
        <div><div class="meta-key">Chronological Order</div><strong>#${movie.chronoOrder} of ${MCU_MOVIES.length}</strong></div>
      </div>
    `;

    document.getElementById('drawerWatchBtn').addEventListener('click', () => {
      toggleWatched(movie.id);
      openDossier(movie.id);
    });

    setPageScrollLock(true);
    els.overlayBackdrop.classList.add('is-open');
    els.dossierDrawer.classList.add('is-open');
    els.dossierDrawer.setAttribute('aria-hidden', 'false');
  }

  function setPageScrollLock(locked) {
    document.documentElement.style.overflow = locked ? 'hidden' : '';
    document.body.style.overflow = locked ? 'hidden' : '';
  }

  function anyOverlayOpen() {
    return (
      els.dossierDrawer.classList.contains('is-open') ||
      els.guideModal.classList.contains('is-open') ||
      els.webModal.classList.contains('is-open')
    );
  }

  function closeDossier(restoreScroll = true) {
    els.dossierDrawer.classList.remove('is-open');
    els.dossierDrawer.setAttribute('aria-hidden', 'true');
    if (restoreScroll && !anyOverlayOpen()) {
      els.overlayBackdrop.classList.remove('is-open');
      setPageScrollLock(false);
    }
  }

  function openGuideModal() {
    closeDossier(false);
    closeWebModal(false);
    setPageScrollLock(true);
    els.overlayBackdrop.classList.add('is-open');
    els.guideModal.classList.add('is-open');
    els.guideModal.setAttribute('aria-hidden', 'false');
  }

  function closeGuideModal(restoreScroll = true) {
    els.guideModal.classList.remove('is-open');
    els.guideModal.setAttribute('aria-hidden', 'true');
    if (restoreScroll && !anyOverlayOpen()) {
      els.overlayBackdrop.classList.remove('is-open');
      setPageScrollLock(false);
    }
  }

  /* ------------------------------------------------------------------------
     INTERACTIVE STORY WEB CONSTELLATION MODAL
     ------------------------------------------------------------------------ */
  function openWebModal(targetMovieId) {
    closeDossier(false);
    closeGuideModal(false);
    const chosenId = typeof targetMovieId === 'string' && movieById.has(targetMovieId) ? targetMovieId : null;
    state.webSelectedId = chosenId || state.focusedId || (visibleMovies[0] && visibleMovies[0].id) || 'iron-man';
    if (chosenId) state.webArc = 'all';
    setPageScrollLock(true);
    els.overlayBackdrop.classList.add('is-open');
    els.webModal.classList.add('is-open');
    els.webModal.setAttribute('aria-hidden', 'false');
    renderStoryWeb(true);
  }

  function closeWebModal(restoreScroll = true) {
    els.webModal.classList.remove('is-open');
    els.webModal.setAttribute('aria-hidden', 'true');
    if (restoreScroll && !anyOverlayOpen()) {
      els.overlayBackdrop.classList.remove('is-open');
      setPageScrollLock(false);
    }
  }

  function renderStoryWeb(centerSelected = false) {
    const movies = getOrderedBaseList();

    // Render Storyline Thread Filter Pills
    els.webArcPills.innerHTML = STORY_ARCS.map((arc) => {
      const active = state.webArc === arc.id ? 'is-active' : '';
      return `
        <button type="button" class="web-arc-btn ${active}" data-web-arc="${arc.id}">
          <span class="web-arc-dot" style="background:${arc.color}"></span>
          ${escapeHtml(arc.label)}
        </button>
      `;
    }).join('');

    const stepX = 138;
    const padX = 76;
    const width = Math.max(960, padX * 2 + (movies.length - 1) * stepX);
    const height = 365;
    const centerY = 188;

    els.webSvg.setAttribute('width', String(width));
    els.webSvg.setAttribute('height', String(height));
    els.webSvg.setAttribute('viewBox', `0 0 ${width} ${height}`);

    const posMap = new Map();
    movies.forEach((m, i) => {
      const x = padX + i * stepX;
      let yOff = i % 2 === 0 ? -38 : 40;
      if (m.arcs.includes('avengers') && m.title.startsWith('Avengers')) yOff = -62;
      posMap.set(m.id, { x, y: centerY + yOff, movie: m, idx: i });
    });

    const selected = posMap.get(state.webSelectedId)?.movie || movies[0];
    state.webSelectedId = selected.id;

    let hlSet = null;
    if (state.webArc !== 'all') {
      hlSet = new Set(movies.filter((m) => m.arcs.includes(state.webArc)).map((m) => m.id));
    } else if (selected) {
      hlSet = new Set([selected.id, ...selected.watchBefore, ...selected.leadsInto]);
    }

    const parts = [];

    // Phase zone labels along top (pointer-events none so they never occlude nodes)
    const spans = [];
    movies.forEach((m, i) => {
      const key = state.mode === 'chronological' ? m.saga : `Phase ${m.phase}`;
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
        <rect x="${x1}" y="12" width="${x2 - x1}" height="${height - 24}" rx="8" fill="${fill}" pointer-events="none" />
        <text x="${(x1 + x2) / 2}" y="29" text-anchor="middle" fill="${col}" font-family="JetBrains Mono, monospace" font-size="10.5" letter-spacing="1.2" pointer-events="none">${escapeHtml(sp.key.toUpperCase())}</text>
      `);
    });

    // Subtle sequential spine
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

    // Story connection Bezier curves
    const arcObj = STORY_ARCS.find((a) => a.id === state.webArc);
    movies.forEach((m) => {
      const from = posMap.get(m.id);
      m.leadsInto.forEach((tid) => {
        const to = posMap.get(tid);
        if (!to) return;

        const isPrereqEdge = tid === selected.id;
        const isSequelEdge = m.id === selected.id;
        const isDirect = isPrereqEdge || isSequelEdge;
        const isArcEdge = state.webArc !== 'all' && m.arcs.includes(state.webArc) && to.movie.arcs.includes(state.webArc);

        if (state.webArc !== 'all' && !isArcEdge && !isDirect) return;

        const dx = Math.abs(to.x - from.x);
        const lift = Math.min(118, 30 + dx * 0.14);
        const dir = from.y <= centerY ? -1 : 1;
        const cpY = centerY + dir * lift;
        const midX = (from.x + to.x) / 2;

        const stroke = isPrereqEdge
          ? '#D9A441'
          : isSequelEdge
            ? '#38BDF8'
            : isArcEdge && arcObj
              ? arcObj.color
              : 'rgba(245,241,232,0.16)';

        parts.push(`
          <path d="M ${from.x} ${from.y} Q ${midX} ${cpY} ${to.x} ${to.y}"
            fill="none"
            stroke="${stroke}"
            stroke-opacity="${isDirect ? 0.95 : isArcEdge ? 0.72 : 0.08}"
            stroke-width="${isDirect ? 2.5 : isArcEdge ? 1.8 : 1}"
            pointer-events="none"
            ${isDirect ? '' : 'stroke-dasharray="4 4"'} />
        `);
      });
    });

    // Plot Movie Nodes with generous hit-box covering both circle & title
    const prereqSet = new Set(selected.watchBefore);
    const sequelSet = new Set(selected.leadsInto);

    movies.forEach((m) => {
      const { x, y } = posMap.get(m.id);
      const isSel = m.id === selected.id;
      const isPre = prereqSet.has(m.id);
      const isSeq = sequelSet.has(m.id);
      const isDim = hlSet && !hlSet.has(m.id);

      const r = isSel ? 19 : m.essential ? 16 : 13;
      const fill = isSel
        ? '#D62828'
        : isPre
          ? '#B88424'
          : isSeq
            ? '#0072D2'
            : m.saga === 'Infinity Saga'
              ? '#3A2024'
              : '#18313D';
      const stroke = isSel ? '#F5F1E8' : isPre ? '#ECC26C' : isSeq ? '#7DD3FC' : 'rgba(245,241,232,0.32)';

      const above = y < centerY;
      const ty = above ? y - r - 24 : y + r + 20;
      const yy = above ? y - r - 10 : y + r + 34;
      const hitY = above ? ty - 14 : y - r - 6;
      const hitH = above ? (y + r + 6) - hitY : (yy + 8) - hitY;
      const shortT = m.title.length > 21 ? m.title.slice(0, 19) + '…' : m.title;

      parts.push(`
        <g class="web-node ${isDim ? 'is-dimmed' : ''}" data-web-node="${m.id}" tabindex="0" role="button">
          <rect x="${x - 54}" y="${hitY}" width="108" height="${hitH}" rx="8" fill="transparent" />
          ${isSel ? `<circle cx="${x}" cy="${y}" r="${r + 6}" fill="none" stroke="#D9A441" stroke-width="1.6" stroke-dasharray="3 3" pointer-events="none" />` : ''}
          <circle class="web-node-circle" cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${isSel || isPre || isSeq ? 2.2 : 1.2}" />
          <text x="${x}" y="${y + 4}" text-anchor="middle" fill="#FFF" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" pointer-events="none">${padSeq(m.activeSeq)}</text>
          <text x="${x}" y="${ty}" text-anchor="middle" fill="${isSel ? '#ECC26C' : '#F5F1E8'}" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="${isSel || isPre || isSeq ? '700' : '500'}" pointer-events="none">${escapeHtml(shortT)}</text>
          <text x="${x}" y="${yy}" text-anchor="middle" fill="#8A857C" font-family="JetBrains Mono, monospace" font-size="9.5" pointer-events="none">${m.releaseYear}</text>
        </g>
      `);
    });

    els.webSvg.innerHTML = parts.join('');

    // Update bottom Story Inspector
    const preNames = selected.watchBefore.map((id) => movieById.get(id)?.title).filter(Boolean);
    const seqNames = selected.leadsInto.map((id) => movieById.get(id)?.title).filter(Boolean);
    els.webInspTitle.textContent = `#${padSeq(selected.activeSeq)} · ${selected.title} (${selected.releaseYear})`;
    els.webInspLink.textContent = selected.storyLink || selected.whyItMatters;
    els.webInspChain.textContent =
      `Builds on: ${preNames.length ? preNames.join(', ') : 'None (Origin)'}   ·   Unlocks: ${seqNames.length ? seqNames.join(', ') : 'Saga Climax'}`;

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

    els.modeBtns.forEach((b) => {
      const on = b.getAttribute('data-mode') === mode;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
    });
    els.mobileModeSelect.value = mode;
    if (shouldRender) renderReel();
  }

  function toggleWatched(movieId) {
    if (state.watchedIds.has(movieId)) state.watchedIds.delete(movieId);
    else state.watchedIds.add(movieId);
    saveWatchedIds();

    // Update UI cleanly without losing scroll position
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
    if (state.unwatchedOnly) renderReel();
  }

  function resetFilters(shouldRender = true) {
    state.phaseFilter = 'all';
    state.heroFilter = 'all';
    state.searchQuery = '';
    state.unwatchedOnly = false;
    els.movieSearchInput.value = '';
    els.heroFilterSelect.value = 'all';
    els.unwatchedToggleBtn.classList.remove('is-active');
    els.unwatchedToggleBtn.setAttribute('aria-pressed', 'false');
    els.phaseFilterRow.querySelectorAll('.phase-chip').forEach((c) => {
      c.classList.toggle('is-active', c.getAttribute('data-phase') === 'all');
    });
    if (shouldRender) renderReel();
  }

  /* ------------------------------------------------------------------------
     EVENT DELEGATION & KEYBOARD NAVIGATION
     ------------------------------------------------------------------------ */
  function bindEvents() {
    window.addEventListener('scroll', schedulePhysics, { passive: true });
    window.addEventListener('resize', schedulePhysics, { passive: true });

    els.modeBtns.forEach((b) => {
      b.addEventListener('click', () => {
        setMode(b.getAttribute('data-mode'));
        if (visibleMovies[0]) scrollToMovie(visibleMovies[0].id);
      });
    });

    els.mobileModeSelect.addEventListener('change', (e) => {
      setMode(e.target.value);
    });

    els.toggleFilterBtn.addEventListener('click', () => {
      const open = els.filterBar.classList.toggle('is-open');
      els.toggleFilterBtn.classList.toggle('is-active', open);
      els.toggleFilterBtn.setAttribute('aria-expanded', String(open));
      els.filterBar.setAttribute('aria-hidden', String(!open));
    });

    els.movieSearchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderReel();
    });

    els.heroFilterSelect.addEventListener('change', (e) => {
      state.heroFilter = e.target.value;
      renderReel();
    });

    els.phaseFilterRow.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-phase]');
      if (!chip) return;
      state.phaseFilter = chip.getAttribute('data-phase');
      els.phaseFilterRow.querySelectorAll('.phase-chip').forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      renderReel();
      if (visibleMovies[0]) scrollToMovie(visibleMovies[0].id);
    });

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
    els.openWebBtn.addEventListener('click', openWebModal);
    els.closeGuideBtn.addEventListener('click', () => closeGuideModal(true));
    els.closeDrawerBtn.addEventListener('click', () => closeDossier(true));
    els.closeWebBtn.addEventListener('click', () => closeWebModal(true));
    els.overlayBackdrop.addEventListener('click', () => {
      closeDossier(true);
      closeGuideModal(true);
      closeWebModal(true);
    });

    els.webJumpTimelineBtn.addEventListener('click', () => {
      const targetId = state.webSelectedId;
      closeWebModal(true);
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
    window.addEventListener('mouseup', () => { webDown = false; });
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
        if (!e.target.closest('#webScroller')) {
          e.preventDefault();
        }
      },
      { passive: false }
    );

    els.hudPrevBtn.addEventListener('click', () => stepByDelta(-1));
    els.hudNextBtn.addEventListener('click', () => stepByDelta(1));

    els.hudSnapBtn.addEventListener('click', () => {
      state.snapEnabled = !state.snapEnabled;
      document.documentElement.classList.toggle('snap-enabled', state.snapEnabled);
      els.hudSnapBtn.classList.toggle('is-active', state.snapEnabled);
      els.hudSnapBtn.setAttribute('aria-pressed', String(state.snapEnabled));
      els.hudSnapBtn.textContent = state.snapEnabled ? '1-Step' : 'Free';
    });

    // Discrete 1-movie-per-mouse-wheel scroll (with smooth trackpad inertia guard)
    window.addEventListener(
      'wheel',
      (e) => {
        if (!state.snapEnabled || !visibleMovies.length) return;
        if (e.ctrlKey || e.metaKey) return;
        if (anyOverlayOpen()) return;
        if (e.target.closest('.dossier-drawer, .guide-modal, .web-modal, .filter-bar, select, textarea')) return;
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

        // Always prevent raw pixel scrolling while in 1-Step mode so inertia never overshoots
        e.preventDefault();

        const now = Date.now();
        if (now < wheelLockUntil) return;
        if (Math.abs(e.deltaY) < 8) return;

        wheelLockUntil = now + 660;
        stepByDelta(e.deltaY > 0 ? 1 : -1);
      },
      { passive: false }
    );

    els.resetProgressBtn.addEventListener('click', () => {
      if (!state.watchedIds.size) return;
      state.watchedIds.clear();
      saveWatchedIds();
      renderReel();
    });

    // Global delegated clicks for Reel scenes, Scrubber, Chain Pills, Story Web, Drawer & Guide Modal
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

      const webArcBtn = e.target.closest('[data-web-arc]');
      if (webArcBtn) {
        state.webArc = webArcBtn.getAttribute('data-web-arc');
        renderStoryWeb(false);
        return;
      }

      const webNode = e.target.closest('[data-web-node]');
      if (webNode) {
        const clickedId = webNode.getAttribute('data-web-node');
        const clickedMovie = movieById.get(clickedId);
        state.webSelectedId = clickedId;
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
          const movie = movieById.get(movieId);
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

      const drawerJump = e.target.closest('[data-drawer-jump]');
      if (drawerJump) {
        const targetId = drawerJump.getAttribute('data-drawer-jump');
        closeDossier(true);
        scrollToMovie(targetId);
        return;
      }

      const drawerHero = e.target.closest('[data-drawer-hero]');
      if (drawerHero) {
        const hero = drawerHero.getAttribute('data-drawer-hero');
        state.heroFilter = hero;
        els.heroFilterSelect.value = hero;
        closeDossier(true);
        renderReel();
        if (visibleMovies[0]) scrollToMovie(visibleMovies[0].id);
        return;
      }

      const stoneJump = e.target.closest('[data-stone-jump]');
      if (stoneJump) {
        const targetId = stoneJump.getAttribute('data-stone-jump');
        closeGuideModal(true);
        scrollToMovie(targetId);
      }
    });

    // Keyboard stepping: Down/PageDown/Space/J -> Next movie; Up/PageUp/Shift+Space/K -> Previous movie
    document.addEventListener('keydown', (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'Escape') {
        closeDossier(true);
        closeGuideModal(true);
        closeWebModal(true);
        if (els.filterBar.classList.contains('is-open')) els.toggleFilterBtn.click();
        return;
      }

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
  initStaticControls();
  bindEvents();
  renderReel();
})();
