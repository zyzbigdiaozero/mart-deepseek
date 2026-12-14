import * as THREE from 'three';
import { canvasTexture, rr, drawDrop, text, spacedText, mulberry, JP_FONT } from './materials.js';

/* ------------------------------------------------------------------ */
/* Surface textures                                                    */
/* ------------------------------------------------------------------ */
export const pavingTexture = () => canvasTexture(512, 512, (g, W, H) => {
  const rnd = mulberry(11);
  const n = 4, s = W / n;
  g.fillStyle = '#52647e';
  g.fillRect(0, 0, W, H);
  for (let iy = 0; iy < n; iy++) {
    for (let ix = 0; ix < n; ix++) {
      const tone = 126 + Math.floor(rnd() * 16);
      g.fillStyle = `rgb(${tone - 8},${tone},${tone + 18})`;
      g.fillRect(ix * s + 3, iy * s + 3, s - 6, s - 6);
      // subtle corner highlight
      g.fillStyle = 'rgba(255,255,255,.10)';
      g.fillRect(ix * s + 5, iy * s + 5, s - 10, 3);
      for (let k = 0; k < 10; k++) {
        g.fillStyle = `rgba(40,60,90,${0.02 + rnd() * 0.035})`;
        const px = ix * s + 8 + rnd() * (s - 16), py = iy * s + 8 + rnd() * (s - 16);
        g.fillRect(px, py, 2 + rnd() * 6, 2);
      }
    }
  }
  // damp edges
  g.strokeStyle = 'rgba(40,62,92,.20)';
  g.lineWidth = 4;
  g.strokeRect(2, 2, W - 4, H - 4);
});

export const interiorFloorTexture = () => canvasTexture(512, 512, (g, W, H) => {
  const n = 4, s = W / n;
  const rnd = mulberry(21);
  g.fillStyle = '#b9966c';
  g.fillRect(0, 0, W, H);
  for (let iy = 0; iy < n; iy++) {
    for (let ix = 0; ix < n; ix++) {
      const alt = (ix + iy) % 2 === 0;
      g.fillStyle = alt ? '#e8ca98' : '#dfbd8a';
      g.fillRect(ix * s + 2, iy * s + 2, s - 4, s - 4);
      g.fillStyle = 'rgba(255,255,255,.16)';
      g.fillRect(ix * s + 5, iy * s + 5, s - 10, 2);
      for (let k = 0; k < 6; k++) {
        g.fillStyle = `rgba(140,105,70,${0.02 + rnd() * 0.035})`;
        g.fillRect(ix * s + 10 + rnd() * (s - 20), iy * s + 10 + rnd() * (s - 20), 6 + rnd() * 18, 1.5);
      }
    }
  }
});

export const asphaltTexture = () => canvasTexture(512, 512, (g, W, H) => {
  const rnd = mulberry(31);
  const grad = g.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, '#1a283d');
  grad.addColorStop(0.5, '#162235');
  grad.addColorStop(1, '#1d2c42');
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < 9000; i++) {
    const x = rnd() * W, y = rnd() * H, r = 0.4 + rnd() * 1.4;
    const light = rnd() > 0.5;
    g.fillStyle = light ? `rgba(160,190,225,${0.025 + rnd() * 0.05})` : `rgba(5,10,20,${0.05 + rnd() * 0.08})`;
    g.fillRect(x, y, r, r);
  }
  // faint repair seams
  g.strokeStyle = 'rgba(110,140,180,.10)';
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(40, 110); g.lineTo(190, 118); g.lineTo(250, 180); g.lineTo(420, 190);
  g.stroke();
  g.beginPath();
  g.moveTo(300, 400); g.lineTo(340, 512);
  g.stroke();
});

export const alleyTexture = () => canvasTexture(512, 512, (g, W, H) => {
  const rnd = mulberry(41);
  g.fillStyle = '#2f3c4f';
  g.fillRect(0, 0, W, H);
  const rows = 8, rowH = H / rows;
  for (let r = 0; r < rows; r++) {
    let x = (r % 2) * -40;
    while (x < W) {
      const w = 65 + Math.floor(rnd() * 55);
      const v = 62 + Math.floor(rnd() * 18);
      g.fillStyle = `rgb(${v - 8},${v + 2},${v + 16})`;
      rr(g, x + 2, r * rowH + 2, w - 4, rowH - 4, 5); g.fill();
      g.fillStyle = 'rgba(200,225,255,.07)';
      g.fillRect(x + 6, r * rowH + 4, w - 12, 3);
      x += w;
    }
  }
  // moss / wet patches
  for (let i = 0; i < 14; i++) {
    g.fillStyle = 'rgba(70,120,95,.10)';
    g.beginPath();
    g.ellipse(rnd() * W, rnd() * H, 10 + rnd() * 30, 4 + rnd() * 10, rnd() * 3, 0, 7);
    g.fill();
  }
});

export const tactileTexture = () => canvasTexture(256, 256, (g, W, H) => {
  g.fillStyle = '#e2b243';
  g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(120,84,20,.35)';
  g.lineWidth = 3;
  g.strokeRect(1.5, 1.5, W - 3, H - 3);
  for (let y = 0; y < 4; y++) {
    for (let x = 0; x < 4; x++) {
      const cx = 32 + x * 64, cy = 32 + y * 64;
      g.fillStyle = 'rgba(120,82,12,.35)';
      g.beginPath(); g.arc(cx + 2, cy + 3, 15, 0, 7); g.fill();
      g.fillStyle = '#f4cc62';
      g.beginPath(); g.arc(cx, cy, 14.5, 0, 7); g.fill();
      g.fillStyle = 'rgba(255,246,200,.7)';
      g.beginPath(); g.arc(cx - 4, cy - 5, 5, 0, 7); g.fill();
    }
  }
});

export const ribbedShutterTexture = () => canvasTexture(256, 512, (g, W, H) => {
  g.fillStyle = '#586a80';
  g.fillRect(0, 0, W, H);
  const n = 26, h = H / n;
  for (let i = 0; i < n; i++) {
    const grd = g.createLinearGradient(0, i * h, 0, (i + 1) * h);
    grd.addColorStop(0, '#33455c');
    grd.addColorStop(0.25, '#7a8da3');
    grd.addColorStop(0.55, '#61758d');
    grd.addColorStop(1, '#2d3c52');
    g.fillStyle = grd;
    g.fillRect(0, i * h, W, h - 2);
  }
  // scuffs
  const rnd = mulberry(51);
  for (let i = 0; i < 30; i++) {
    g.fillStyle = `rgba(210,225,245,${0.03 + rnd() * 0.05})`;
    g.fillRect(rnd() * W, rnd() * H, 8 + rnd() * 30, 2);
  }
});

export const awningStripes = () => canvasTexture(256, 256, (g, W, H) => {
  const cols = ['#e9e3cd', '#559b91'];
  const n = 8, w = W / n;
  for (let i = 0; i < n; i++) {
    g.fillStyle = cols[i % 2];
    g.fillRect(i * w, 0, w, H);
  }
  const grd = g.createLinearGradient(0, 0, 0, H);
  grd.addColorStop(0, 'rgba(255,255,255,.16)');
  grd.addColorStop(0.6, 'rgba(0,0,0,0)');
  grd.addColorStop(1, 'rgba(10,20,35,.28)');
  g.fillStyle = grd;
  g.fillRect(0, 0, W, H);
});

export const woodTexture = () => canvasTexture(256, 256, (g, W, H) => {
  g.fillStyle = '#6b4c3b';
  g.fillRect(0, 0, W, H);
  const rnd = mulberry(61);
  for (let i = 0; i < 34; i++) {
    g.strokeStyle = `rgba(${rnd() > 0.5 ? '30,18,12' : '190,150,110'},${0.05 + rnd() * 0.09})`;
    g.lineWidth = 1 + rnd() * 2;
    const y = rnd() * H;
    g.beginPath();
    g.moveTo(0, y);
    g.bezierCurveTo(W * 0.3, y + rnd() * 10 - 5, W * 0.7, y + rnd() * 10 - 5, W, y + rnd() * 6 - 3);
    g.stroke();
  }
  for (let i = 0; i < 4; i++) {
    g.strokeStyle = 'rgba(20,12,8,.22)';
    g.lineWidth = 2;
    g.beginPath(); g.moveTo(0, i * 64 + 1); g.lineTo(W, i * 64 + 1); g.stroke();
  }
});

