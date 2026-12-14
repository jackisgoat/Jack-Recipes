// ─────────────────────────────────────────────
// Jack's Recipe Collection – script.js
// ─────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {

  // ── Polyfill: roundRect ──
  if (!CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
      if (typeof r === 'number') r = [r, r, r, r];
      if (!Array.isArray(r)) r = [r, r, r, r];
      const [tl, tr, br, bl] = r;
      this.moveTo(x + tl, y);
      this.lineTo(x + w - tr, y);
      this.quadraticCurveTo(x + w, y, x + w, y + tr);
      this.lineTo(x + w, y + h - br);
      this.quadraticCurveTo(x + w, y + h, x + w - br, y + h);
      this.lineTo(x + bl, y + h);
      this.quadraticCurveTo(x, y + h, x, y + h - bl);
      this.lineTo(x, y + tl);
      this.quadraticCurveTo(x, y, x + tl, y);
      this.closePath();
      return this;
    };
  }

  // ── Canvas Food Art ──
  const T = {
    pasta: { bg: ['#fefae0', '#faedcd'], plate: '#fff', title: 'Lemon Ricotta Pasta with Zucchini & Basil', draw(x) {
      for (let i = 0; i < 45; i++) {
        x.strokeStyle = i % 2 ? '#ee964b' : '#f4d35e'; x.lineWidth = 10;
        x.beginPath(); x.arc(480 + Math.cos(i * .7) * (30 + i * 2.2), 225 + Math.sin(i * .7) * (20 + i * 1.4), 24, 0, Math.PI * 1.4); x.stroke();
      }
      [[530,190],[650,210],[590,265],[680,250],[510,245]].forEach(p => {
        x.fillStyle = '#386641'; x.beginPath(); x.arc(p[0], p[1], 22, 0, 7); x.fill();
        x.fillStyle = '#a7c957'; x.beginPath(); x.arc(p[0], p[1], 17, 0, 7); x.fill();
      });
      x.fillStyle = '#ffd166'; x.beginPath(); x.arc(710, 185, 36, .2, Math.PI + .2); x.fill();
      x.fillStyle = '#2b9348'; x.beginPath(); x.ellipse(600, 220, 24, 12, -.4, 0, 7); x.fill();
    }},
    chicken: { bg: ['#3d1c10', '#7f2918'], plate: '#f8f9fa', title: 'Crispy Oven-Baked BBQ Chicken', draw(x) {
      [{x:540,y:205,rx:68,ry:42,r:-.25},{x:655,y:235,rx:72,ry:44,r:.2},{x:565,y:265,rx:65,ry:38,r:.1}].forEach(p => {
        x.save(); x.translate(p.x, p.y); x.rotate(p.r);
        x.fillStyle = '#f1faee'; x.fillRect(45, -8, 45, 16);
        x.beginPath(); x.arc(90, -6, 10, 0, 7); x.arc(90, 6, 10, 0, 7); x.fill();
        const g = x.createRadialGradient(-10, -10, 10, 0, 0, 75);
        g.addColorStop(0, '#d9534f'); g.addColorStop(.6, '#9e2a2b'); g.addColorStop(1, '#540b0e');
        x.fillStyle = g; x.beginPath(); x.ellipse(0, 0, p.rx, p.ry, 0, 0, 7); x.fill();
        x.fillStyle = 'rgba(255,255,255,.28)'; x.beginPath(); x.ellipse(-18, -14, 28, 8, -.2, 0, 7); x.fill();
        x.restore();
      });
    }},
    salmon: { bg: ['#1d3557', '#457b9d'], plate: '#fff', title: 'Panko Crusted Salmon with Garlic & Herbs', draw(x) {
      [[495,175,-.08],[525,240,.06]].forEach(p => {
        x.save(); x.translate(p[0], p[1]); x.rotate(p[2]);
        x.fillStyle = '#f28482'; x.beginPath(); x.roundRect(0, 0, 210, 56, 14); x.fill();
        x.fillStyle = '#e09f3e'; x.beginPath(); x.roundRect(6, 4, 198, 42, 10); x.fill();
        x.fillStyle = '#386641';
        for (let k = 0; k < 28; k++) x.fillRect(16 + (k * 19) % 175, 10 + (k * 13) % 28, 5, 5);
        x.restore();
      });
      x.fillStyle = '#ffd166'; x.beginPath(); x.arc(465, 245, 28, 0, 7); x.fill();
    }},
    salad: { bg: ['#d8f3dc', '#95d5b2'], plate: '#fff', title: 'Fresh Watermelon, Feta & Mint Salad', draw(x) {
      [[510,195],[585,180],[655,200],[535,255],[615,250],[675,245],[575,218]].forEach(p => {
        x.fillStyle = '#e63946'; x.beginPath(); x.roundRect(p[0]-22, p[1]-22, 44, 44, 8); x.fill();
        x.fillStyle = 'rgba(255,255,255,.22)'; x.fillRect(p[0]-16, p[1]-16, 14, 14);
      });
      [[545,210],[625,195],[590,255],[655,225],[520,235]].forEach(p => {
        x.fillStyle = '#f8f9fa'; x.beginPath(); x.roundRect(p[0]-12, p[1]-12, 24, 24, 4); x.fill();
      });
      [[565,190],[640,255],[550,265]].forEach(p => {
        x.fillStyle = '#2d6a4f'; x.beginPath(); x.ellipse(p[0], p[1], 18, 9, .5, 0, 7); x.fill();
      });
    }},
    sandwich: { bg: ['#faedcd', '#e9edc9'], plate: '#fff', title: 'Toasted Greek Feta & Tomato Sandwich', draw(x) {
      x.fillStyle = '#bc6c25'; x.beginPath(); x.roundRect(475, 265, 250, 26, 10); x.fill();
      x.fillStyle = '#52b788'; x.beginPath(); x.roundRect(485, 250, 230, 15, 6); x.fill();
      x.fillStyle = '#d62828'; x.beginPath(); x.roundRect(480, 232, 240, 18, 8); x.fill();
      x.fillStyle = '#f8f9fa'; x.beginPath(); x.roundRect(488, 214, 224, 18, 6); x.fill();
      x.fillStyle = '#dda15e'; x.strokeStyle = '#9c6644'; x.lineWidth = 5;
      x.beginPath(); x.roundRect(475, 184, 250, 30, 12); x.fill(); x.stroke();
    }},
    pancakes: { bg: ['#fff8e7', '#ffe8c2'], plate: '#fff', title: 'Fluffy Pancakes with Berry Compote', draw(x) {
      [[540,220],[570,200],[600,215],[630,205],[560,240],[610,240]].forEach((p, i) => {
        x.fillStyle = i % 2 ? '#e8a838' : '#d4922a'; x.beginPath(); x.ellipse(p[0], p[1], 45, 28, 0, 0, 7); x.fill();
        x.fillStyle = 'rgba(255,255,255,.15)'; x.beginPath(); x.ellipse(p[0]-5, p[1]-5, 30, 18, 0, 0, 7); x.fill();
      });
      [[520,190],[560,180],[600,185],[640,190]].forEach(p => {
        x.fillStyle = '#c0392b'; x.beginPath(); x.arc(p[0], p[1], 10, 0, 7); x.fill();
      });
      x.fillStyle = '#8e44ad'; x.beginPath(); x.arc(580, 175, 9, 0, 7); x.fill();
    }},
    avocado: { bg: ['#e8f5e9', '#c8e6c9'], plate: '#fff', title: 'Avocado Toast with Poached Egg', draw(x) {
      x.fillStyle = '#d4a76a'; x.beginPath(); x.roundRect(480, 220, 240, 35, 8); x.fill();
      x.fillStyle = '#7cb342'; x.beginPath(); x.roundRect(490, 205, 220, 20, 6); x.fill();
      x.fillStyle = '#fff9c4'; x.beginPath(); x.ellipse(600, 195, 35, 25, 0, 0, 7); x.fill();
      x.fillStyle = '#ff8f00'; x.beginPath(); x.arc(600, 195, 12, 0, 7); x.fill();
      x.fillStyle = '#c62828';
      for (let i = 0; i < 6; i++) x.fillRect(540 + i * 20, 180, 4, 4);
    }},
    parfait: { bg: ['#fce4ec', '#f8bbd0'], plate: '#fff', title: 'Greek Yogurt Parfait with Granola & Honey', draw(x) {
      x.fillStyle = '#fff'; x.beginPath(); x.roundRect(530, 160, 140, 120, 12); x.fill();
      x.fillStyle = '#f5f5f5'; x.fillRect(535, 250, 130, 25);
      x.fillStyle = '#d4a76a'; x.fillRect(535, 225, 130, 25);
      x.fillStyle = '#fff'; x.fillRect(535, 200, 130, 25);
      x.fillStyle = '#c0392b'; x.fillRect(535, 175, 130, 25);
      [[560,170],[590,168],[620,172]].forEach(p => {
        x.fillStyle = '#6d4c41'; x.fillRect(p[0], p[1], 6, 6);
      });
    }},
    shakshuka: { bg: ['#fff3e0', '#ffe0b2'], plate: '#fff', title: 'Shakshuka – Eggs in Spicy Tomato Sauce', draw(x) {
      x.fillStyle = '#c0392b'; x.beginPath(); x.ellipse(600, 220, 100, 65, 0, 0, 7); x.fill();
      x.fillStyle = '#e74c3c'; x.beginPath(); x.ellipse(600, 220, 85, 52, 0, 0, 7); x.fill();
      [[570,210],[630,215],[600,235]].forEach(p => {
        x.fillStyle = '#fff9c4'; x.beginPath(); x.ellipse(p[0], p[1], 18, 14, 0, 0, 7); x.fill();
        x.fillStyle = '#ff8f00'; x.beginPath(); x.arc(p[0], p[1], 6, 0, 7); x.fill();
      });
      x.fillStyle = '#2e7d32';
      for (let i = 0; i < 8; i++) x.fillRect(550 + i * 14, 195, 5, 5);
    }},
    oatpancakes: { bg: ['#fff8e1', '#ffecb3'], plate: '#fff', title: '2-Ingredient Banana Oat Pancakes', draw(x) {
      [[550,220],[580,200],[610,215],[570,240],[620,235]].forEach((p, i) => {
        x.fillStyle = i % 2 ? '#c8a45c' : '#b8944c'; x.beginPath(); x.ellipse(p[0], p[1], 40, 24, 0, 0, 7); x.fill();
        x.fillStyle = 'rgba(255,255,255,.12)'; x.beginPath(); x.ellipse(p[0]-3, p[1]-3, 28, 16, 0, 0, 7); x.fill();
      });
      x.fillStyle = '#8d6e63'; x.beginPath(); x.ellipse(600, 185, 30, 12, 0, 0, 7); x.fill();
    }},
    panini: { bg: ['#fff8e1', '#ffe0b2'], plate: '#fff', title: 'Grilled Caprese Panini', draw(x) {
      x.fillStyle = '#d4a76a'; x.beginPath(); x.roundRect(480, 180, 240, 30, 10); x.fill();
      x.fillStyle = '#e74c3c'; x.beginPath(); x.roundRect(490, 210, 220, 15, 5); x.fill();
      x.fillStyle = '#fff'; x.beginPath(); x.roundRect(495, 225, 210, 15, 5); x.fill();
      x.fillStyle = '#2e7d32'; x.beginPath(); x.ellipse(560, 222, 15, 8, .3, 0, 7); x.fill();
      x.beginPath(); x.ellipse(640, 222, 15, 8, -.3, 0, 7); x.fill();
      x.fillStyle = '#d4a76a'; x.beginPath(); x.roundRect(480, 240, 240, 30, 10); x.fill();
    }},
    wrap: { bg: ['#fff8e1', '#ffecb3'], plate: '#fff', title: 'Grilled Chicken Caesar Wrap', draw(x) {
      x.fillStyle = '#f5deb3'; x.beginPath(); x.ellipse(600, 220, 110, 50, 0, 0, 7); x.fill();
      x.fillStyle = '#d4a76a'; x.beginPath(); x.ellipse(600, 220, 90, 40, 0, 0, 7); x.fill();
      x.fillStyle = '#8d6e63'; x.beginPath(); x.ellipse(600, 210, 50, 20, 0, 0, 7); x.fill();
      x.fillStyle = '#2e7d32'; x.beginPath(); x.ellipse(580, 200, 20, 10, 0, 0, 7); x.fill();
      x.fillStyle = '#fff'; x.beginPath(); x.ellipse(620, 205, 15, 8, 0, 0, 7); x.fill();
    }},
    ramen: { bg: ['#fff3e0', '#ffe0b2'], plate: '#fff', title: 'Miso Ramen Bowl with Soft Egg', draw(x) {
      x.fillStyle = '#fff'; x.beginPath(); x.ellipse(600, 225, 110, 70, 0, 0, 7); x.fill();
      x.fillStyle = '#f5c842'; x.beginPath(); x.ellipse(600, 220, 90, 50, 0, 0, 7); x.fill();
      x.strokeStyle = '#d4a76a'; x.lineWidth = 4;
      for (let i = 0; i < 6; i++) { x.beginPath(); x.arc(560 + i * 15, 210, 15, .5, 2.5); x.stroke(); }
      x.fillStyle = '#fff9c4'; x.beginPath(); x.ellipse(640, 200, 15, 12, 0, 0, 7); x.fill();
      x.fillStyle = '#ff8f00'; x.beginPath(); x.arc(640, 200, 5, 0, 7); x.fill();
      x.fillStyle = '#2e7d32';
      for (let i = 0; i < 5; i++) x.fillRect(550 + i * 12, 190, 4, 4);
    }},
    halloumi: { bg: ['#e8f5e9', '#c8e6c9'], plate: '#fff', title: 'Grilled Halloumi & Roasted Pepper Salad', draw(x) {
      [[540,210],[580,195],[620,210],[660,195],[560,240],[640,240]].forEach(p => {
        x.fillStyle = '#fff9c4'; x.beginPath(); x.roundRect(p[0]-18, p[1]-14, 36, 28, 4); x.fill();
        x.strokeStyle = '#e8a838'; x.lineWidth = 2; x.strokeRect(p[0]-18, p[1]-14, 36, 28);
      });
      [[520,220],[680,220],[600,250]].forEach(p => {
        x.fillStyle = '#c0392b'; x.beginPath(); x.ellipse(p[0], p[1], 12, 8, .4, 0, 7); x.fill();
      });
      x.fillStyle = '#2e7d32'; x.beginPath(); x.ellipse(600, 180, 14, 7, .3, 0, 7); x.fill();
    }},
    noodles: { bg: ['#fff8e1', '#ffecb3'], plate: '#fff', title: 'Thai Peanut Noodle Bowl', draw(x) {
      x.fillStyle = '#fff'; x.beginPath(); x.ellipse(600, 225, 100, 65, 0, 0, 7); x.fill();
      x.strokeStyle = '#d4a76a'; x.lineWidth = 5;
      for (let i = 0; i < 8; i++) { x.beginPath(); x.arc(570 + i * 10, 215, 20, .3, 2.8); x.stroke(); }
      x.fillStyle = '#8d6e63'; x.beginPath(); x.ellipse(600, 200, 30, 15, 0, 0, 7); x.fill();
      x.fillStyle = '#ff5722'; x.beginPath(); x.arc(640, 195, 8, 0, 7); x.fill();
      x.fillStyle = '#2e7d32';
      for (let i = 0; i < 4; i++) x.fillRect(560 + i * 15, 185, 5, 5);
    }},
    mushroom: { bg: ['#efebe9', '#d7ccc8'], plate: '#fff', title: 'Creamy Garlic Mushroom Pasta', draw(x) {
      for (let i = 0; i < 30; i++) {
        x.strokeStyle = '#f5e6d3'; x.lineWidth = 8;
        x.beginPath(); x.arc(550 + Math.cos(i * .6) * (20 + i * 2), 225 + Math.sin(i * .6) * (15 + i * 1.2), 20, 0, Math.PI * 1.3); x.stroke();
      }
      [[530,200],[580,190],[630,205],[560,240],[620,235]].forEach(p => {
        x.fillStyle = '#8d6e63'; x.beginPath(); x.ellipse(p[0], p[1], 14, 10, 0, 0, 7); x.fill();
        x.fillStyle = '#d7ccc8'; x.beginPath(); x.ellipse(p[0], p[1]+3, 10, 6, 0, 0, 7); x.fill();
      });
    }},
    stirfry: { bg: ['#fff3e0', '#ffe0b2'], plate: '#fff', title: 'Beef and Broccoli Stir Fry', draw(x) {
      [[540,210],[580,200],[620,215],[560,240],[640,235]].forEach(p => {
        x.fillStyle = '#5d4037'; x.beginPath(); x.roundRect(p[0]-15, p[1]-10, 30, 20, 4); x.fill();
        x.fillStyle = 'rgba(255,255,255,.1)'; x.beginPath(); x.roundRect(p[0]-12, p[1]-7, 20, 10, 3); x.fill();
      });
      [[520,195],[600,185],[660,200],[550,250],[630,250]].forEach(p => {
        x.fillStyle = '#2e7d32'; x.beginPath(); x.arc(p[0], p[1], 12, 0, 7); x.fill();
        x.fillStyle = '#4caf50'; x.beginPath(); x.arc(p[0], p[1], 8, 0, 7); x.fill();
      });
    }},
    cod: { bg: ['#e3f2fd', '#bbdefb'], plate: '#fff', title: 'Baked Cod with Lemon Butter & Asparagus', draw(x) {
      x.fillStyle = '#fafafa'; x.beginPath(); x.roundRect(500, 200, 200, 50, 10); x.fill();
      x.fillStyle = '#f5f5f5'; x.beginPath(); x.roundRect(505, 205, 190, 40, 8); x.fill();
      x.fillStyle = '#ffd166'; x.beginPath(); x.ellipse(600, 200, 20, 12, 0, 0, 7); x.fill();
      [[520,260],[560,255],[600,258],[640,255],[680,260]].forEach(p => {
        x.fillStyle = '#4caf50'; x.beginPath(); x.roundRect(p[0]-5, p[1]-20, 10, 40, 4); x.fill();
        x.fillStyle = '#66bb6a'; x.beginPath(); x.ellipse(p[0], p[1]-22, 6, 4, 0, 0, 7); x.fill();
      });
    }},
    peppers: { bg: ['#fff3e0', '#ffe0b2'], plate: '#fff', title: 'Stuffed Bell Peppers with Rice & Cheese', draw(x) {
      [[530,220],[600,210],[670,220]].forEach(p => {
        x.fillStyle = '#e53935'; x.beginPath(); x.ellipse(p[0], p[1], 35, 45, 0, 0, 7); x.fill();
        x.fillStyle = '#fff9c4'; x.beginPath(); x.ellipse(p[0], p[1]-10, 25, 20, 0, 0, 7); x.fill();
        x.fillStyle = '#ff8f00'; x.beginPath(); x.ellipse(p[0], p[1]-15, 20, 12, 0, 0, 7); x.fill();
      });
      x.fillStyle = '#4caf50';
      x.beginPath(); x.ellipse(530, 175, 8, 5, .3, 0, 7); x.fill();
      x.beginPath(); x.ellipse(600, 165, 8, 5, -.2, 0, 7); x.fill();
      x.beginPath(); x.ellipse(670, 175, 8, 5, .3, 0, 7); x.fill();
    }},
    tikka: { bg: ['#fff3e0', '#ffe0b2'], plate: '#fff', title: 'Chicken Tikka Masala', draw(x) {
      x.fillStyle = '#e65100'; x.beginPath(); x.ellipse(600, 220, 100, 60, 0, 0, 7); x.fill();
      x.fillStyle = '#ff6d00'; x.beginPath(); x.ellipse(600, 220, 85, 48, 0, 0, 7); x.fill();
      [[560,205],[620,210],[590,235]].forEach(p => {
        x.fillStyle = '#8d6e63'; x.beginPath(); x.roundRect(p[0]-12, p[1]-8, 24, 16, 4); x.fill();
        x.fillStyle = 'rgba(255,255,255,.15)'; x.beginPath(); x.roundRect(p[0]-9, p[1]-5, 14, 8, 3); x.fill();
      });
      x.fillStyle = '#fff'; x.beginPath(); x.ellipse(600, 195, 40, 15, 0, 0, 7); x.fill();
      x.fillStyle = '#2e7d32';
      for (let i = 0; i < 5; i++) x.fillRect(560 + i * 18, 185, 4, 4);
    }}
  };

  function drawArt(img) {
    const d = img.dataset.dish;
    const c = document.createElement('canvas');
    c.width = 1200; c.height = 450;
    const x = c.getContext('2d');
    const t = T[d] || T.pasta;

    const gr = x.createLinearGradient(0, 0, c.width, c.height);
    gr.addColorStop(0, t.bg[0]); gr.addColorStop(1, t.bg[1]);
    x.fillStyle = gr; x.fillRect(0, 0, c.width, c.height);

    x.fillStyle = 'rgba(0,0,0,.12)'; x.beginPath(); x.ellipse(600, 236, 215, 138, 0, 0, 7); x.fill();
    x.fillStyle = t.plate; x.beginPath(); x.ellipse(600, 225, 210, 132, 0, 0, 7); x.fill();
    x.strokeStyle = 'rgba(0,0,0,.06)'; x.lineWidth = 4; x.beginPath(); x.ellipse(600, 225, 165, 102, 0, 0, 7); x.stroke();

    t.draw(x);

    x.fillStyle = 'rgba(45,42,38,.8)'; x.beginPath(); x.roundRect(370, 382, 460, 42, 21); x.fill();
    x.fillStyle = '#fff'; x.font = '600 18px system-ui,sans-serif';
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t.title, 600, 403);
    img.src = c.toDataURL('image/png');
  }

  document.querySelectorAll('.food-art').forEach(img => {
    try { drawArt(img); } catch (e) {
      img.src = 'data:image/svg+xml,' + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="450"><rect fill="#f5e6d3" width="1200" height="450"/><text x="600" y="230" text-anchor="middle" font-size="28" fill="#7a7268" font-family="sans-serif">' + img.alt + '</text></svg>'
      );
    }
  });

  // ── Sidebar Section Switching ──
  const sidebarLinks = document.querySelectorAll('.sidebar a[data-section]');
  const sections = document.querySelectorAll('.section');
  const nav = document.getElementById('nav');
  const progressBar = document.getElementById('progressBar');
  const backTop = document.getElementById('backTop');

  function switchSection(sectionId) {
    sections.forEach(s => s.classList.remove('active'));
    const target = document.getElementById('sec-' + sectionId);
    if (target) target.classList.add('active');
    sidebarLinks.forEach(l => l.classList.toggle('active', l.dataset.section === sectionId));

    const cards = target.querySelectorAll('.card');
    nav.innerHTML = '';
    cards.forEach(card => {
      const title = card.querySelector('h2').textContent;
      const short = title.length > 24 ? title.slice(0, 24) + '…' : title;
      const a = document.createElement('a');
      a.href = '#' + card.id;
      a.textContent = short;
      a.addEventListener('click', e => {
        e.preventDefault();
        card.classList.add('visible');
        nav.querySelectorAll('a').forEach(l => l.classList.remove('active'));
        a.classList.add('active');
        scrollToCard(card);
      });
      nav.appendChild(a);
    });

    obs.disconnect();
    cards.forEach(c => obs.observe(c));
    window.scrollTo(0, 0);
    progressBar.style.width = '0%';
    document.getElementById('sidebar').classList.remove('open');
  }

  sidebarLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      switchSection(link.dataset.section);
    });
  });

  // ── Menu Toggle ──
  document.getElementById('menuToggle').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
  });

  // ── Scroll Progress ──
  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    progressBar.style.width = pct + '%';
    backTop.classList.toggle('show', window.scrollY > 400);
  }, { passive: true });

  // ── Smooth Scroll Engine ──
  function smoothScrollToY(targetY, onLand) {
    const start = window.scrollY;
    const dist = targetY - start;
    const dur = Math.min(1200, Math.max(500, Math.abs(dist) * 0.35));
    let t0;
    function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
    function step(ts) {
      if (!t0) t0 = ts;
      const p = Math.min((ts - t0) / dur, 1);
      window.scrollTo(0, start + dist * ease(p));
      if (p < 1) requestAnimationFrame(step);
      else if (onLand) onLand();
    }
    requestAnimationFrame(step);
  }

  function scrollToCard(el) {
    const target = el.getBoundingClientRect().top + window.scrollY - nav.offsetHeight - 16;
    smoothScrollToY(target, () => {
      el.classList.add('visible');
      el.classList.remove('spotlight');
      void el.offsetWidth;
      el.classList.add('spotlight');
    });
  }

  function smoothScrollToTop() {
    smoothScrollToY(0, () => {
      nav.querySelectorAll('a').forEach(l => l.classList.remove('active'));
    });
  }

  backTop.addEventListener('click', smoothScrollToTop);

  // ── Scroll Reveal ──
  const obs = new IntersectionObserver(es => {
    es.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        const id = e.target.id;
        nav.querySelectorAll('a').forEach(l => {
          if (l.getAttribute('href') === '#' + id) l.classList.add('active');
        });
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.section.active .card').forEach(c => obs.observe(c));

  // ── Checkable Ingredients & Steps ──
  document.querySelectorAll('.ing-list li').forEach(li => {
    li.addEventListener('click', () => li.classList.toggle('checked'));
  });
  document.querySelectorAll('.steps li').forEach(li => {
    li.addEventListener('click', () => li.classList.toggle('done'));
  });

  // ── Scaler ──
  function fmt(n) {
    const fr = { .25: '1/4', .33: '1/3', .5: '1/2', .66: '2/3', .75: '3/4' };
    const w = Math.floor(n), r = +(n - w).toFixed(2);
    if (r === 0) return w;
    for (const k in fr) if (Math.abs(r - k) < .05) return w > 0 ? w + ' ' + fr[k] : fr[k];
    return +n.toFixed(1);
  }

  document.querySelectorAll('.scale-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const m = parseInt(btn.dataset.scale);
      const card = btn.closest('.card');
      card.querySelectorAll('.scale-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      card.querySelector('.serving-count').textContent = parseInt(card.dataset.servings) * m;
      card.querySelectorAll('.qty').forEach(s => { s.textContent = fmt(parseFloat(s.dataset.base) * m); });
    });
  });

  // ── Print ──
  document.querySelectorAll('.btn-print').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.recipe;
      const active = document.querySelector('.section.active');
      const cards = active ? active.querySelectorAll('.card') : [];
      cards.forEach(c => { if (c.id !== id) c.classList.add('printing-hide'); });
      window.print();
      cards.forEach(c => c.classList.remove('printing-hide'));
    });
  });

  // ── Search ──
  const inp = document.getElementById('searchInput');
  const noRes = document.getElementById('noResults');

  inp.addEventListener('input', e => {
    const q = e.target.value.toLowerCase().trim();
    const active = document.querySelector('.section.active');
    const cards = active ? active.querySelectorAll('.card') : [];
    let n = 0;
    cards.forEach(c => {
      const show = c.textContent.toLowerCase().includes(q);
      c.style.display = show ? 'block' : 'none';
      if (show) { c.classList.add('visible'); n++; }
    });
    noRes.style.display = (n === 0 && q) ? 'block' : 'none';
  });

  inp.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const q = inp.value.toLowerCase().trim();
      const active = document.querySelector('.section.active');
      const cards = active ? Array.from(active.querySelectorAll('.card')) : [];
      const first = cards.find(c => {
        if (c.style.display === 'none') return false;
        return c.textContent.toLowerCase().includes(q);
      });
      if (first) {
        first.classList.add('visible');
        nav.querySelectorAll('a').forEach(l => l.classList.remove('active'));
        const link = nav.querySelector('a[href="#' + first.id + '"]');
        if (link) link.classList.add('active');
        scrollToCard(first);
      }
    }
  });

  // ── Timer ──
  let tLeft = 600, tInt = null;
  const timerDisplay = document.getElementById('timerDisplay');
  const tBtn = document.getElementById('tBtn');

  function updT() {
    const m = String(Math.floor(tLeft / 60)).padStart(2, '0');
    const s = String(tLeft % 60).padStart(2, '0');
    timerDisplay.textContent = m + ':' + s;
  }

  document.querySelectorAll('.timer-preset').forEach(btn => {
    btn.addEventListener('click', () => {
      clearInterval(tInt); tInt = null;
      tLeft = parseInt(btn.dataset.min) * 60;
      tBtn.textContent = 'Start';
      updT();
    });
  });

  tBtn.addEventListener('click', () => {
    if (tInt) {
      clearInterval(tInt); tInt = null;
      tBtn.textContent = 'Start';
    } else {
      tBtn.textContent = 'Pause';
      tInt = setInterval(() => {
        if (tLeft > 0) { tLeft--; updT(); }
        else { clearInterval(tInt); tInt = null; tBtn.textContent = 'Start'; alert("⏰ Time's up! Check your food!"); }
      }, 1000);
    }
  });

}); 