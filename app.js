/* ==========================================================================
   MARVEL ORDER ATLAS — Interactive Graphical Timeline & Watch Controller
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'marvel_order_watched_v1';

  const state = {
    mode: 'release', // 'release' | 'chronological' | 'essential'
    phaseFilter: 'all', // 'all' | 'infinity' | 'multiverse' | '1'..'6'
    heroFilter: 'all',
    searchQuery: '',
    unwatchedOnly: false,
    activeArc: 'all',
    selectedId: null,
    watchedIds: loadWatchedIds()
  };

  const movieById = new Map(MCU_MOVIES.map((m) => [m.id, m]));

  // DOM References
  const els = {
    topbarProgressFill: document.getElementById('topbarProgressFill'),
    topbarProgressText: document.getElementById('topbarProgressText'),
    statTotalFilms: document.getElementById('statTotalFilms'),
    statHoursRemaining: document.getElementById('statHoursRemaining'),
    statCompletionPct: document.getElementById('statCompletionPct'),

    upNextLabel: document.getElementById('upNextLabel'),
    upNextSeq: document.getElementById('upNextSeq'),
    upNextTitle: document.getElementById('upNextTitle'),
    upNextMeta: document.getElementById('upNextMeta'),
    upNextDesc: document.getElementById('upNextDesc'),
    upNextDisneyBtn: document.getElementById('upNextDisneyBtn'),
    upNextInspectBtn: document.getElementById('upNextInspectBtn'),

    heroFastTrackBtn: document.getElementById('heroFastTrackBtn'),
    toggleStarterBtn: document.getElementById('toggleStarterBtn'),
    starterCardsGrid: document.getElementById('starterCardsGrid'),

    modeTabs: Array.from(document.querySelectorAll('.mode-tab')),
    movieSearchInput: document.getElementById('movieSearchInput'),
    heroFilterSelect: document.getElementById('heroFilterSelect'),
    unwatchedToggleBtn: document.getElementById('unwatchedToggleBtn'),
    phaseFilterBar: document.getElementById('phaseFilterBar'),
    resultsSummary: document.getElementById('resultsSummary'),

    arcFilterBar: document.getElementById('arcFilterBar'),
    atlasScroller: document.getElementById('atlasScroller'),
    atlasSvg: document.getElementById('atlasSvg'),
    atlasScrollLeftBtn: document.getElementById('atlasScrollLeftBtn'),
    atlasScrollRightBtn: document.getElementById('atlasScrollRightBtn'),
    atlasFocusNextBtn: document.getElementById('atlasFocusNextBtn'),
    mapTooltip: document.getElementById('mapTooltip'),

    sequenceModeEyebrow: document.getElementById('sequenceModeEyebrow'),
    sequenceModeNote: document.getElementById('sequenceModeNote'),
    sequenceContainer: document.getElementById('sequenceContainer'),

    stonesGrid: document.getElementById('stonesGrid'),
    resetProgressBtn: document.getElementById('resetProgressBtn'),

    drawerBackdrop: document.getElementById('drawerBackdrop'),
    dossierDrawer: document.getElementById('dossierDrawer'),
    drawerHeroBg: document.getElementById('drawerHeroBg'),
    drawerKicker: document.getElementById('drawerKicker'),
    drawerTitle: document.getElementById('drawerTitle'),
    drawerChips: document.getElementById('drawerChips'),
    drawerBody: document.getElementById('drawerBody'),
    drawerCloseBtn: document.getElementById('drawerCloseBtn'),
    drawerPrevBtn: document.getElementById('drawerPrevBtn'),
    drawerNextBtn: document.getElementById('drawerNextBtn')
  };

  /* ------------------------------------------------------------------------
     PERSISTENCE HELPERS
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
      // Ignore storage quota / private mode issues
    }
  }

  /* ------------------------------------------------------------------------
     UTILITIES & SVG GRAPHIC EMBLEMS
     ------------------------------------------------------------------------ */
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

  function getEmblemSvg(type) {
    const stroke = 'stroke="rgba(244,239,230,0.9)" stroke-width="1.6" fill="none"';
    switch (type) {
      case 'reactor':
        return `<svg viewBox="0 0 80 80" class="card-emblem" aria-hidden="true"><circle cx="40" cy="40" r="28" ${stroke}/><circle cx="40" cy="40" r="16" ${stroke}/><polygon points="40,18 59,51 21,51" ${stroke}/><circle cx="40" cy="40" r="6" fill="rgba(244,239,230,0.5)"/></svg>`;
      case 'shield':
        return `<svg viewBox="0 0 80 80" class="card-emblem" aria-hidden="true"><circle cx="40" cy="40" r="30" ${stroke}/><circle cx="40" cy="40" r="21" ${stroke}/><circle cx="40" cy="40" r="12" ${stroke}/><polygon points="40,29 43,37 51,37 45,42 47,50 40,45 33,50 35,42 29,37 37,37" fill="rgba(244,239,230,0.65)"/></svg>`;
      case 'hammer':
        return `<svg viewBox="0 0 80 80" class="card-emblem" aria-hidden="true"><rect x="20" y="18" width="40" height="22" rx="3" ${stroke}/><line x1="40" y1="40" x2="40" y2="68" stroke="rgba(244,239,230,0.9)" stroke-width="3"/><path d="M16 44l10-8-4 12 10-4" ${stroke}/></svg>`;
      case 'avengers':
        return `<svg viewBox="0 0 80 80" class="card-emblem" aria-hidden="true"><circle cx="40" cy="40" r="29" ${stroke}/><path d="M24 58L41 18L53 58M29 45H54" stroke="rgba(244,239,230,0.95)" stroke-width="2.4" fill="none"/></svg>`;
      case 'web':
        return `<svg viewBox="0 0 80 80" class="card-emblem" aria-hidden="true"><circle cx="40" cy="40" r="28" ${stroke}/><circle cx="40" cy="40" r="17" ${stroke}/><circle cx="40" cy="40" r="7" ${stroke}/><path d="M40 12V68M12 40H68M20 20L60 60M60 20L20 60" ${stroke}/></svg>`;
      case 'mystic':
        return `<svg viewBox="0 0 80 80" class="card-emblem" aria-hidden="true"><circle cx="40" cy="40" r="28" ${stroke}/><rect x="22" y="22" width="36" height="36" ${stroke}/><rect x="22" y="22" width="36" height="36" transform="rotate(45 40 40)" ${stroke}/></svg>`;
      case 'panther':
        return `<svg viewBox="0 0 80 80" class="card-emblem" aria-hidden="true"><polygon points="40,14 62,32 54,62 26,62 18,32" ${stroke}/><path d="M27 36l13 8 13-8M31 49l9 6 9-6" ${stroke}/></svg>`;
      case 'gauntlet':
        return `<svg viewBox="0 0 80 80" class="card-emblem" aria-hidden="true"><circle cx="40" cy="40" r="26" ${stroke}/><circle cx="40" cy="18" r="4" fill="rgba(244,239,230,0.8)"/><circle cx="59" cy="29" r="4" fill="rgba(244,239,230,0.8)"/><circle cx="59" cy="51" r="4" fill="rgba(244,239,230,0.8)"/><circle cx="40" cy="62" r="4" fill="rgba(244,239,230,0.8)"/><circle cx="21" cy="51" r="4" fill="rgba(244,239,230,0.8)"/><circle cx="21" cy="29" r="4" fill="rgba(244,239,230,0.8)"/></svg>`;
      case 'quantum':
        return `<svg viewBox="0 0 80 80" class="card-emblem" aria-hidden="true"><ellipse cx="40" cy="40" rx="30" ry="12" ${stroke}/><ellipse cx="40" cy="40" rx="30" ry="12" transform="rotate(60 40 40)" ${stroke}/><ellipse cx="40" cy="40" rx="30" ry="12" transform="rotate(120 40 40)" ${stroke}/><circle cx="40" cy="40" r="4" fill="rgba(244,239,230,0.8)"/></svg>`;
      case 'rings':
        return `<svg viewBox="0 0 80 80" class="card-emblem" aria-hidden="true"><circle cx="32" cy="40" r="18" ${stroke}/><circle cx="48" cy="40" r="18" ${stroke}/><circle cx="40" cy="28" r="14" ${stroke}/></svg>`;
      case 'four':
        return `<svg viewBox="0 0 80 80" class="card-emblem" aria-hidden="true"><circle cx="40" cy="40" r="28" ${stroke}/><path d="M46 58V22L27 46H53" stroke="rgba(244,239,230,0.95)" stroke-width="2.6" fill="none"/></svg>`;
      case 'claws':
        return `<svg viewBox="0 0 80 80" class="card-emblem" aria-hidden="true"><path d="M22 18L36 62M36 16L48 62M50 18L60 60" stroke="rgba(244,239,230,0.9)" stroke-width="2.6" stroke-linecap="round"/></svg>`;
      case 'hourglass':
        return `<svg viewBox="0 0 80 80" class="card-emblem" aria-hidden="true"><polygon points="24,18 56,18 40,40" ${stroke}/><polygon points="24,62 56,62 40,40" ${stroke}/></svg>`;
      default:
        return `<svg viewBox="0 0 80 80" class="card-emblem" aria-hidden="true"><polygon points="40,12 47,31 67,31 51,43 57,63 40,51 23,63 29,43 13,31 33,31" ${stroke}/></svg>`;
    }
  }

  /* ------------------------------------------------------------------------
     SEQUENCE ORDERING & FILTERING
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
    return list.map((movie, idx) => ({
      ...movie,
      activeSeq: idx + 1
    }));
  }

  function getFilteredMovies() {
    const base = getOrderedBaseList();
    const q = state.searchQuery.trim().toLowerCase();

    return base.filter((movie) => {
      if (state.phaseFilter === 'infinity' && movie.saga !== 'Infinity Saga') return false;
      if (state.phaseFilter === 'multiverse' && movie.saga !== 'Multiverse Saga') return false;
      if (/^[1-6]$/.test(state.phaseFilter) && String(movie.phase) !== state.phaseFilter) return false;

      if (state.heroFilter !== 'all' && !movie.heroes.includes(state.heroFilter)) return false;
      if (state.unwatchedOnly && state.watchedIds.has(movie.id)) return false;

      if (q) {
        const haystack = [
          movie.title,
          movie.saga,
          `phase ${movie.phase}`,
          movie.releaseYear,
          movie.timelineYear,
          movie.artifact,
          movie.director,
          movie.starterHook,
          movie.heroes.join(' ')
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }

  function getNextUnwatched(baseList) {
    return baseList.find((m) => !state.watchedIds.has(m.id)) || baseList[baseList.length - 1];
  }

  /* ------------------------------------------------------------------------
     POPULATE STATIC CONTROLS (HERO DROPDOWN, ARC PILLS, STONES)
     ------------------------------------------------------------------------ */
  function initHeroFilter() {
    const counts = new Map();
    MCU_MOVIES.forEach((m) => {
      m.heroes.forEach((h) => counts.set(h, (counts.get(h) || 0) + 1));
    });

    const sortedHeroes = [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([hero, count]) => ({ hero, count }));

    els.heroFilterSelect.innerHTML =
      `<option value="all">All Superheroes (${sortedHeroes.length})</option>` +
      sortedHeroes
        .map(
          ({ hero, count }) =>
            `<option value="${escapeHtml(hero)}">${escapeHtml(hero)} (${count})</option>`
        )
        .join('');
  }

  function renderArcButtons() {
    els.arcFilterBar.innerHTML = STORY_ARCS.map((arc) => {
      const active = state.activeArc === arc.id ? 'is-active' : '';
      return `
        <button type="button" class="arc-btn ${active}" data-arc="${arc.id}">
          <span class="arc-dot" style="background:${arc.color}"></span>
          ${escapeHtml(arc.label)}
        </button>
      `;
    }).join('');
  }

  function renderInfinityStones() {
    els.stonesGrid.innerHTML = INFINITY_STONES.map(
      (stone) => `
      <button type="button" class="stone-card" data-stone-film="${stone.firstFilmId}">
        <span class="stone-orb" style="background:${stone.color}"></span>
        <span class="stone-name">${escapeHtml(stone.name)}</span>
        <span class="stone-vessel">${escapeHtml(stone.vessel)}</span>
        <span class="stone-film"><strong>Debuts:</strong> ${escapeHtml(stone.firstFilmTitle)} — ${escapeHtml(stone.note)}</span>
      </button>
    `
    ).join('');
  }

  /* ------------------------------------------------------------------------
     UPDATE HERO STATS & "UP NEXT" SPOTLIGHT
     ------------------------------------------------------------------------ */
  function updateProgressAndSpotlight() {
    const baseList = getOrderedBaseList();
    const totalInMode = baseList.length;
    const watchedInMode = baseList.filter((m) => state.watchedIds.has(m.id)).length;
    const pct = totalInMode ? Math.round((watchedInMode / totalInMode) * 100) : 0;

    const totalWatchedAll = MCU_MOVIES.filter((m) => state.watchedIds.has(m.id)).length;
    const allPct = Math.round((totalWatchedAll / MCU_MOVIES.length) * 100);

    els.topbarProgressFill.style.width = `${allPct}%`;
    els.topbarProgressText.textContent = `${totalWatchedAll} / ${MCU_MOVIES.length} watched`;

    const remainingMins = baseList
      .filter((m) => !state.watchedIds.has(m.id))
      .reduce((acc, m) => acc + m.runtimeMin, 0);

    els.statTotalFilms.textContent = totalInMode;
    els.statHoursRemaining.textContent = `${Math.round(remainingMins / 60)}h`;
    els.statCompletionPct.textContent = `${pct}%`;

    const nextMovie = getNextUnwatched(baseList);
    if (!nextMovie) return;

    const allDone = watchedInMode === totalInMode;
    const modeLabel =
      state.mode === 'chronological'
        ? 'Timeline Order'
        : state.mode === 'essential'
          ? 'Essential Path'
          : 'Release Order';

    els.upNextLabel.textContent = allDone
      ? 'Sequence Complete!'
      : watchedInMode === 0
        ? 'Your Starting Point'
        : 'Up Next In Your Sequence';
    els.upNextSeq.textContent = `#${padSeq(nextMovie.activeSeq)} · ${modeLabel}`;
    els.upNextTitle.textContent = nextMovie.title;
    els.upNextMeta.innerHTML = `
      <span>${escapeHtml(nextMovie.timelineYear)}</span>
      <span>·</span>
      <span>${formatRuntime(nextMovie.runtimeMin)}</span>
      <span>·</span>
      <span>Phase ${nextMovie.phase}</span>
      <span>·</span>
      <span>${escapeHtml(nextMovie.statusLabel)}</span>
    `;
    els.upNextDesc.textContent = nextMovie.starterHook;
    els.upNextDisneyBtn.href = nextMovie.disneyUrl;
    els.upNextDisneyBtn.innerHTML =
      nextMovie.status === 'streaming'
        ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v14l11-7-11-7z"></path></svg> Watch on Disney+ App`
        : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg> View on Disney+`;
    els.upNextInspectBtn.onclick = () => openDossier(nextMovie.id);
  }

  /* ------------------------------------------------------------------------
     INTERACTIVE GRAPHICAL TIMELINE MAP (SVG CONSTELLATION)
     ------------------------------------------------------------------------ */
  function renderAtlasMap(movies) {
    const svg = els.atlasSvg;
    const svgNS = 'http://www.w3.org/2000/svg';

    if (!movies.length) {
      svg.setAttribute('width', '100%');
      svg.setAttribute('height', '200');
      svg.setAttribute('viewBox', '0 0 800 200');
      svg.innerHTML = `
        <text x="400" y="105" text-anchor="middle" fill="#7E7971" font-family="Plus Jakarta Sans, sans-serif" font-size="14">
          No movies match your current filters. Clear a filter to restore the universe graph.
        </text>
      `;
      return;
    }

    const stepX = 142;
    const padX = 80;
    const width = Math.max(920, padX * 2 + (movies.length - 1) * stepX);
    const height = 368;
    const centerY = 190;

    svg.setAttribute('width', String(width));
    svg.setAttribute('height', String(height));
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);

    const nextUnwatched = getNextUnwatched(getOrderedBaseList());
    const posMap = new Map();

    // Compute smooth wave y-positions so labels never collide
    movies.forEach((m, i) => {
      const x = padX + i * stepX;
      let yOffset = i % 2 === 0 ? -36 : 38;
      if (m.arcs.includes('avengers') && m.title.startsWith('Avengers')) {
        yOffset = -58;
      }
      posMap.set(m.id, { x, y: centerY + yOffset, movie: m, index: i });
    });

    // Determine highlighted set (selected film + its direct connections, OR active Story Arc)
    let highlightedIds = null;
    if (state.selectedId && posMap.has(state.selectedId)) {
      const sel = posMap.get(state.selectedId).movie;
      highlightedIds = new Set([sel.id, ...sel.watchBefore, ...sel.leadsInto]);
    } else if (state.activeArc !== 'all') {
      highlightedIds = new Set(
        movies.filter((m) => m.arcs.includes(state.activeArc)).map((m) => m.id)
      );
    }

    const parts = [];

    // Defs: subtle glow & saga spine gradient
    parts.push(`
      <defs>
        <linearGradient id="spineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#D62828" stop-opacity="0.55" />
          <stop offset="52%" stop-color="#D9A441" stop-opacity="0.6" />
          <stop offset="100%" stop-color="#2EA6A6" stop-opacity="0.65" />
        </linearGradient>
      </defs>
    `);

    // Phase / Era background zone bands along top
    const spans = [];
    movies.forEach((m, i) => {
      const key = state.mode === 'chronological' ? m.saga : `Phase ${m.phase}`;
      const last = spans[spans.length - 1];
      if (!last || last.key !== key) {
        spans.push({ key, startIdx: i, endIdx: i, saga: m.saga });
      } else {
        last.endIdx = i;
      }
    });

    spans.forEach((sp, idx) => {
      const x1 = padX + sp.startIdx * stepX - 48;
      const x2 = padX + sp.endIdx * stepX + 48;
      const bandFill = idx % 2 === 0 ? 'rgba(244, 239, 230, 0.018)' : 'rgba(244, 239, 230, 0.036)';
      const accentColor = sp.saga === 'Infinity Saga' ? '#D9A441' : '#38BDF8';
      parts.push(`
        <rect x="${x1}" y="14" width="${x2 - x1}" height="${height - 28}" rx="8" fill="${bandFill}" />
        <line x1="${x1 + 12}" y1="36" x2="${x2 - 12}" y2="36" stroke="${accentColor}" stroke-opacity="0.28" stroke-width="1" />
        <text x="${(x1 + x2) / 2}" y="29" text-anchor="middle" fill="${accentColor}" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1.2">
          ${escapeHtml(sp.key.toUpperCase())}
        </text>
      `);
    });

    // Main sequential spine curve connecting movie i -> movie i+1
    if (movies.length > 1) {
      let spineD = '';
      movies.forEach((m, i) => {
        const p = posMap.get(m.id);
        if (i === 0) {
          spineD += `M ${p.x} ${p.y}`;
        } else {
          const prev = posMap.get(movies[i - 1].id);
          const midX = (prev.x + p.x) / 2;
          spineD += ` C ${midX} ${prev.y}, ${midX} ${p.y}, ${p.x} ${p.y}`;
        }
      });
      parts.push(
        `<path d="${spineD}" fill="none" stroke="url(#spineGrad)" stroke-width="2.2" stroke-opacity="${highlightedIds ? '0.2' : '0.65'}" />`
      );
    }

    // Story Connection Bezier Arcs (watchBefore -> leadsInto)
    const arcColorObj = STORY_ARCS.find((a) => a.id === state.activeArc);
    movies.forEach((m) => {
      const from = posMap.get(m.id);
      m.leadsInto.forEach((targetId) => {
        const to = posMap.get(targetId);
        if (!to) return;

        const isDirectOfSelected =
          state.selectedId && (m.id === state.selectedId || targetId === state.selectedId);
        const isInActiveArc =
          state.activeArc !== 'all' &&
          m.arcs.includes(state.activeArc) &&
          to.movie.arcs.includes(state.activeArc);

        if (!isDirectOfSelected && !isInActiveArc && state.activeArc !== 'all') return;

        const dx = Math.abs(to.x - from.x);
        const curveHeight = Math.min(115, 28 + dx * 0.14);
        const dir = from.y <= centerY ? -1 : 1;
        const cpY = centerY + dir * curveHeight;
        const midX = (from.x + to.x) / 2;

        const strokeColor = isDirectOfSelected
          ? m.id === state.selectedId
            ? '#38BDF8'
            : '#D9A441'
          : isInActiveArc && arcColorObj
            ? arcColorObj.color
            : 'rgba(244, 239, 230, 0.18)';

        const strokeOpacity = isDirectOfSelected ? 0.92 : isInActiveArc ? 0.72 : highlightedIds ? 0.06 : 0.18;
        const strokeWidth = isDirectOfSelected ? 2.4 : isInActiveArc ? 1.9 : 1.1;
        const dash = isDirectOfSelected ? '' : 'stroke-dasharray="4 4"';

        parts.push(`
          <path
            class="map-connection"
            d="M ${from.x} ${from.y} Q ${midX} ${cpY} ${to.x} ${to.y}"
            stroke="${strokeColor}"
            stroke-opacity="${strokeOpacity}"
            stroke-width="${strokeWidth}"
            ${dash}
          />
        `);
      });
    });

    // Plot Movie Nodes
    movies.forEach((m) => {
      const { x, y } = posMap.get(m.id);
      const isWatched = state.watchedIds.has(m.id);
      const isSelected = state.selectedId === m.id;
      const isNext = nextUnwatched && nextUnwatched.id === m.id && !isWatched;
      const isDimmed = highlightedIds && !highlightedIds.has(m.id);

      const baseColor =
        isWatched
          ? '#34B374'
          : m.saga === 'Infinity Saga'
            ? '#D62828'
            : '#2EA6A6';

      const radius = m.essential ? 18 : 14;
      const strokeRing = m.essential ? '#D9A441' : 'rgba(244, 239, 230, 0.35)';

      // Label placement above top-wave nodes, below bottom-wave nodes with clean ring clearance
      const labelAbove = y < centerY;
      const titleY = labelAbove ? y - radius - 29 : y + radius + 23;
      const yearY = labelAbove ? y - radius - 14 : y + radius + 37;

      const shortTitle = m.title.length > 22 ? m.title.slice(0, 20) + '…' : m.title;
      const yearText = state.mode === 'chronological' ? m.timelineYear : String(m.releaseYear);

      parts.push(`
        <g
          class="map-node ${isDimmed ? 'is-dimmed' : ''} ${isSelected ? 'is-selected' : ''}"
          data-movie-id="${m.id}"
          tabindex="0"
          role="button"
          aria-label="Sequence ${m.activeSeq}: ${escapeHtml(m.title)} (${escapeHtml(yearText)})"
        >
          ${
            isNext
              ? `<circle cx="${x}" cy="${y}" r="${radius + 8}" fill="none" stroke="#D9A441" stroke-width="1.5" stroke-dasharray="3 3" opacity="0.9">
                   <animateTransform attributeName="transform" type="rotate" from="0 ${x} ${y}" to="360 ${x} ${y}" dur="14s" repeatCount="indefinite"/>
                 </circle>`
              : ''
          }
          <circle
            class="node-ring"
            cx="${x}"
            cy="${y}"
            r="${radius + 6}"
            fill="none"
            stroke="#F4EFE6"
            stroke-width="2"
            opacity="${isSelected ? '0.95' : '0'}"
          />
          <circle
            class="node-circle"
            cx="${x}"
            cy="${y}"
            r="${radius}"
            fill="${baseColor}"
            stroke="${strokeRing}"
            stroke-width="${m.essential ? '2.5' : '1.4'}"
          />
          ${
            isWatched
              ? `<path d="M ${x - 5} ${y} l 3.5 3.5 l 7 -7" fill="none" stroke="#0B0C0F" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" pointer-events="none" />`
              : `<text x="${x}" y="${y + 4}" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" pointer-events="none">${padSeq(m.activeSeq)}</text>`
          }
          <text
            x="${x}"
            y="${titleY}"
            text-anchor="middle"
            fill="${isSelected ? '#ECC066' : '#F4EFE6'}"
            font-family="Plus Jakarta Sans, sans-serif"
            font-size="11.5"
            font-weight="${m.essential || isSelected ? '700' : '500'}"
            pointer-events="none"
          >${escapeHtml(shortTitle)}</text>
          <text
            x="${x}"
            y="${yearY}"
            text-anchor="middle"
            fill="#8D887F"
            font-family="JetBrains Mono, monospace"
            font-size="10"
            pointer-events="none"
          >${escapeHtml(yearText)}</text>
        </g>
      `);
    });

    svg.innerHTML = parts.join('');

    // Wire node hover + click + keyboard
    svg.querySelectorAll('.map-node').forEach((node) => {
      const id = node.getAttribute('data-movie-id');
      const movie = movies.find((m) => m.id === id);
      if (!movie) return;

      node.addEventListener('click', () => {
        hideTooltip();
        openDossier(id);
      });

      node.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openDossier(id);
        }
      });

      node.addEventListener('mouseenter', (e) => showTooltip(movie, e));
      node.addEventListener('mousemove', (e) => moveTooltip(e));
      node.addEventListener('mouseleave', hideTooltip);
    });
  }

  function showTooltip(movie, event) {
    els.mapTooltip.innerHTML = `
      <div class="tooltip-seq">#${padSeq(movie.activeSeq)} · Phase ${movie.phase} · ${escapeHtml(movie.timelineYear)}</div>
      <div class="tooltip-title">${escapeHtml(movie.title)}</div>
      <div class="tooltip-hook">${escapeHtml(movie.starterHook)}</div>
      <div class="tooltip-cta">Click for Story Brief &amp; Disney+ App Link →</div>
    `;
    els.mapTooltip.classList.add('is-visible');
    els.mapTooltip.setAttribute('aria-hidden', 'false');
    moveTooltip(event);
  }

  function moveTooltip(event) {
    const pad = 16;
    const tipRect = els.mapTooltip.getBoundingClientRect();
    let left = event.clientX + pad;
    let top = event.clientY + pad;

    if (left + tipRect.width > window.innerWidth - 12) {
      left = event.clientX - tipRect.width - pad;
    }
    if (top + tipRect.height > window.innerHeight - 12) {
      top = event.clientY - tipRect.height - pad;
    }

    els.mapTooltip.style.left = `${Math.max(10, left)}px`;
    els.mapTooltip.style.top = `${Math.max(10, top)}px`;
  }

  function hideTooltip() {
    els.mapTooltip.classList.remove('is-visible');
    els.mapTooltip.setAttribute('aria-hidden', 'true');
  }

  /* ------------------------------------------------------------------------
     RENDER SEQUENCE CARDS GROUPED BY PHASE / SAGA CHAPTER
     ------------------------------------------------------------------------ */
  function renderSequenceList(movies) {
    if (state.mode === 'chronological') {
      els.sequenceModeEyebrow.textContent = 'Story Timeline · Official Disney+ Chronological Order';
      els.sequenceModeNote.textContent =
        'Experience Marvel history in the exact order events occurred in-universe—from 1942 World War II through the Blip to Earth-828.';
    } else if (state.mode === 'essential') {
      const essCount = MCU_MOVIES.filter((m) => m.essential).length;
      els.sequenceModeEyebrow.textContent = `Fast-Track Starter Path · ${essCount} Essential Films`;
      els.sequenceModeNote.textContent =
        'Curated core story movies so a newcomer can understand the Avengers, Thanos, the Multiverse, and Avengers: Doomsday without watching every spinoff.';
    } else {
      els.sequenceModeEyebrow.textContent = 'Starter Recommended · Release Order';
      els.sequenceModeNote.textContent =
        'Watch in exact theatrical release order so every surprise cameo, villain reveal, and post-credit scene lands cleanly without spoilers.';
    }

    els.resultsSummary.textContent = `Showing ${movies.length} of ${getOrderedBaseList().length} films`;

    if (!movies.length) {
      els.sequenceContainer.innerHTML = `
        <div class="empty-state">
          <h3>No Movies Match These Filters</h3>
          <p>Try clearing your search term, superhero filter, or "Unwatched Only" toggle.</p>
          <button type="button" class="btn btn-primary" id="clearAllFiltersBtn">Reset All Filters</button>
        </div>
      `;
      const clearBtn = document.getElementById('clearAllFiltersBtn');
      if (clearBtn) clearBtn.addEventListener('click', resetFilters);
      return;
    }

    // Group movies cleanly
    const groups = [];
    if (state.mode === 'chronological') {
      const eras = [
        {
          id: 'era-early',
          title: 'Chapter I · Legends Before the Avengers',
          badge: '1942 – 2011',
          saga: 'Infinity Saga',
          summary: 'Super-soldiers, cosmic visitors, and the origins of Earth’s mightiest heroes.',
          match: (m) => m.chronoOrder <= 6
        },
        {
          id: 'era-assembly',
          title: 'Chapter II · The Avengers Era & Cosmic Expansion',
          badge: '2012 – 2015',
          saga: 'Infinity Saga',
          summary: 'The Battle of New York, S.H.I.E.L.D.’s fall, the Guardians of the Galaxy, and Ultron.',
          match: (m) => m.chronoOrder >= 7 && m.chronoOrder <= 14
        },
        {
          id: 'era-infinity',
          title: 'Chapter III · Civil War to Endgame',
          badge: '2016 – 2023',
          saga: 'Infinity Saga',
          summary: 'A fractured team faces Thanos in the ultimate battle for the six Infinity Stones.',
          match: (m) => m.chronoOrder >= 15 && m.chronoOrder <= 23
        },
        {
          id: 'era-multiverse',
          title: 'Chapter IV · After the Blip & Multiverse Cracks',
          badge: '2024 – 2026',
          saga: 'Multiverse Saga',
          summary: 'New heroes step up as spells and quantum rifts tear open parallel realities.',
          match: (m) => m.chronoOrder >= 24 && m.chronoOrder <= 34
        },
        {
          id: 'era-doomsday',
          title: 'Chapter V · New Avengers, First Family & Doomsday',
          badge: '2027 · Multiverse Convergence',
          saga: 'Multiverse Saga',
          summary: 'Sam Wilson rebuilds the Avengers as Thunderbolts, Spider-Man, and Fantastic Four converge.',
          match: (m) => m.chronoOrder >= 35
        }
      ];

      eras.forEach((era) => {
        const items = movies.filter(era.match);
        if (items.length) groups.push({ ...era, items });
      });
    } else {
      [1, 2, 3, 4, 5, 6].forEach((phaseNum) => {
        const items = movies.filter((m) => m.phase === phaseNum);
        if (items.length) {
          const meta = MCU_PHASES[phaseNum];
          groups.push({
            id: `phase-${phaseNum}`,
            phaseNum,
            title: meta.name,
            badge: meta.years,
            saga: meta.saga,
            summary: meta.summary,
            items
          });
        }
      });
    }

    let insertedMultiverseBanner = false;

    const html = groups
      .map((group) => {
        let bannerHtml = '';
        if (!insertedMultiverseBanner && group.saga === 'Multiverse Saga') {
          insertedMultiverseBanner = true;
          bannerHtml = `
            <div class="saga-banner" aria-label="Saga Two: The Multiverse Saga">
              <div class="saga-banner-bg" aria-hidden="true"></div>
              <div class="saga-banner-scrim" aria-hidden="true"></div>
              <div class="saga-banner-content">
                <p class="section-eyebrow">Saga II · Phases 4, 5 &amp; 6</p>
                <h2>The Multiverse Saga</h2>
                <p>
                  After the finale of <em>Avengers: Endgame</em>, reality splits into infinite branches—introducing Shang-Chi, the Thunderbolts, Deadpool &amp; Wolverine, and Marvel's First Family on the road to <em>Avengers: Doomsday</em>.
                </p>
              </div>
            </div>
          `;
        }

        const allGroupWatched = group.items.every((m) => state.watchedIds.has(m.id));

        return `
          ${bannerHtml}
          <div class="chapter-block" data-chapter="${group.id}">
            <div class="chapter-header">
              <div>
                <div class="chapter-title-group">
                  <h3 class="chapter-title">${escapeHtml(group.title)}</h3>
                  <span class="chapter-badge">${escapeHtml(group.badge)} · ${group.items.length} ${group.items.length === 1 ? 'film' : 'films'}</span>
                </div>
                <p class="chapter-note">${escapeHtml(group.summary)}</p>
              </div>
              <button
                type="button"
                class="chapter-action-btn"
                data-toggle-group="${group.items.map((m) => m.id).join(',')}"
              >
                ${allGroupWatched ? 'Unmark Chapter' : 'Mark Chapter Watched'}
              </button>
            </div>

            <div class="movies-grid">
              ${group.items.map(renderMovieCard).join('')}
            </div>
          </div>
        `;
      })
      .join('');

    els.sequenceContainer.innerHTML = html;

    // Bind card interactions
    els.sequenceContainer.querySelectorAll('[data-open-dossier]').forEach((el) => {
      el.addEventListener('click', () => openDossier(el.getAttribute('data-open-dossier')));
    });

    els.sequenceContainer.querySelectorAll('[data-toggle-watch]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleWatched(btn.getAttribute('data-toggle-watch'));
      });
    });

    els.sequenceContainer.querySelectorAll('[data-toggle-group]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ids = btn.getAttribute('data-toggle-group').split(',');
        const allChecked = ids.every((id) => state.watchedIds.has(id));
        ids.forEach((id) => {
          if (allChecked) state.watchedIds.delete(id);
          else state.watchedIds.add(id);
        });
        saveWatchedIds();
        renderAll();
      });
    });
  }

  function renderMovieCard(movie) {
    const isWatched = state.watchedIds.has(movie.id);
    const isSelected = state.selectedId === movie.id;
    const gradient = `linear-gradient(135deg, ${movie.palette[0]} 0%, ${movie.palette[1]} 100%)`;

    const disneyBtnClass = movie.status === 'streaming' ? 'disney-link-btn' : 'disney-link-btn is-theaters';
    const disneyBtnText =
      movie.status === 'streaming'
        ? 'Watch on Disney+'
        : movie.status === 'theaters'
          ? 'In Theaters · Disney+'
          : 'Upcoming · Disney+';

    return `
      <article class="movie-card ${isWatched ? 'is-watched' : ''} ${isSelected ? 'is-selected' : ''}" id="card-${movie.id}">
        <div class="card-visual" data-open-dossier="${movie.id}" role="button" tabindex="0" aria-label="Open story brief for ${escapeHtml(movie.title)}">
          <div class="card-visual-bg" style="background:${gradient}"></div>
          ${getEmblemSvg(movie.emblem)}
          <div class="card-visual-top">
            <span class="seq-number">#${padSeq(movie.activeSeq)}</span>
            <div class="card-badges">
              ${movie.essential ? '<span class="badge-essential">Essential</span>' : ''}
              ${movie.status !== 'streaming' ? `<span class="badge-upcoming">${movie.status === 'theaters' ? 'Dec 2026' : 'Dec 2027'}</span>` : ''}
            </div>
          </div>
          <div class="card-visual-bottom">
            <span class="card-timeline-year">Story: ${escapeHtml(movie.timelineYear)}</span>
            <span class="card-runtime">${formatRuntime(movie.runtimeMin)}</span>
          </div>
        </div>

        <div class="card-body">
          <div class="card-title-row">
            <h4 class="card-title" data-open-dossier="${movie.id}">${escapeHtml(movie.title)}</h4>
            <button
              type="button"
              class="watch-check-btn ${isWatched ? 'is-checked' : ''}"
              data-toggle-watch="${movie.id}"
              aria-label="${isWatched ? 'Mark unwatched' : 'Mark as watched'}: ${escapeHtml(movie.title)}"
              aria-pressed="${isWatched}"
              title="${isWatched ? 'Watched! Click to undo' : 'Mark as watched'}"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </button>
          </div>

          <div class="card-meta-line">
            <span>Released ${movie.releaseYear}</span>
            <span>·</span>
            <span>Phase ${movie.phase}</span>
            <span>·</span>
            <span>${escapeHtml(movie.rating)}</span>
          </div>

          <p class="card-hook">${escapeHtml(movie.starterHook)}</p>

          <span class="card-artifact-tag" title="Key story element or artifact">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
            ${escapeHtml(movie.artifact)}
          </span>

          <div class="card-footer">
            <a
              href="${movie.disneyUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="${disneyBtnClass}"
              title="Opens directly in the Disney+ app on mobile or DisneyPlus.com on desktop"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5.14v14l11-7-11-7z"></path>
              </svg>
              ${disneyBtnText}
            </a>
            <button type="button" class="details-btn" data-open-dossier="${movie.id}">
              Guide
            </button>
          </div>
        </div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     SLIDE-OVER MOVIE DOSSIER DRAWER
     ------------------------------------------------------------------------ */
  function openDossier(movieId) {
    hideTooltip();
    const baseList = getOrderedBaseList();
    const movie = baseList.find((m) => m.id === movieId) || movieById.get(movieId);
    if (!movie) return;

    state.selectedId = movieId;
    const isWatched = state.watchedIds.has(movie.id);
    const seqDisplay = movie.activeSeq ? `#${padSeq(movie.activeSeq)}` : `#${padSeq(movie.releaseOrder)}`;

    els.drawerHeroBg.style.background = `linear-gradient(135deg, ${movie.palette[0]} 0%, ${movie.palette[1]} 100%)`;
    els.drawerKicker.textContent = `Sequence ${seqDisplay} · Phase ${movie.phase} · ${movie.saga}`;
    els.drawerTitle.textContent = movie.title;
    els.drawerChips.innerHTML = `
      <span class="drawer-chip">Released ${escapeHtml(movie.releaseDate)}</span>
      <span class="drawer-chip">Story Year: ${escapeHtml(movie.timelineYear)}</span>
      <span class="drawer-chip">${formatRuntime(movie.runtimeMin)}</span>
      ${movie.essential ? '<span class="drawer-chip" style="border-color:#D9A441;color:#ECC066;">Core Essential</span>' : ''}
    `;

    const beforeLinks = movie.watchBefore
      .map((id) => movieById.get(id))
      .filter(Boolean)
      .map(
        (m) => `<button type="button" class="connection-link" data-jump-movie="${m.id}">← ${escapeHtml(m.title)} (${m.releaseYear})</button>`
      )
      .join('');

    const afterLinks = movie.leadsInto
      .map((id) => movieById.get(id))
      .filter(Boolean)
      .map(
        (m) => `<button type="button" class="connection-link" data-jump-movie="${m.id}">${escapeHtml(m.title)} (${m.releaseYear}) →</button>`
      )
      .join('');

    const disneyLabel =
      movie.status === 'streaming'
        ? 'Open in Disney+ App'
        : movie.status === 'theaters'
          ? 'View on Disney+ (In Theaters Dec 18)'
          : 'View Avengers Hub on Disney+';

    els.drawerBody.innerHTML = `
      <div class="drawer-cta-box">
        <div class="drawer-cta-row">
          <a href="${movie.disneyUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-disney">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v14l11-7-11-7z"></path></svg>
            ${disneyLabel}
          </a>
          <button type="button" class="btn btn-ghost" id="drawerWatchToggleBtn">
            ${isWatched ? '✓ Watched' : 'Mark Watched'}
          </button>
        </div>
        <p class="disney-app-note">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="flex-shrink:0" aria-hidden="true">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
            <polyline points="15 3 21 3 21 9"></polyline>
            <line x1="10" y1="14" x2="21" y2="3"></line>
          </svg>
          Official Disney+ universal link — opens directly in the Disney+ app on mobile or DisneyPlus.com on desktop.
        </p>
      </div>

      <div class="dossier-block">
        <h4>Spoiler-Free Plot Hook</h4>
        <p>${escapeHtml(movie.starterHook)}</p>
      </div>

      <div class="dossier-block">
        <h4>Why It Matters In The Sequence</h4>
        <p>${escapeHtml(movie.whyItMatters)}</p>
      </div>

      <div class="post-credit-box">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E83A3A" stroke-width="2" style="flex-shrink:0;margin-top:2px" aria-hidden="true">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
        <div>
          <strong>Post-Credit Alert:</strong> ${escapeHtml(movie.postCredits)}
        </div>
      </div>

      <div class="dossier-block">
        <h4>Story Connections (Click to Jump)</h4>
        <div class="connections-grid">
          <div class="connection-col">
            <div class="connection-col-label">Watch Before</div>
            <div class="connection-list">
              ${beforeLinks || '<span style="font-size:0.8rem;color:var(--ink-muted)">Great starting point — no prerequisites!</span>'}
            </div>
          </div>
          <div class="connection-col">
            <div class="connection-col-label">Leads Directly Into</div>
            <div class="connection-list">
              ${afterLinks || '<span style="font-size:0.8rem;color:var(--ink-muted)">Culminating chapter of this arc.</span>'}
            </div>
          </div>
        </div>
      </div>

      <div class="dossier-block">
        <h4>Featured Heroes (Click to Filter Universe)</h4>
        <div class="hero-pills">
          ${movie.heroes
            .map(
              (h) => `<button type="button" class="hero-pill" data-filter-hero="${escapeHtml(h)}">${escapeHtml(h)}</button>`
            )
            .join('')}
        </div>
      </div>

      <div class="dossier-meta-table">
        <div>
          <div class="meta-cell-label">Director</div>
          <div class="meta-cell-val">${escapeHtml(movie.director)}</div>
        </div>
        <div>
          <div class="meta-cell-label">Key Story Element</div>
          <div class="meta-cell-val">${escapeHtml(movie.artifact)}</div>
        </div>
        <div>
          <div class="meta-cell-label">Release Order Position</div>
          <div class="meta-cell-val">#${movie.releaseOrder} of ${MCU_MOVIES.length}</div>
        </div>
        <div>
          <div class="meta-cell-label">Chronological Position</div>
          <div class="meta-cell-val">#${movie.chronoOrder} of ${MCU_MOVIES.length}</div>
        </div>
      </div>
    `;

    // Prev / Next buttons inside drawer
    const visible = getFilteredMovies();
    const currentIdx = visible.findIndex((m) => m.id === movieId);
    els.drawerPrevBtn.disabled = currentIdx <= 0;
    els.drawerNextBtn.disabled = currentIdx === -1 || currentIdx >= visible.length - 1;
    els.drawerPrevBtn.onclick = () => {
      if (currentIdx > 0) openDossier(visible[currentIdx - 1].id);
    };
    els.drawerNextBtn.onclick = () => {
      if (currentIdx >= 0 && currentIdx < visible.length - 1) openDossier(visible[currentIdx + 1].id);
    };

    // Bind dynamic buttons inside drawer
    document.getElementById('drawerWatchToggleBtn').addEventListener('click', () => {
      toggleWatched(movie.id);
      openDossier(movie.id);
    });

    els.drawerBody.querySelectorAll('[data-jump-movie]').forEach((btn) => {
      btn.addEventListener('click', () => openDossier(btn.getAttribute('data-jump-movie')));
    });

    els.drawerBody.querySelectorAll('[data-filter-hero]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const hero = btn.getAttribute('data-filter-hero');
        state.heroFilter = hero;
        els.heroFilterSelect.value = hero;
        closeDossier();
        renderAll();
        document.getElementById('visual-map').scrollIntoView({ behavior: 'smooth' });
      });
    });

    document.body.style.overflow = 'hidden';
    els.drawerBackdrop.classList.add('is-open');
    els.dossierDrawer.classList.add('is-open');
    els.drawerBackdrop.setAttribute('aria-hidden', 'false');
    els.dossierDrawer.setAttribute('aria-hidden', 'false');

    // Refresh visual highlight on map & cards
    renderAtlasMap(getFilteredMovies());
    highlightSelectedCard();
  }

  function closeDossier() {
    hideTooltip();
    state.selectedId = null;
    document.body.style.overflow = '';
    els.drawerBackdrop.classList.remove('is-open');
    els.dossierDrawer.classList.remove('is-open');
    els.drawerBackdrop.setAttribute('aria-hidden', 'true');
    els.dossierDrawer.setAttribute('aria-hidden', 'true');
    renderAtlasMap(getFilteredMovies());
    highlightSelectedCard();
  }

  function highlightSelectedCard() {
    document.querySelectorAll('.movie-card.is-selected').forEach((el) => el.classList.remove('is-selected'));
    if (state.selectedId) {
      const card = document.getElementById(`card-${state.selectedId}`);
      if (card) card.classList.add('is-selected');
    }
  }

  /* ------------------------------------------------------------------------
     STATE MUTATIONS
     ------------------------------------------------------------------------ */
  function toggleWatched(movieId) {
    if (state.watchedIds.has(movieId)) {
      state.watchedIds.delete(movieId);
    } else {
      state.watchedIds.add(movieId);
    }
    saveWatchedIds();
    renderAll();
  }

  function setMode(mode) {
    state.mode = mode;
    els.modeTabs.forEach((tab) => {
      const isMatch = tab.getAttribute('data-mode') === mode;
      tab.classList.toggle('is-active', isMatch);
      tab.setAttribute('aria-selected', String(isMatch));
    });
    renderAll();
  }

  function resetFilters() {
    state.phaseFilter = 'all';
    state.heroFilter = 'all';
    state.searchQuery = '';
    state.unwatchedOnly = false;
    state.activeArc = 'all';

    els.movieSearchInput.value = '';
    els.heroFilterSelect.value = 'all';
    els.unwatchedToggleBtn.classList.remove('is-active');
    els.unwatchedToggleBtn.setAttribute('aria-pressed', 'false');
    els.phaseFilterBar.querySelectorAll('.phase-pill').forEach((p) => {
      p.classList.toggle('is-active', p.getAttribute('data-phase') === 'all');
    });

    renderArcButtons();
    renderAll();
  }

  function focusNextOnAtlas() {
    const visible = getFilteredMovies();
    const next = visible.find((m) => !state.watchedIds.has(m.id)) || visible[0];
    if (!next) return;
    const idx = visible.findIndex((m) => m.id === next.id);
    const targetX = Math.max(0, 76 + idx * 136 - els.atlasScroller.clientWidth / 2);
    els.atlasScroller.scrollTo({ left: targetX, behavior: 'smooth' });
  }

  function renderAll() {
    const filtered = getFilteredMovies();
    updateProgressAndSpotlight();
    renderAtlasMap(filtered);
    renderSequenceList(filtered);
  }

  /* ------------------------------------------------------------------------
     DRAG-TO-SCROLL FOR INTERACTIVE MAP
     ------------------------------------------------------------------------ */
  function initAtlasDragScroll() {
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    els.atlasScroller.addEventListener('mousedown', (e) => {
      if (e.target.closest('.map-node')) return;
      isDown = true;
      startX = e.pageX - els.atlasScroller.offsetLeft;
      scrollLeft = els.atlasScroller.scrollLeft;
    });

    window.addEventListener('mouseup', () => {
      isDown = false;
    });

    els.atlasScroller.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - els.atlasScroller.offsetLeft;
      const walk = (x - startX) * 1.3;
      els.atlasScroller.scrollLeft = scrollLeft - walk;
    });
  }

  /* ------------------------------------------------------------------------
     EVENT LISTENERS & BOOTSTRAP
     ------------------------------------------------------------------------ */
  function bindEvents() {
    els.modeTabs.forEach((tab) => {
      tab.addEventListener('click', () => setMode(tab.getAttribute('data-mode')));
    });

    els.heroFastTrackBtn.addEventListener('click', () => {
      setMode('essential');
      document.getElementById('visual-map').scrollIntoView({ behavior: 'smooth' });
    });

    els.toggleStarterBtn.addEventListener('click', () => {
      const collapsed = els.starterCardsGrid.classList.toggle('is-collapsed');
      els.toggleStarterBtn.textContent = collapsed ? 'Show Guide' : 'Hide Guide';
      els.toggleStarterBtn.setAttribute('aria-expanded', String(!collapsed));
    });

    els.movieSearchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderAll();
    });

    els.heroFilterSelect.addEventListener('change', (e) => {
      state.heroFilter = e.target.value;
      renderAll();
    });

    els.unwatchedToggleBtn.addEventListener('click', () => {
      state.unwatchedOnly = !state.unwatchedOnly;
      els.unwatchedToggleBtn.classList.toggle('is-active', state.unwatchedOnly);
      els.unwatchedToggleBtn.setAttribute('aria-pressed', String(state.unwatchedOnly));
      renderAll();
    });

    els.phaseFilterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.phase-pill');
      if (!btn) return;
      state.phaseFilter = btn.getAttribute('data-phase');
      els.phaseFilterBar.querySelectorAll('.phase-pill').forEach((p) => p.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderAll();
    });

    els.arcFilterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.arc-btn');
      if (!btn) return;
      state.activeArc = btn.getAttribute('data-arc');
      renderArcButtons();
      renderAtlasMap(getFilteredMovies());
    });

    els.atlasScrollLeftBtn.addEventListener('click', () => {
      els.atlasScroller.scrollBy({ left: -420, behavior: 'smooth' });
    });

    els.atlasScrollRightBtn.addEventListener('click', () => {
      els.atlasScroller.scrollBy({ left: 420, behavior: 'smooth' });
    });

    els.atlasFocusNextBtn.addEventListener('click', focusNextOnAtlas);

    els.stonesGrid.addEventListener('click', (e) => {
      const card = e.target.closest('[data-stone-film]');
      if (!card) return;
      openDossier(card.getAttribute('data-stone-film'));
    });

    els.drawerCloseBtn.addEventListener('click', closeDossier);
    els.drawerBackdrop.addEventListener('click', closeDossier);

    els.resetProgressBtn.addEventListener('click', () => {
      if (state.watchedIds.size === 0) return;
      state.watchedIds.clear();
      saveWatchedIds();
      renderAll();
    });

    els.atlasScroller.addEventListener('scroll', hideTooltip, { passive: true });
    els.atlasScroller.addEventListener('mouseleave', hideTooltip);
    window.addEventListener('scroll', hideTooltip, { passive: true });

    document.addEventListener('keydown', (e) => {
      if (!els.dossierDrawer.classList.contains('is-open')) return;
      if (e.key === 'Escape') {
        closeDossier();
      } else if (e.key === 'ArrowLeft' && !els.drawerPrevBtn.disabled) {
        els.drawerPrevBtn.click();
      } else if (e.key === 'ArrowRight' && !els.drawerNextBtn.disabled) {
        els.drawerNextBtn.click();
      }
    });
  }

  // Initialize App
  initHeroFilter();
  renderArcButtons();
  renderInfinityStones();
  initAtlasDragScroll();
  bindEvents();
  renderAll();
})();