/* ------------------------------------------------------------------ */
/* Brand sign textures                                                 */
/* ------------------------------------------------------------------ */
function drawUmbrellaBadge(g, cx, cy, r, bg, ink, accent) {
  g.save();
  g.fillStyle = bg;
  g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
  g.fillStyle = ink;
  g.beginPath();
  g.moveTo(cx - r * 0.62, cy + r * 0.08);
  g.quadraticCurveTo(cx - r * 0.4, cy - r * 0.62, cx, cy - r * 0.66);
  g.quadraticCurveTo(cx + r * 0.4, cy - r * 0.62, cx + r * 0.62, cy + r * 0.08);
  g.quadraticCurveTo(cx + r * 0.32, cy - r * 0.08, cx, cy + r * 0.08);
  g.quadraticCurveTo(cx - r * 0.32, cy - r * 0.08, cx - r * 0.62, cy + r * 0.08);
  g.closePath(); g.fill();
  g.strokeStyle = ink; g.lineWidth = r * 0.095; g.lineCap = 'round';
  g.beginPath();
  g.moveTo(cx, cy + r * 0.05); g.lineTo(cx, cy + r * 0.38);
  g.arc(cx - r * 0.14, cy + r * 0.38, r * 0.14, 0, Math.PI * 0.85);
  g.stroke();
  drawDrop(g, cx + r * 0.68, cy - r * 0.33, r * 0.13, accent);
  drawDrop(g, cx - r * 0.6, cy - r * 0.48, r * 0.105, accent);
  g.restore();
}

export const storeSignFront = () => canvasTexture(2048, 256, (g, W, H) => {
  const grd = g.createLinearGradient(0, 0, 0, H);
  grd.addColorStop(0, '#fffaf0');
  grd.addColorStop(0.55, '#fff4e0');
  grd.addColorStop(1, '#ffe8ca');
  g.fillStyle = grd; g.fillRect(0, 0, W, H);
  g.fillStyle = '#17656d'; g.fillRect(0, 0, W, 9);
  g.fillStyle = '#1d7d80'; g.fillRect(0, H - 27, W, 15);
  g.fillStyle = '#f48b4d'; g.fillRect(0, H - 12, W, 8);
  g.fillStyle = '#f3c56b'; g.fillRect(0, H - 4, W, 4);
  // tiny raindrop pattern
  for (let i = 0; i < 16; i++) drawDrop(g, 1460 + (i % 8) * 58, 34 + Math.floor(i / 8) * 42, 5, 'rgba(32,124,131,.16)');
  drawUmbrellaBadge(g, 140, 116, 86, '#1b7078', '#fff8ea', '#f6a04f');
  text(g, 'あまやどり', 296, 102, { size: 142, weight: 800, color: '#124b52' });
  text(g, 'AMAYADORI MART', 305, 202, { size: 34, weight: 700, color: '#2c7d83', spacing: 7 });
  // 24H badge
  rr(g, W - 362, 42, 298, 150, 38); g.fillStyle = '#f1884e'; g.fill();
  g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 4;
  rr(g, W - 350, 54, 274, 126, 28); g.stroke();
  text(g, '24H', W - 213, 114, { size: 108, weight: 800, color: '#fff9ef', align: 'center' });
  text(g, 'OPEN ALL NIGHT', W - 213, 226, { size: 22, weight: 700, color: '#1b7078', align: 'center', spacing: 5 });
});

export const storeSignSide = () => canvasTexture(2048, 256, (g, W, H) => {
  const grd = g.createLinearGradient(0, 0, 0, H);
  grd.addColorStop(0, '#22737b');
  grd.addColorStop(1, '#155860');
  g.fillStyle = grd; g.fillRect(0, 0, W, H);
  g.fillStyle = '#f6a04f'; g.fillRect(0, H - 18, W, 10);
  g.fillStyle = '#fff4dc'; g.fillRect(0, H - 8, W, 8);
  g.strokeStyle = 'rgba(255,244,220,.45)'; g.lineWidth = 4;
  g.strokeRect(14, 14, W - 28, H - 48);
  drawUmbrellaBadge(g, 130, 112, 76, '#f5a052', '#fff8ea', '#1b7078');
  text(g, 'AMAYADORI MART', 270, 104, { size: 106, weight: 800, color: '#fff8ea', spacing: 6 });
  text(g, 'あまやどり  ・  雨の日も、あかりを。', 274, 184, { size: 36, weight: 600, color: '#ffe6bd', spacing: 3 });
  rr(g, W - 330, 62, 250, 112, 28); g.fillStyle = '#fff3df'; g.fill();
  text(g, '24H', W - 205, 120, { size: 82, weight: 800, color: '#1b6a72', align: 'center' });
});

export const categoryTexture = (main, sub, bg = '#fff3dc', fg = '#15525a', accent = '#f08b4b') => canvasTexture(512, 128, (g, W, H) => {
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.fillStyle = accent; g.fillRect(0, 0, 18, H);
  g.fillStyle = 'rgba(255,255,255,.45)'; g.fillRect(18, 0, W, 6);
  g.strokeStyle = 'rgba(20,60,70,.25)'; g.lineWidth = 3; g.strokeRect(1.5, 1.5, W - 3, H - 3);
  const hasSub = !!sub;
  text(g, main, hasSub ? 44 : 56, hasSub ? 52 : 66, { size: hasSub ? 54 : 64, weight: 800, color: fg });
  if (hasSub) text(g, sub, 46, 100, { size: 22, weight: 600, color: fg, spacing: 2 });
  // right dots
  for (let i = 0; i < 3; i++) {
    g.fillStyle = accent;
    g.globalAlpha = 0.9 - i * 0.28;
    g.beginPath(); g.arc(W - 36 - i * 24, H - 26, 8, 0, 7); g.fill();
  }
  g.globalAlpha = 1;
});

export const openSignTexture = () => canvasTexture(512, 256, (g, W, H) => {
  g.fillStyle = '#0d1b2a'; g.fillRect(0, 0, W, H);
  g.strokeStyle = '#58e0e5'; g.lineWidth = 6; g.shadowColor = '#58e0e5'; g.shadowBlur = 16;
  rr(g, 16, 16, W - 32, H - 32, 26); g.stroke();
  g.shadowColor = '#ff6aa8'; g.shadowBlur = 26;
  text(g, 'OPEN', W / 2, 108, { size: 116, weight: 800, color: '#ffd3e5', align: 'center', spacing: 4 });
  g.shadowBlur = 12; g.shadowColor = '#58e0e5';
  text(g, '24 HOURS ・ 年中無休', W / 2, 195, { size: 27, weight: 700, color: '#aef5f5', align: 'center', spacing: 3 });
});

export const headerPromoTexture = () => canvasTexture(1024, 128, (g, W, H) => {
  g.fillStyle = '#f7efdf'; g.fillRect(0, 0, W, H);
  g.fillStyle = '#1c6c74'; g.fillRect(0, 0, W, 10); g.fillRect(0, H - 10, W, 10);
  text(g, 'ATM ・ コピー ・ 宅配便 ・ 公共料金お支払い', W / 2, 54, { size: 42, weight: 700, color: '#1a5b63', align: 'center', spacing: 2 });
  text(g, 'コーヒー、おでん、できたて。  AMAYADORI MART', W / 2, 98, { size: 23, weight: 600, color: '#b86a3d', align: 'center', spacing: 2 });
});

