/* ==========================================================================
   MARVEL ORDER — Client-Side HD MCU Passport Poster Renderer (HTML5 Canvas)
   Generates 9:16 Instagram/TikTok Story (1080x1920) & 16:9 X/Reddit (1600x900)
   IMAX Noir collector posters with glowing Infinity Stones & Fan Rank.
   ========================================================================== */

(function (global) {
  'use strict';

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function renderPassportPoster(canvas, data, format = 'story') {
    const isStory = format === 'story';
    const W = isStory ? 1080 : 1600;
    const H = isStory ? 1920 : 900;
    canvas.width = W;
    canvas.height = H;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 1. Deep Obsidian Archival Backdrop
    ctx.fillStyle = '#08090C';
    ctx.fillRect(0, 0, W, H);

    // 2. Living Ambient Cinema Orbs
    const orb1 = ctx.createRadialGradient(W * 0.85, H * 0.14, 20, W * 0.85, H * 0.14, W * 0.65);
    orb1.addColorStop(0, 'rgba(214, 40, 40, 0.34)');
    orb1.addColorStop(0.5, 'rgba(214, 40, 40, 0.08)');
    orb1.addColorStop(1, 'rgba(8, 9, 12, 0)');
    ctx.fillStyle = orb1;
    ctx.fillRect(0, 0, W, H);

    const orb2 = ctx.createRadialGradient(W * 0.12, H * 0.86, 20, W * 0.12, H * 0.86, W * 0.6);
    orb2.addColorStop(0, 'rgba(217, 164, 65, 0.28)');
    orb2.addColorStop(0.55, 'rgba(0, 114, 210, 0.10)');
    orb2.addColorStop(1, 'rgba(8, 9, 12, 0)');
    ctx.fillStyle = orb2;
    ctx.fillRect(0, 0, W, H);

    // 3. Outer IMAX Collector Frame
    const pad = isStory ? 60 : 48;
    roundRect(ctx, pad, pad, W - pad * 2, H - pad * 2, 34);
    ctx.fillStyle = 'rgba(17, 19, 24, 0.78)';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(245, 241, 232, 0.16)';
    ctx.stroke();

    // Top crimson-to-gold filament
    const gradTop = ctx.createLinearGradient(pad, pad, W - pad, pad);
    gradTop.addColorStop(0, '#D62828');
    gradTop.addColorStop(0.5, '#D9A441');
    gradTop.addColorStop(1, '#38BDF8');
    ctx.fillStyle = gradTop;
    ctx.fillRect(pad + 34, pad, W - (pad + 34) * 2, 4);

    if (isStory) {
      drawStoryLayout(ctx, W, H, pad, data);
    } else {
      drawWideLayout(ctx, W, H, pad, data);
    }
  }

  function drawBrandMark(ctx, x, y, size) {
    roundRect(ctx, x, y, size, size, 10);
    ctx.fillStyle = '#D62828';
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `700 ${Math.round(size * 0.62)}px "Barlow Condensed", Impact, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('M', x + size / 2, y + size / 2 + 2);
  }

  function drawStonesRow(ctx, cx, y, stones, radius, gap) {
    const totalW = stones.length * (radius * 2) + (stones.length - 1) * gap;
    let x = cx - totalW / 2 + radius;

    stones.forEach((s) => {
      ctx.save();
      if (s.unlocked) {
        const glow = ctx.createRadialGradient(x, y, 2, x, y, radius * 2.1);
        glow.addColorStop(0, s.color);
        glow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x, y, radius * 2.1, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fillStyle = s.unlocked ? s.color : 'rgba(245, 241, 232, 0.08)';
      ctx.fill();
      ctx.lineWidth = s.unlocked ? 3 : 1.5;
      ctx.strokeStyle = s.unlocked ? '#F5F1E8' : 'rgba(245, 241, 232, 0.22)';
      ctx.stroke();

      ctx.fillStyle = s.unlocked ? '#F5F1E8' : '#6E6A63';
      ctx.font = '600 17px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(s.name.replace(' Stone', '').toUpperCase(), x, y + radius + 14);
      ctx.restore();

      x += radius * 2 + gap;
    });
  }

  function drawStoryLayout(ctx, W, H, pad, data) {
    const cx = W / 2;

    // Header brand
    drawBrandMark(ctx, pad + 48, pad + 52, 54);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#F5F1E8';
    ctx.font = '700 34px "Barlow Condensed", Impact, sans-serif';
    ctx.fillText('MARVEL ORDER', pad + 120, pad + 79);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#D9A441';
    ctx.font = '600 22px "JetBrains Mono", monospace';
    ctx.fillText('OFFICIAL MCU PASSPORT', W - pad - 48, pad + 79);

    // Fan Name & Rank Hero Block
    ctx.textAlign = 'center';
    ctx.fillStyle = '#A8A399';
    ctx.font = '600 24px "JetBrains Mono", monospace';
    ctx.fillText((data.fanName || 'MCU EXPLORER').toUpperCase(), cx, 320);

    // Rank Pill
    roundRect(ctx, cx - 120, 362, 240, 46, 23);
    ctx.fillStyle = 'rgba(217, 164, 65, 0.16)';
    ctx.fill();
    ctx.strokeStyle = data.rank.color;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = data.rank.color;
    ctx.font = '700 21px "JetBrains Mono", monospace';
    ctx.fillText(data.rank.badge, cx, 386);

    ctx.fillStyle = '#F5F1E8';
    ctx.font = '700 84px "Barlow Condensed", Impact, sans-serif';
    ctx.fillText(data.rank.title.toUpperCase(), cx, 486);

    // Giant Progress Ring
    const ringY = 740;
    const ringR = 162;
    ctx.beginPath();
    ctx.arc(cx, ringY, ringR, 0, Math.PI * 2);
    ctx.lineWidth = 18;
    ctx.strokeStyle = 'rgba(245, 241, 232, 0.09)';
    ctx.stroke();

    const pct = data.totalCount ? data.watchedCount / data.totalCount : 0;
    const startA = -Math.PI / 2;
    const endA = startA + Math.PI * 2 * Math.max(0.01, pct);
    const ringGrad = ctx.createLinearGradient(cx - ringR, ringY, cx + ringR, ringY);
    ringGrad.addColorStop(0, '#D62828');
    ringGrad.addColorStop(0.5, '#D9A441');
    ringGrad.addColorStop(1, '#38BDF8');
    ctx.beginPath();
    ctx.arc(cx, ringY, ringR, startA, endA);
    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    ctx.strokeStyle = ringGrad;
    ctx.stroke();

    ctx.fillStyle = '#F5F1E8';
    ctx.font = '700 108px "Barlow Condensed", Impact, sans-serif';
    ctx.fillText(`${data.watchedCount}/${data.totalCount}`, cx, ringY - 8);
    ctx.fillStyle = '#A8A399';
    ctx.font = '600 24px "JetBrains Mono", monospace';
    ctx.fillText(`${Math.round(pct * 100)}% COMPLETE`, cx, ringY + 62);

    // 3 Stat Cards
    const cardY = 980;
    const cardH = 175;
    const cardW = 278;
    const cards = [
      { k: 'HOURS WATCHED', v: `${data.hoursWatched}h` },
      { k: 'STONES UNLOCKED', v: `${data.stonesUnlocked} / 6` },
      { k: 'TOP HERO', v: data.topHero }
    ];
    cards.forEach((c, idx) => {
      const x = pad + 48 + idx * (cardW + 24);
      roundRect(ctx, x, cardY, cardW, cardH, 22);
      ctx.fillStyle = 'rgba(245, 241, 232, 0.04)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(245, 241, 232, 0.11)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#8A857C';
      ctx.font = '600 18px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(c.k, x + cardW / 2, cardY + 52);

      ctx.fillStyle = '#F5F1E8';
      const fontSize = c.v.length > 10 ? 34 : 52;
      ctx.font = `700 ${fontSize}px "Barlow Condensed", Impact, sans-serif`;
      ctx.fillText(c.v.toUpperCase(), x + cardW / 2, cardY + 118);
    });

    // Infinity Stones Showcase
    ctx.fillStyle = '#D9A441';
    ctx.font = '600 22px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('INFINITY STONES RELIC TRAY', cx, 1255);
    drawStonesRow(ctx, cx, 1345, data.stones, 34, 68);

    // Active Path / Next Up Callout
    roundRect(ctx, pad + 48, 1480, W - (pad + 48) * 2, 165, 24);
    ctx.fillStyle = 'rgba(214, 40, 40, 0.09)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(214, 40, 40, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#ECC26C';
    ctx.font = '600 20px "JetBrains Mono", monospace';
    ctx.fillText('NEXT UP ON MY WATCHLIST', cx, 1534);
    ctx.fillStyle = '#F5F1E8';
    ctx.font = '700 44px "Barlow Condensed", Impact, sans-serif';
    ctx.fillText((data.nextTitle || 'ALL FILMS COMPLETE').toUpperCase(), cx, 1594);

    // Footer CTA
    ctx.fillStyle = '#8A857C';
    ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Build your Marvel watch path & MCU Passport at', cx, H - pad - 115);
    ctx.fillStyle = '#F5F1E8';
    ctx.font = '700 26px "JetBrains Mono", monospace';
    ctx.fillText('dipak8959.github.io/Marvel-Order', cx, H - pad - 68);
  }

  function drawWideLayout(ctx, W, H, pad, data) {
    // Left Column: Brand + Rank + Stats
    const leftX = pad + 64;
    drawBrandMark(ctx, leftX, pad + 52, 48);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#F5F1E8';
    ctx.font = '700 32px "Barlow Condensed", Impact, sans-serif';
    ctx.fillText('MARVEL ORDER', leftX + 66, pad + 76);

    ctx.fillStyle = '#D9A441';
    ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillText(`MCU PASSPORT · ${(data.fanName || 'MCU EXPLORER').toUpperCase()}`, leftX, 224);

    ctx.fillStyle = '#F5F1E8';
    ctx.font = '700 84px "Barlow Condensed", Impact, sans-serif';
    ctx.fillText(data.rank.title.toUpperCase(), leftX, 304);

    // 3 Stats inline
    const stats = [
      { k: 'FILMS WATCHED', v: `${data.watchedCount} / ${data.totalCount}` },
      { k: 'HOURS LOGGED', v: `${data.hoursWatched} hrs` },
      { k: 'TOP HERO', v: data.topHero }
    ];
    stats.forEach((s, idx) => {
      const sx = leftX + idx * 270;
      roundRect(ctx, sx, 380, 246, 134, 18);
      ctx.fillStyle = 'rgba(245, 241, 232, 0.04)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(245, 241, 232, 0.12)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#8A857C';
      ctx.font = '600 15px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(s.k, sx + 22, 418);
      ctx.fillStyle = '#F5F1E8';
      const fs = s.v.length > 10 ? 32 : 44;
      ctx.font = `700 ${fs}px "Barlow Condensed", Impact, sans-serif`;
      ctx.fillText(s.v.toUpperCase(), sx + 22, 472);
    });

    // Stones tray bottom-left
    ctx.textAlign = 'left';
    ctx.fillStyle = '#D9A441';
    ctx.font = '600 17px "JetBrains Mono", monospace';
    ctx.fillText(`INFINITY STONES UNLOCKED (${data.stonesUnlocked} / 6)`, leftX, 586);
    drawStonesRow(ctx, leftX + 382, 656, data.stones, 28, 72);

    // Right Column: Progress Ring + Next Film
    const rightCx = W - pad - 280;
    const ringY = 360;
    const ringR = 148;
    ctx.beginPath();
    ctx.arc(rightCx, ringY, ringR, 0, Math.PI * 2);
    ctx.lineWidth = 16;
    ctx.strokeStyle = 'rgba(245, 241, 232, 0.09)';
    ctx.stroke();

    const pct = data.totalCount ? data.watchedCount / data.totalCount : 0;
    const grad = ctx.createLinearGradient(rightCx - ringR, ringY, rightCx + ringR, ringY);
    grad.addColorStop(0, '#D62828');
    grad.addColorStop(0.5, '#D9A441');
    grad.addColorStop(1, '#38BDF8');
    ctx.beginPath();
    ctx.arc(rightCx, ringY, ringR, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(0.01, pct));
    ctx.lineWidth = 16;
    ctx.lineCap = 'round';
    ctx.strokeStyle = grad;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#F5F1E8';
    ctx.font = '700 92px "Barlow Condensed", Impact, sans-serif';
    ctx.fillText(`${Math.round(pct * 100)}%`, rightCx, ringY - 6);
    ctx.fillStyle = '#A8A399';
    ctx.font = '600 20px "JetBrains Mono", monospace';
    ctx.fillText(data.rank.badge, rightCx, ringY + 54);

    // Next film box
    roundRect(ctx, rightCx - 210, 560, 420, 126, 18);
    ctx.fillStyle = 'rgba(214, 40, 40, 0.1)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(214, 40, 40, 0.35)';
    ctx.stroke();
    ctx.fillStyle = '#ECC26C';
    ctx.font = '600 15px "JetBrains Mono", monospace';
    ctx.fillText('NEXT FILM IN SEQUENCE', rightCx, 602);
    ctx.fillStyle = '#F5F1E8';
    ctx.font = '700 32px "Barlow Condensed", Impact, sans-serif';
    const nextShort = (data.nextTitle || 'ALL COMPLETE').toUpperCase();
    ctx.fillText(nextShort.length > 26 ? nextShort.slice(0, 24) + '…' : nextShort, rightCx, 648);

    // Footer bar
    ctx.textAlign = 'left';
    ctx.fillStyle = '#8A857C';
    ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('40 Films + 16 Disney+ Series · Interactive Story Web · Direct Disney+ Links', leftX, H - pad - 42);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#F5F1E8';
    ctx.font = '700 20px "JetBrains Mono", monospace';
    ctx.fillText('dipak8959.github.io/Marvel-Order', W - pad - 56, H - pad - 42);
  }

  global.PassportRenderer = { renderPassportPoster };
})(window);