/* ------------------------------------------------------------------ */
/* Posters                                                             */
/* ------------------------------------------------------------------ */
function posterFrame(g, W, H, bg1, bg2) {
  const grd = g.createLinearGradient(0, 0, W, H);
  grd.addColorStop(0, bg1); grd.addColorStop(1, bg2);
  g.fillStyle = grd; g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(255,255,255,.65)'; g.lineWidth = 8; g.strokeRect(10, 10, W - 20, H - 20);
}

function steam(g, x, y, s, color = 'rgba(255,255,255,.75)') {
  g.save(); g.strokeStyle = color; g.lineWidth = 9 * s; g.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    g.beginPath();
    g.moveTo(x + (i - 1) * 46 * s, y);
    g.bezierCurveTo(x + (i - 1) * 46 * s - 26 * s, y - 34 * s, x + (i - 1) * 46 * s + 26 * s, y - 64 * s, x + (i - 1) * 46 * s, y - 100 * s);
    g.stroke();
  }
  g.restore();
}

export function posterTexture(kind) {
  return canvasTexture(512, 720, (g, W, H) => {
    switch (kind) {
      case 'onigiri': {
        posterFrame(g, W, H, '#fff4d9', '#ffe9c1');
        g.fillStyle = '#15555d'; g.fillRect(16, 16, W - 32, 92);
        text(g, 'おにぎり', W / 2, 64, { size: 66, weight: 800, color: '#fff8ea', align: 'center', spacing: 4 });
        // rice triangle
        g.save();
        g.fillStyle = '#fffdf6'; g.strokeStyle = '#cdbb98'; g.lineWidth = 7; g.lineJoin = 'round';
        g.beginPath();
        g.moveTo(256, 165); g.quadraticCurveTo(304, 152, 338, 222);
        g.lineTo(432, 445); g.quadraticCurveTo(446, 492, 398, 496);
        g.lineTo(114, 496); g.quadraticCurveTo(66, 492, 82, 445);
        g.lineTo(176, 222); g.quadraticCurveTo(208, 152, 256, 165);
        g.closePath(); g.fill(); g.stroke();
        g.restore();
        g.fillStyle = '#1c383a';
        rr(g, 198, 340, 116, 158, 10); g.fill();
        g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(212, 352, 14, 130);
        // sesame
        const rnd = mulberry(7);
        for (let i = 0; i < 20; i++) {
          g.fillStyle = 'rgba(90,70,40,.4)';
          const px = 150 + rnd() * 210, py = 260 + rnd() * 80;
          g.beginPath(); g.ellipse(px, py, 3.5, 1.6, rnd() * 3, 0, 7); g.fill();
        }
        // price badge
        g.fillStyle = '#ef7c45'; g.beginPath(); g.arc(400, 592, 78, 0, 7); g.fill();
        g.strokeStyle = '#fff3dc'; g.lineWidth = 6; g.beginPath(); g.arc(400, 592, 66, 0, 7); g.stroke();
        text(g, '100', 400, 580, { size: 58, weight: 800, color: '#fff9ee', align: 'center' });
        text(g, '円', 400, 626, { size: 32, weight: 800, color: '#fff9ee', align: 'center' });
        text(g, 'いつでも、にぎりたて。', W / 2 - 30, 610, { size: 30, weight: 700, color: '#15555d', align: 'center' });
        text(g, 'お米の甘み、海苔の香り。', W / 2 - 30, 654, { size: 22, weight: 600, color: '#5d756f', align: 'center' });
        break;
      }
      case 'coffee': {
        posterFrame(g, W, H, '#5b2d27', '#9b4a32');
        g.fillStyle = 'rgba(255,220,170,.13)';
        for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(90 + i * 72, 90 + (i % 2) * 36, 44, 0, 7); g.fill(); }
        text(g, 'HOT COFFEE', W / 2, 78, { size: 60, weight: 800, color: '#ffe7be', align: 'center', spacing: 4 });
        text(g, '挽きたての香り、ひと休み。', W / 2, 132, { size: 24, weight: 600, color: '#ffd5a6', align: 'center', spacing: 2 });
        steam(g, 256, 300, 1.2, 'rgba(255,236,206,.7)');
        // cup
        g.fillStyle = '#fff7e9';
        g.beginPath(); g.moveTo(150, 330); g.lineTo(362, 330); g.lineTo(332, 540); g.quadraticCurveTo(256, 560, 180, 540); g.closePath(); g.fill();
        g.fillStyle = '#8a4a33'; rr(g, 142, 292, 228, 52, 16); g.fill();
        g.fillStyle = '#6d3828'; rr(g, 164, 412, 184, 92, 8); g.fill();
        drawDrop(g, 256, 460, 20, '#ffe4c0');
        g.strokeStyle = 'rgba(180,130,90,.55)'; g.lineWidth = 6;
        g.beginPath(); g.moveTo(152, 330); g.lineTo(362, 330); g.stroke();
        // price band
        g.fillStyle = '#ffe4b5'; rr(g, 52, 590, 408, 92, 22); g.fill();
        text(g, 'HOT  ¥120', W / 2, 636, { size: 56, weight: 800, color: '#64301f', align: 'center', spacing: 2 });
        break;
      }
      case 'oden': {
        posterFrame(g, W, H, '#f7b855', '#ec8339');
        g.fillStyle = '#5a2e1f'; g.fillRect(16, 16, W - 32, 98);
        text(g, 'おでん', W / 2, 68, { size: 72, weight: 800, color: '#ffeac6', align: 'center', spacing: 10 });
        // bowl
        g.fillStyle = '#fff0d1'; g.beginPath(); g.ellipse(256, 420, 194, 108, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#d98a3c'; g.beginPath(); g.ellipse(256, 416, 164, 82, 0, 0, Math.PI * 2); g.fill();
        // skewer
        g.strokeStyle = '#f4d9a6'; g.lineWidth = 9; g.lineCap = 'round';
        g.beginPath(); g.moveTo(104, 340); g.lineTo(412, 492); g.stroke();
        // daikon
        g.fillStyle = '#fff3c8'; g.beginPath(); g.arc(176, 386, 50, 0, 7); g.fill();
        g.fillStyle = 'rgba(210,160,80,.35)'; g.beginPath(); g.arc(176, 386, 34, 0, 7); g.fill();
        // egg
        g.fillStyle = '#fff9ee'; g.beginPath(); g.ellipse(262, 430, 46, 55, 0.15, 0, 7); g.fill();
        g.fillStyle = '#f4c95e'; g.beginPath(); g.ellipse(262, 430, 23, 30, 0.15, 0, 7); g.fill();
        // konjac
        g.fillStyle = '#6c5d5c'; g.beginPath(); g.moveTo(322, 408); g.lineTo(396, 432); g.lineTo(338, 484); g.closePath(); g.fill();
        g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.moveTo(322, 408); g.lineTo(340, 416); g.lineTo(338, 484); g.closePath(); g.fill();
        steam(g, 256, 300, 0.9, 'rgba(255,250,235,.75)');
        g.fillStyle = '#5a2e1f'; rr(g, 44, 566, 424, 112, 28); g.fill();
        text(g, 'はじめました', W / 2, 606, { size: 48, weight: 800, color: '#ffe8c2', align: 'center', spacing: 3 });
        text(g, '全品 90円〜 ・ あつあつ', W / 2, 650, { size: 28, weight: 700, color: '#ffcf7c', align: 'center', spacing: 2 });
        break;
      }
      case 'sweets': {
        posterFrame(g, W, H, '#ffdbe5', '#c4eeec');
        g.fillStyle = 'rgba(255,255,255,.45)';
        for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(60 + i * 72, 600 - (i % 3) * 44, 30, 0, 7); g.fill(); }
        g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(256, 510, 200, 56, 0, 0, 7); g.fill();
        // pudding
        g.fillStyle = '#f8df8d'; g.beginPath(); g.moveTo(146, 490); g.lineTo(178, 300); g.lineTo(334, 300); g.lineTo(366, 490); g.closePath(); g.fill();
        g.fillStyle = '#b96632'; g.beginPath(); g.ellipse(256, 300, 78, 30, 0, 0, 7); g.fill();
        g.fillStyle = '#7f3d22'; g.beginPath(); g.moveTo(178, 300); g.lineTo(154, 338); g.quadraticCurveTo(196, 370, 230, 336); g.lineTo(256, 320); g.lineTo(288, 350); g.quadraticCurveTo(330, 372, 356, 334); g.lineTo(334, 300); g.closePath(); g.fill();
        g.fillStyle = '#f7e9d2'; g.beginPath(); g.arc(256, 278, 30, 0, 7); g.fill();
        g.fillStyle = '#ef7c5a'; g.beginPath(); g.arc(256, 252, 14, 0, 7); g.fill();
        text(g, 'とろけるプリン', W / 2, 108, { size: 66, weight: 800, color: '#74435f', align: 'center', spacing: 1 });
        g.save(); g.translate(86, 190); g.rotate(-0.18);
        g.fillStyle = '#e64c58'; rr(g, -66, -38, 132, 76, 18); g.fill();
        text(g, '新発売', 0, 0, { size: 36, weight: 800, color: '#fff7ec', align: 'center' }); g.restore();
        g.fillStyle = '#74435f'; rr(g, 106, 606, 300, 70, 28); g.fill();
        text(g, '¥298', W / 2, 642, { size: 48, weight: 800, color: '#fff2dc', align: 'center', spacing: 3 });
        break;
      }
      case 'rainy': {
        posterFrame(g, W, H, '#294f8d', '#4a8bd0');
        const rnd = mulberry(19);
        for (let i = 0; i < 46; i++) {
          const x = rnd() * W, y = rnd() * H;
          g.strokeStyle = 'rgba(190,225,255,.35)'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 14, y + 34); g.stroke();
        }
        // umbrellas
        const um = [[116, 360, 70, '#ffd27c'], [256, 280, 96, '#ff8aab'], [392, 394, 78, '#7fe0c5']];
        for (const [x, y, r, col] of um) {
          g.fillStyle = col; g.beginPath(); g.arc(x, y, r, Math.PI, 0); g.closePath(); g.fill();
          g.fillStyle = 'rgba(255,255,255,.35)';
          g.beginPath(); g.moveTo(x - r * 0.5, y); g.quadraticCurveTo(x - r * 0.25, y - r * 0.72, x, y - r); g.quadraticCurveTo(x - r * 0.05, y - r * 0.55, x - r * 0.2, y); g.closePath(); g.fill();
          g.strokeStyle = '#f8f4ea'; g.lineWidth = 8; g.lineCap = 'round';
          g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + r * 0.9); g.arc(x - r * 0.18, y + r * 0.9, r * 0.18, 0, Math.PI * 0.85); g.stroke();
        }
        text(g, '雨の日', W / 2, 110, { size: 104, weight: 800, color: '#fff8ea', align: 'center', spacing: 4 });
        text(g, 'ポイント2倍', W / 2, 558, { size: 76, weight: 800, color: '#ffe07a', align: 'center', spacing: 1, stroke: '#1b3a68', strokeWidth: 8 });
        text(g, '毎週水曜日 ・ 24時間営業', W / 2, 636, { size: 30, weight: 700, color: '#eaf5ff', align: 'center', spacing: 2 });
        break;
      }
      case 'ice': {
        posterFrame(g, W, H, '#8bd7ee', '#d7f5ff');
        g.fillStyle = 'rgba(255,255,255,.4)';
        for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(30 + i * 62, 58 + (i % 3) * 30, 24, 0, 7); g.fill(); }
        // cone
        g.fillStyle = '#e6ae63'; g.beginPath(); g.moveTo(196, 380); g.lineTo(316, 380); g.lineTo(256, 640); g.closePath(); g.fill();
        g.strokeStyle = 'rgba(140,86,36,.5)'; g.lineWidth = 5;
        g.beginPath(); g.moveTo(212, 408); g.lineTo(296, 470); g.moveTo(235, 468); g.lineTo(286, 520); g.moveTo(300, 404); g.lineTo(226, 462); g.stroke();
        g.fillStyle = '#f6a4bd'; g.beginPath(); g.arc(256, 366, 96, 0, 7); g.fill();
        g.fillStyle = '#fff3d7'; g.beginPath(); g.arc(230, 322, 74, 0, 7); g.fill();
        g.fillStyle = '#79c9a8'; g.beginPath(); g.arc(292, 328, 56, 0, 7); g.fill();
        g.fillStyle = '#f6d167'; g.beginPath(); g.arc(260, 272, 16, 0, 7); g.fill();
        g.fillStyle = '#fff9ea'; g.beginPath(); g.arc(318, 294, 12, 0, 7); g.fill();
        text(g, 'アイス', W / 2, 112, { size: 100, weight: 800, color: '#1d5270', align: 'center', spacing: 8 });
        g.fillStyle = '#1d5270'; rr(g, 48, 600, 416, 84, 26); g.fill();
        text(g, 'ひんやり新作  ¥180', W / 2, 642, { size: 38, weight: 800, color: '#d9f5ff', align: 'center', spacing: 1 });
        break;
      }
      case 'karaage': {
        posterFrame(g, W, H, '#ffd95c', '#f7b43d');
        g.fillStyle = '#c73c34'; g.fillRect(16, 16, W - 32, 100);
        text(g, 'からあげ', W / 2, 68, { size: 74, weight: 800, color: '#fff4d6', align: 'center', spacing: 6 });
        g.fillStyle = '#fff1d0'; g.beginPath(); g.ellipse(256, 480, 200, 128, 0, 0, 7); g.fill();
        g.strokeStyle = '#e5b36d'; g.lineWidth = 10; g.beginPath(); g.ellipse(256, 480, 180, 108, 0, 0, 7); g.stroke();
        const nug = [[182, 430, 62], [270, 410, 70], [334, 466, 56], [232, 496, 58], [298, 512, 50]];
        for (const [x, y, r] of nug) {
          g.fillStyle = '#b9682d'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
          g.fillStyle = '#d88a41'; g.beginPath(); g.arc(x - r * 0.18, y - r * 0.2, r * 0.7, 0, 7); g.fill();
          g.fillStyle = 'rgba(255,220,150,.5)';
          for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(x - r * 0.4 + k * r * 0.2, y - r * 0.35 + (k % 2) * r * 0.25, 4, 0, 7); g.fill(); }
        }
        steam(g, 256, 330, 0.8, 'rgba(255,255,255,.7)');
        text(g, '揚げたて、ジューシー。', W / 2, 188, { size: 36, weight: 700, color: '#7a3a23', align: 'center' });
        g.fillStyle = '#c73c34'; rr(g, 66, 624, 380, 66, 24); g.fill();
        text(g, '5個入  ¥238', W / 2, 658, { size: 44, weight: 800, color: '#fff2d5', align: 'center', spacing: 2 });
        break;
      }
      default: {
        posterFrame(g, W, H, '#fff1dd', '#ffd9c2');
        text(g, 'AMAYADORI', W / 2, H / 2, { size: 64, weight: 800, color: '#1c6068', align: 'center' });
      }
    }
  });
}

/* ------------------------------------------------------------------ */
/* Magazine covers atlas (4 x 3)                                       */
/* ------------------------------------------------------------------ */
export const magazineAtlas = () => canvasTexture(1024, 1020, (g, W, H) => {
  const cols = 4, rows = 3, cw = W / cols, ch = H / rows;
  const titles = ['週刊 雨音', 'まち歩き', 'COMIC 星屑', 'ねこの手帳', 'CAR & DRIVE', 'MUSIC BOX', 'GAME LINE', '暮らしの手帖', 'TRIP NOTE', '甘い時間', 'STYLE', '夜ふかし'];
  const palettes = [
    ['#f16f5e', '#fff0d8', '#203a5f'], ['#e9d8bd', '#2a756e', '#4a3c35'], ['#ffe270', '#e4584f', '#2e355c'],
    ['#ffe6b8', '#7c5b45', '#d7634e'], ['#243c60', '#f4e7ce', '#f2a35a'], ['#6e57a8', '#ffe9a8', '#f47a8e'],
    ['#151e36', '#61e3d1', '#f54f8d'], ['#f4eee1', '#8a5a44', '#6f9d86'], ['#4ea3c6', '#fff4dc', '#fe8d5c'],
    ['#ffd4df', '#9a4c6a', '#ffe793'], ['#e7e2d6', '#262d3d', '#ec6a4d'], ['#2b3554', '#ffd271', '#8ce0d2'],
  ];
  const rnd = mulberry(93);
  for (let i = 0; i < cols * rows; i++) {
    const cx = (i % cols) * cw, cy = Math.floor(i / cols) * ch;
    const [bg, paper, accent] = palettes[i % palettes.length];
    g.save();
    g.beginPath(); g.rect(cx, cy, cw, ch); g.clip();
    g.translate(cx, cy);
    g.fillStyle = bg; g.fillRect(0, 0, cw, ch);
    // subtle pattern
    g.fillStyle = 'rgba(255,255,255,.10)';
    for (let k = 0; k < 3; k++) g.fillRect(0, 70 + k * 88, cw, 2);
    // masthead
    g.fillStyle = paper;
    g.font = `800 ${i === 2 || i === 6 ? 32 : 34}px ${JP_FONT}`;
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(titles[i].slice(0, 8), cw / 2, 40);
    g.fillStyle = accent; g.fillRect(18, 66, cw - 36, 5);
    // illustration
    const ix = cw / 2, iy = 178;
    g.save();
    g.beginPath(); g.rect(18, 86, cw - 36, 170); g.clip();
    if (i % 6 === 0) {
      // city at night
      g.fillStyle = accent; g.beginPath(); g.arc(182, 126, 26, 0, 7); g.fill();
      const hs = [58, 90, 72, 110, 84, 64, 96];
      for (let k = 0; k < hs.length; k++) {
        g.fillStyle = k % 2 ? '#22375a' : '#18304e';
        g.fillRect(22 + k * 31, 250 - hs[k], 26, hs[k]);
        g.fillStyle = 'rgba(255,222,140,.8)';
        for (let wy = 0; wy < 4; wy++) if (rnd() > 0.35) g.fillRect(27 + k * 31 + (wy % 2) * 9, 250 - hs[k] + 10 + wy * 16, 5, 7);
      }
    } else if (i % 6 === 1) {
      // ramen bowl
      g.fillStyle = '#fff4df'; g.beginPath(); g.ellipse(ix, 206, 82, 50, 0, 0, 7); g.fill();
      g.fillStyle = accent; g.beginPath(); g.ellipse(ix, 200, 64, 36, 0, 0, 7); g.fill();
      g.fillStyle = paper; g.beginPath(); g.arc(ix - 24, 198, 16, 0, 7); g.fill();
      g.fillStyle = '#f4c55d'; g.beginPath(); g.arc(ix + 20, 192, 18, 0, 7); g.fill();
      g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 6; g.lineCap = 'round';
      g.beginPath(); g.moveTo(ix - 44, 162); g.quadraticCurveTo(ix - 66, 134, ix - 42, 110);
      g.moveTo(ix, 156); g.quadraticCurveTo(ix - 20, 128, ix + 2, 102);
      g.moveTo(ix + 44, 162); g.quadraticCurveTo(ix + 24, 134, ix + 46, 110); g.stroke();
    } else if (i % 6 === 2) {
      // cat
      g.fillStyle = '#f7e7cf'; g.beginPath(); g.ellipse(ix, 190, 56, 48, 0, 0, 7); g.fill();
      g.beginPath(); g.moveTo(ix - 54, 168); g.lineTo(ix - 46, 112); g.lineTo(ix - 16, 144); g.closePath(); g.fill();
      g.beginPath(); g.moveTo(ix + 54, 168); g.lineTo(ix + 46, 112); g.lineTo(ix + 16, 144); g.closePath(); g.fill();
      g.fillStyle = accent; g.beginPath(); g.ellipse(ix - 22, 184, 7, 11, 0, 0, 7); g.fill();
      g.beginPath(); g.ellipse(ix + 22, 184, 7, 11, 0, 0, 7); g.fill();
      g.fillStyle = '#e98a86'; g.beginPath(); g.moveTo(ix, 200); g.lineTo(ix - 8, 194); g.lineTo(ix + 8, 194); g.closePath(); g.fill();
      g.strokeStyle = paper; g.lineWidth = 3;
      g.beginPath(); g.moveTo(ix - 12, 208); g.quadraticCurveTo(ix - 34, 224, ix - 48, 208); g.moveTo(ix + 12, 208); g.quadraticCurveTo(ix + 34, 224, ix + 48, 208); g.stroke();
    } else if (i % 6 === 3) {
      // mountains and sun
      g.fillStyle = accent; g.beginPath(); g.arc(176, 124, 32, 0, 7); g.fill();
      g.fillStyle = '#254b66'; g.beginPath(); g.moveTo(0, 250); g.lineTo(82, 132); g.lineTo(150, 220); g.lineTo(196, 156); g.lineTo(cw, 250); g.closePath(); g.fill();
      g.fillStyle = '#fff2dc'; g.beginPath(); g.moveTo(82, 132); g.lineTo(108, 172); g.lineTo(94, 162); g.lineTo(78, 182); g.lineTo(62, 160); g.closePath(); g.fill();
    } else if (i % 6 === 4) {
      // car
      g.fillStyle = accent; rr(g, 34, 184, 188, 42, 18); g.fill();
      g.fillStyle = paper; rr(g, 62, 150, 118, 46, 18); g.fill();
      g.fillStyle = bg; g.fillRect(76, 158, 38, 30); g.fillRect(122, 158, 42, 30);
      g.fillStyle = '#1b2335'; g.beginPath(); g.arc(76, 226, 22, 0, 7); g.fill(); g.beginPath(); g.arc(178, 226, 22, 0, 7); g.fill();
      g.fillStyle = '#cfd8e2'; g.beginPath(); g.arc(76, 226, 10, 0, 7); g.fill(); g.beginPath(); g.arc(178, 226, 10, 0, 7); g.fill();
    } else {
      // headphones
      g.strokeStyle = paper; g.lineWidth = 14; g.beginPath(); g.arc(ix, 180, 66, Math.PI, 0); g.stroke();
      g.fillStyle = accent; rr(g, ix - 86, 168, 34, 62, 14); g.fill(); rr(g, ix + 52, 168, 34, 62, 14); g.fill();
      g.fillStyle = paper; g.beginPath(); g.arc(ix, 204, 24, 0, 7); g.fill();
      g.fillStyle = accent; g.beginPath(); g.arc(ix, 204, 10, 0, 7); g.fill();
    }
    g.restore();
    // cover lines
    g.fillStyle = paper;
    const lines = ['雨の日の過ごし方', '新作スイーツ特集', '今月の特集'];
    for (let k = 0; k < 3; k++) {
      g.font = `700 ${k === 0 ? 22 : 18}px ${JP_FONT}`;
      g.textAlign = 'left';
      g.fillStyle = k === 0 ? accent : paper;
      g.fillText(lines[k], 20, 276 + k * 22);
    }
    // barcode
    g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(cw - 64, ch - 34, 48, 22);
    g.fillStyle = '#141a26';
    for (let k = 0; k < 10; k++) g.fillRect(cw - 60 + k * 4.4, ch - 31, 1.5 + (k % 3) * 0.5, 16);
    g.restore();
  }
});

/* ------------------------------------------------------------------ */
/* Vending machine front                                               */
/* ------------------------------------------------------------------ */
export const vendingFrontTexture = () => canvasTexture(512, 1024, (g, W, H) => {
  const bg = g.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#e8fbff'); bg.addColorStop(0.5, '#b8e8fa'); bg.addColorStop(1, '#e7f7ff');
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  // top header
  const hd = g.createLinearGradient(0, 0, W, 0);
  hd.addColorStop(0, '#f26b4f'); hd.addColorStop(1, '#ef9e4e');
  g.fillStyle = hd; g.fillRect(0, 0, W, 142);
  g.fillStyle = '#fff7e6'; g.fillRect(0, 136, W, 8);
  text(g, 'DRINK', 38, 70, { size: 86, weight: 800, color: '#fff9ee', spacing: 2 });
  text(g, 'つめた〜い', 392, 56, { size: 30, weight: 800, color: '#fff2d8', align: 'center' });
  text(g, 'あったか〜い', 392, 96, { size: 26, weight: 700, color: '#ffe2c2', align: 'center' });
  // snow dots
  g.fillStyle = 'rgba(255,255,255,.75)';
  for (let i = 0; i < 16; i++) { g.beginPath(); g.arc(310 + (i * 53) % 160, 22 + (i * 37) % 100, 3 + (i % 3), 0, 7); g.fill(); }
  // product window
  g.fillStyle = 'rgba(255,255,255,.75)'; rr(g, 22, 160, W - 44, 500, 18); g.fill();
  g.strokeStyle = '#6aa8c0'; g.lineWidth = 5; rr(g, 22, 160, W - 44, 500, 18); g.stroke();
  const palettes = [
    ['#ef5a4e', '#fff4e0', '#f8c84c'], ['#3aa2dd', '#e8f7ff', '#ffe279'], ['#3eae7b', '#e9fcef', '#ffd36b'],
    ['#f29a45', '#fff0d7', '#ffffff'], ['#9b6bd8', '#f1e7ff', '#ffd46a'], ['#e56585', '#ffeef2', '#ffe07c'], ['#3f75c7', '#e5efff', '#ffdd7c'],
  ];
  const labels = ['COLA', 'SODA', 'TEA', 'ORANGE', 'GRAPE', 'PEACH', 'MILK TEA'];
  let canIndex = 0;
  for (let row = 0; row < 4; row++) {
    const y = 190 + row * 117;
    for (let col = 0; col < 5; col++) {
      const x = 46 + col * 88;
      const [c1, c2, c3] = palettes[canIndex % palettes.length];
      // can body
      rr(g, x, y + 12, 64, 86, 12); g.fillStyle = c1; g.fill();
      // label band
      g.save(); rr(g, x, y + 12, 64, 86, 12); g.clip();
      g.fillStyle = c2; g.fillRect(x, y + 38, 64, 34);
      g.fillStyle = c3; g.fillRect(x, y + 72, 64, 7);
      g.fillStyle = 'rgba(255,255,255,.28)'; g.fillRect(x + 8, y + 12, 9, 86);
      const lbl = labels[canIndex % labels.length];
      g.fillStyle = c1; g.font = `800 15px ${JP_FONT}`; g.textAlign = 'center'; g.fillText(lbl, x + 34, y + 60);
      g.restore();
      // top
      g.fillStyle = '#e5edf3'; g.beginPath(); g.ellipse(x + 32, y + 14, 30, 8, 0, 0, 7); g.fill();
      g.fillStyle = '#8fa6b8'; g.beginPath(); g.ellipse(x + 32, y + 14, 20, 4, 0, 0, 7); g.fill();
      // price tag
      g.fillStyle = 'rgba(255,255,255,.95)'; rr(g, x + 6, y + 102, 52, 16, 6); g.fill();
      g.fillStyle = '#e86c46'; g.font = `800 13px ${JP_FONT}`; g.textAlign = 'center'; g.fillText(['¥130', '¥140', '¥120', '¥160'][row], x + 32, y + 107);
      canIndex++;
    }
  }
  // bottom panel
  g.fillStyle = '#d7eef7'; g.fillRect(22, 676, W - 44, 330);
  g.strokeStyle = 'rgba(60,120,150,.35)'; g.lineWidth = 3; rr(g, 22, 676, W - 44, 330, 18); g.stroke();
  // left info panel
  rr(g, 46, 700, 254, 130, 14); g.fillStyle = '#317c95'; g.fill();
  text(g, 'AMAYADORI', 173, 736, { size: 28, weight: 800, color: '#eafcff', align: 'center', spacing: 2 });
  text(g, 'DRINK STATION', 173, 774, { size: 22, weight: 700, color: '#b6e9f7', align: 'center', spacing: 2 });
  text(g, '100円 / 130円', 173, 808, { size: 22, weight: 600, color: '#ffffff', align: 'center' });
  // coin unit
  rr(g, 330, 690, 136, 150, 12); g.fillStyle = '#2a4056'; g.fill();
  rr(g, 346, 704, 104, 34, 6); g.fillStyle = '#7fe7f2'; g.fill();
  text(g, '¥ 0', 398, 722, { size: 22, weight: 800, color: '#124357', align: 'center' });
  g.fillStyle = '#101b28'; rr(g, 352, 752, 16, 34, 4); g.fill();
  g.fillStyle = '#e8b54e'; rr(g, 388, 758, 52, 20, 5); g.fill();
  g.fillStyle = '#bacbd7'; rr(g, 386, 794, 56, 26, 6); g.fill();
  // bottle return / coin return
  for (let i = 0; i < 2; i++) {
    g.fillStyle = '#1a2a3a'; rr(g, 60 + i * 118, 862, 82, 56, 12); g.fill();
    g.fillStyle = 'rgba(150,210,240,.25)'; g.beginPath(); g.arc(101 + i * 118, 890, 18, 0, 7); g.fill();
  }
  // main dispenser
  g.fillStyle = '#162435'; rr(g, 270, 852, 196, 92, 14); g.fill();
  const dg = g.createLinearGradient(0, 852, 0, 944);
  dg.addColorStop(0, 'rgba(80,130,170,.55)'); dg.addColorStop(1, 'rgba(20,35,55,.2)');
  g.fillStyle = dg; rr(g, 280, 862, 176, 72, 10); g.fill();
  g.strokeStyle = 'rgba(170,220,255,.4)'; g.lineWidth = 3;
  for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(292, 876 + i * 14); g.lineTo(444, 876 + i * 14); g.stroke(); }
  g.fillStyle = '#f9f5e8'; rr(g, 270, 954, 196, 24, 8); g.fill();
  text(g, 'PUSH', 368, 966, { size: 18, weight: 800, color: '#38566a', align: 'center', spacing: 4 });
  // bottom stripe
  g.fillStyle = '#ef7a53'; g.fillRect(22, 1002, W - 44, 8);
});

/* ------------------------------------------------------------------ */
/* Road paint / decals                                                 */
/* ------------------------------------------------------------------ */
export const roadTextTexture = (str = '止まれ') => canvasTexture(768, 256, (g, W, H) => {
  g.clearRect(0, 0, W, H);
  g.save();
  g.font = `800 180px ${JP_FONT}`;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = 'rgba(236,243,250,.92)';
  g.fillText(str, W / 2, H / 2 + 6);
  // paint wear
  g.globalCompositeOperation = 'destination-out';
  const rnd = mulberry(123);
  for (let i = 0; i < 170; i++) {
    g.fillStyle = `rgba(0,0,0,${0.25 + rnd() * 0.4})`;
    g.fillRect(rnd() * W, rnd() * H, 3 + rnd() * 17, 1 + rnd() * 4);
  }
  g.restore();
});

export const parkingPTexture = () => canvasTexture(256, 256, (g, W, H) => {
  g.clearRect(0, 0, W, H);
  text(g, 'P', W / 2, H / 2 + 8, { size: 190, weight: 800, color: 'rgba(226,238,250,.84)', align: 'center' });
});

export const parkingNumTexture = (n) => canvasTexture(128, 128, (g, W, H) => {
  g.clearRect(0, 0, W, H);
  text(g, String(n), W / 2, H / 2 + 4, { size: 90, weight: 800, color: 'rgba(226,238,250,.8)', align: 'center' });
});

export const arrowTexture = () => canvasTexture(128, 256, (g, W, H) => {
  g.clearRect(0, 0, W, H);
  g.fillStyle = 'rgba(226,238,250,.82)';
  g.beginPath();
  g.moveTo(64, 14); g.lineTo(112, 94); g.lineTo(80, 94); g.lineTo(80, 240); g.lineTo(48, 240); g.lineTo(48, 94); g.lineTo(16, 94); g.closePath(); g.fill();
});

/* ------------------------------------------------------------------ */
/* Door mat / bulletins / plates / neighbour signage                    */
/* ------------------------------------------------------------------ */
export const doorMatTexture = () => canvasTexture(512, 320, (g, W, H) => {
  g.fillStyle = '#1e4a53'; g.fillRect(0, 0, W, H);
  g.strokeStyle = '#d9c79d'; g.lineWidth = 8; g.strokeRect(16, 16, W - 32, H - 32);
  g.strokeStyle = 'rgba(217,199,157,.5)'; g.lineWidth = 3; g.strokeRect(28, 28, W - 56, H - 56);
  drawUmbrellaBadge(g, 74, 86, 38, '#e6a057', '#1e4a53', '#fff4dd');
  text(g, 'WELCOME', W / 2 + 18, 86, { size: 58, weight: 800, color: '#f4ead0', align: 'center', spacing: 5 });
  text(g, 'あまやどりマート', W / 2, 188, { size: 44, weight: 700, color: '#e7d6ae', align: 'center', spacing: 4 });
  text(g, '雨の日も、あかりを。', W / 2, 250, { size: 26, weight: 600, color: '#9cc6c4', align: 'center', spacing: 3 });
});

export const bulletinTexture = () => canvasTexture(512, 400, (g, W, H) => {
  g.fillStyle = '#a27e58'; g.fillRect(0, 0, W, H);
  const rnd = mulberry(55);
  for (let i = 0; i < 50; i++) {
    g.fillStyle = `rgba(${rnd() > 0.5 ? '255,230,190' : '60,35,20'},${0.03 + rnd() * 0.05})`;
    g.fillRect(rnd() * W, rnd() * H, 30 + rnd() * 90, 2 + rnd() * 5);
  }
  // title strip
  g.fillStyle = '#243c3e'; rr(g, 142, 8, 228, 38, 8); g.fill();
  text(g, '町内掲示板', W / 2, 28, { size: 27, weight: 800, color: '#f2e4c4', align: 'center', spacing: 4 });

  // A : disaster drill
  g.save(); g.translate(104, 196); g.rotate(-0.035);
  g.fillStyle = '#fff7e8'; g.fillRect(-76, -114, 152, 230);
  g.fillStyle = '#1f6f78'; g.fillRect(-76, -114, 152, 44);
  text(g, '防災訓練', 0, -91, { size: 30, weight: 800, color: '#ffffff', align: 'center' });
  text(g, '11月19日(日)', 0, -48, { size: 19, weight: 700, color: '#2c4c54', align: 'center' });
  text(g, '午前9時から', 0, -22, { size: 18, weight: 600, color: '#40555a', align: 'center' });
  g.fillStyle = '#efd28a'; g.beginPath(); g.arc(0, 38, 38, 0, 7); g.fill();
  g.fillStyle = '#e8814a'; g.beginPath(); g.moveTo(0, 8); g.lineTo(22, 46); g.lineTo(-22, 46); g.closePath(); g.fill();
  g.fillStyle = '#9a5d3f'; g.fillRect(-5, 42, 10, 22);
  text(g, '集合：雨夜公園', 0, 102, { size: 15, weight: 600, color: '#40555a', align: 'center' });
  g.restore();

  // B : lost cat
  g.save(); g.translate(294, 158); g.rotate(0.045);
  g.fillStyle = '#ffe9df'; g.fillRect(-66, -84, 132, 168);
  g.fillStyle = '#d65f57'; g.fillRect(-66, -84, 132, 34);
  text(g, '迷い猫', 0, -67, { size: 24, weight: 800, color: '#fff6e9', align: 'center' });
  g.fillStyle = '#8c6544';
  g.beginPath(); g.ellipse(0, -8, 34, 29, 0, 0, 7); g.fill();
  g.beginPath(); g.moveTo(-32, -20); g.lineTo(-26, -50); g.lineTo(-8, -32); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(32, -20); g.lineTo(26, -50); g.lineTo(8, -32); g.closePath(); g.fill();
  g.fillStyle = '#fff2d8'; g.beginPath(); g.arc(-12, -10, 4, 0, 7); g.fill(); g.beginPath(); g.arc(12, -10, 4, 0, 7); g.fill();
  text(g, '茶トラ・オス', 0, 40, { size: 15, weight: 700, color: '#7a493d', align: 'center' });
  text(g, 'みかん 3才', 0, 61, { size: 16, weight: 700, color: '#7a493d', align: 'center' });
  g.restore();

  // C : recycling calendar
  g.save(); g.translate(430, 196); g.rotate(-0.02);
  g.fillStyle = '#e7f5da'; g.fillRect(-50, -108, 100, 216);
  g.fillStyle = '#4c8b5d'; g.fillRect(-50, -108, 100, 36);
  text(g, '資源ごみ', 0, -90, { size: 21, weight: 800, color: '#f4ffe9', align: 'center' });
  const rows = [['月', '燃える'], ['水', 'プラ'], ['金', '缶・瓶']];
  rows.forEach((r, i) => {
    text(g, r[0], -32, -44 + i * 42, { size: 17, weight: 800, color: '#3d7050', align: 'center' });
    text(g, r[1], 12, -44 + i * 42, { size: 17, weight: 700, color: '#37523d', align: 'center' });
    g.fillStyle = 'rgba(60,100,70,.2)'; g.fillRect(-42, -22 + i * 42, 84, 2);
  });
  text(g, '朝8時まで', 0, 92, { size: 14, weight: 600, color: '#37523d', align: 'center' });
  g.restore();

  // D : autumn festival
  g.save(); g.translate(296, 320); g.rotate(-0.03);
  g.fillStyle = '#fff0c7'; g.fillRect(-70, -48, 140, 96);
  g.fillStyle = '#e27a45'; g.fillRect(-70, -48, 140, 28);
  text(g, '秋まつり', -22, -34, { size: 20, weight: 800, color: '#fff6e6', align: 'center' });
  g.fillStyle = '#f1b43f'; g.beginPath(); g.ellipse(48, -32, 10, 14, 0, 0, 7); g.fill();
  text(g, '雨夜神社 11/3', 0, 4, { size: 17, weight: 700, color: '#84472a', align: 'center' });
  text(g, 'やきそば・金魚すくい', 0, 30, { size: 13, weight: 600, color: '#84472a', align: 'center' });
  g.restore();

  // pins
  for (const [x, y] of [[30, 95], [30, 292], [224, 82], [358, 82], [378, 292], [222, 278], [294, 330]]) {
    g.fillStyle = 'rgba(30,20,15,.28)'; g.beginPath(); g.arc(x + 2, y + 4, 7, 0, 7); g.fill();
    g.fillStyle = ['#e85c45', '#f0bf4c', '#5b9f92'][x % 3]; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc(x - 2, y - 2, 2, 0, 7); g.fill();
  }
});

export const addressPlateTexture = () => canvasTexture(640, 256, (g, W, H) => {
  g.fillStyle = '#1d4a80'; g.fillRect(0, 0, W, H);
  g.strokeStyle = '#e9f1f8'; g.lineWidth = 8; g.strokeRect(10, 10, W - 20, H - 20);
  text(g, '雨夜町内会', 34, 48, { size: 28, weight: 700, color: '#cfe3f6', spacing: 4 });
  text(g, '雨夜町 二丁目', W / 2, 122, { size: 86, weight: 800, color: '#ffffff', align: 'center', spacing: 4 });
  text(g, 'AMAYADORI-CHO 2-CHOME', W / 2, 204, { size: 30, weight: 600, color: '#cfe3f6', align: 'center', spacing: 4 });
});

export const neighborSignTexture = () => canvasTexture(720, 240, (g, W, H) => {
  g.fillStyle = '#3c2a25'; g.fillRect(0, 0, W, H);
  g.fillStyle = '#f1e2c6'; g.fillRect(16, 16, W - 32, H - 32);
  g.strokeStyle = '#5a3c2d'; g.lineWidth = 7; g.strokeRect(34, 34, W - 68, H - 68);
  text(g, '田口商店', W / 2, 106, { size: 104, weight: 800, color: '#4b2e21', align: 'center', spacing: 12 });
  text(g, '酒 ・ たばこ ・ 日用品', W / 2, 186, { size: 30, weight: 700, color: '#80563c', align: 'center', spacing: 5 });
});

export const verticalTobaccoTexture = () => canvasTexture(160, 640, (g, W, H) => {
  g.fillStyle = '#1e3d3a'; g.fillRect(0, 0, W, H);
  g.strokeStyle = '#e9d391'; g.lineWidth = 8; g.strokeRect(10, 10, W - 20, H - 20);
  const chars = ['た', 'ば', 'こ'];
  chars.forEach((c, i) => text(g, c, W / 2, 118 + i * 170, { size: 108, weight: 800, color: '#f5e3b3', align: 'center' }));
  g.fillStyle = '#d95745'; g.beginPath(); g.arc(W / 2, 568, 36, 0, 7); g.fill();
  text(g, '酒', W / 2, 570, { size: 42, weight: 800, color: '#fff3da', align: 'center' });
});

export const pedestalPlaqueTexture = () => canvasTexture(1024, 160, (g, W, H) => {
  const grd = g.createLinearGradient(0, 0, 0, H);
  grd.addColorStop(0, '#2a3954'); grd.addColorStop(0.5, '#1b2940'); grd.addColorStop(1, '#141f32');
  g.fillStyle = grd; g.fillRect(0, 0, W, H);
  g.strokeStyle = '#c7a566'; g.lineWidth = 5; g.strokeRect(12, 12, W - 24, H - 24);
  g.strokeStyle = 'rgba(199,165,102,.45)'; g.lineWidth = 2; g.strokeRect(22, 22, W - 44, H - 44);
  text(g, '雨夜のコンビニ', 48, 82, { size: 54, weight: 800, color: '#e6c584', spacing: 5 });
  text(g, 'AMAYADORI MART  ·  CORNER DIORAMA', W / 2 + 30, 66, { size: 28, weight: 700, color: '#e7d9b8', align: 'center', spacing: 3 });
  text(g, 'scale 1:64  —  a quiet, rainy night', W / 2 + 30, 112, { size: 23, weight: 500, color: '#a9bcd6', align: 'center', spacing: 2 });
  // small raindrop icons
  drawDrop(g, W - 78, 82, 15, '#e6c584');
  drawDrop(g, 24 + 40, 24, 11, '#e6c584');
});

/* ------------------------------------------------------------------ */
/* Small sign textures                                                 */
/* ------------------------------------------------------------------ */
export const staffOnlyTexture = () => canvasTexture(256, 96, (g, W, H) => {
  g.fillStyle = '#253b47'; rr(g, 4, 4, W - 8, H - 8, 10); g.fill();
  text(g, 'STAFF ONLY', W / 2, 40, { size: 28, weight: 800, color: '#f4ead2', align: 'center', spacing: 2 });
  text(g, '関係者以外立入禁止', W / 2, 70, { size: 17, weight: 600, color: '#c5d6da', align: 'center' });
});

export const autoDoorSticker = () => canvasTexture(360, 96, (g, W, H) => {
  g.clearRect(0, 0, W, H);
  rr(g, 4, 4, W - 8, H - 8, 18); g.fillStyle = 'rgba(255,247,229,.94)'; g.fill();
  g.strokeStyle = '#1e6b73'; g.lineWidth = 5; rr(g, 4, 4, W - 8, H - 8, 18); g.stroke();
  text(g, '自動ドア', W / 2, 36, { size: 28, weight: 800, color: '#1e5e67', align: 'center', spacing: 3 });
  text(g, 'AUTOMATIC DOOR', W / 2, 68, { size: 16, weight: 700, color: '#3c7f86', align: 'center', spacing: 1 });
});

export const clockTexture = () => canvasTexture(256, 256, (g, W, H) => {
  g.fillStyle = '#1a4f5a'; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill();
  g.fillStyle = '#fff6e4'; g.beginPath(); g.arc(128, 128, 104, 0, 7); g.fill();
  g.strokeStyle = '#375664'; g.lineWidth = 5;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const r1 = i % 3 === 0 ? 82 : 90, r2 = 98;
    g.beginPath(); g.moveTo(128 + Math.cos(a) * r1, 128 + Math.sin(a) * r1);
    g.lineTo(128 + Math.cos(a) * r2, 128 + Math.sin(a) * r2); g.stroke();
  }
  // 22:40-ish night time
  g.lineCap = 'round'; g.strokeStyle = '#1f3a48'; g.lineWidth = 9;
  g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.cos(-Math.PI * 0.62) * 50, 128 + Math.sin(-Math.PI * 0.62) * 50); g.stroke();
  g.lineWidth = 6;
  g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.cos(Math.PI * 0.05) * 76, 128 + Math.sin(Math.PI * 0.05) * 76); g.stroke();
  g.fillStyle = '#e67a52'; g.beginPath(); g.arc(128, 128, 9, 0, 7); g.fill();
});

export const floorGuideTexture = () => canvasTexture(512, 256, (g, W, H) => {
  g.clearRect(0, 0, W, H);
  // arrows + footprints, friendly green and yellow
  g.fillStyle = 'rgba(57,139,132,.82)';
  for (let i = 0; i < 3; i++) {
    const x = 74 + i * 120;
    g.beginPath(); g.moveTo(x, 30); g.lineTo(x + 44, 94); g.lineTo(x + 16, 94); g.lineTo(x + 16, 180); g.lineTo(x - 16, 180); g.lineTo(x - 16, 94); g.lineTo(x - 44, 94); g.closePath(); g.fill();
  }
  g.fillStyle = 'rgba(224,170,66,.88)';
  rr(g, 310, 190, 152, 40, 20); g.fill();
  text(g, 'レジはこちら', 386, 211, { size: 24, weight: 800, color: '#fff8e8', align: 'center' });
});

export const basketLabelTexture = () => canvasTexture(200, 120, (g, W, H) => {
  g.fillStyle = '#f7f0dd'; g.fillRect(0, 0, W, H);
  g.fillStyle = '#2a7c83'; g.fillRect(0, 0, W, 30);
  text(g, 'お弁当', W / 2, 68, { size: 42, weight: 800, color: '#2a5a5e', align: 'center' });
});

export const bentoStripTexture = () => canvasTexture(1024, 128, (g, W, H) => {
  const grd = g.createLinearGradient(0, 0, 0, H);
  grd.addColorStop(0, '#fff3d2'); grd.addColorStop(1, '#ffd692');
  g.fillStyle = grd; g.fillRect(0, 0, W, H);
  g.fillStyle = '#ef8c4a'; g.fillRect(0, 0, W, 10); g.fillRect(0, H - 10, W, 10);
  text(g, 'おにぎり ・ お弁当 ・ サンドイッチ', W / 2, 50, { size: 44, weight: 800, color: '#7b4b28', align: 'center', spacing: 3 });
  text(g, 'できたてを、あまやどりで。', W / 2, 95, { size: 24, weight: 600, color: '#a36e43', align: 'center', spacing: 2 });
});

export const coolerHeaderTexture = () => canvasTexture(1024, 128, (g, W, H) => {
  const grd = g.createLinearGradient(0, 0, W, 0);
  grd.addColorStop(0, '#1d6e82'); grd.addColorStop(1, '#2c9bb0');
  g.fillStyle = grd; g.fillRect(0, 0, W, H);
  g.fillStyle = 'rgba(255,255,255,.16)'; g.fillRect(0, 0, W, 8);
  text(g, 'DRINK', 56, 62, { size: 64, weight: 800, color: '#ffffff', spacing: 4 });
  text(g, 'つめた〜いお飲み物', 360, 64, { size: 38, weight: 700, color: '#d5f7fb', spacing: 2 });
  drawDrop(g, 952, 62, 24, '#ffe095');
});
