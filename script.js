// --- MUSIK & SFX ---
const bgm = document.getElementById('bgm');
const splashSfx = document.getElementById('sfx-splash');
let musicStarted = false;

function startMusicOnce() {
  if (!musicStarted) {
    bgm.play().catch(() => {});
    musicStarted = true;
  }
}

function toggleMusic() {
  if (bgm.paused) {
    bgm.play().catch(() => {});
    document.getElementById('music-btn').textContent = '🔊';
  } else {
    bgm.pause();
    document.getElementById('music-btn').textContent = '🔇';
  }
}

// --- TRANSISI TIRAI RUMPUT ---
function transitionTo(nextScreenId, callback) {
  const curtain = document.getElementById('grass-curtain');
  curtain.classList.add('cover');

  setTimeout(() => {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(nextScreenId).classList.add('active');
    if (callback) callback();
  }, 500);

  setTimeout(() => {
    curtain.classList.remove('cover');
  }, 900);
}

// --- LAYAR 1: AIRDROP & URUTAN ITEM (PANAH + NEXT PER ITEM) ---
let tapCount = 0;
const lootOrder = ['awm', 'peluru', 'ghillie'];
let currentLootIdx = 0;

const itemData = {
  awm: {
    title: '🔫 AWM',
    text: 'Sniper paling langka, Sama kayak Bunda yang cuma satu di dunia dan paling hebat.'
  },
  peluru: {
    title: '🟡 scope x8',
    text: 'Benda apa pun yang ilang di rumah, pasti langsung kelihatan sama Bunda'
  },
  ghillie: {
    title: '🌿 Ghillie Suit',
    text: 'Pelindung terbaik di hutan. Selalu ngejaga Ifa dari segala situasi.'
  }
};

function tapAirdrop() {
  startMusicOnce();
  if (tapCount >= 3) return;
  tapCount++;

  const wrapper = document.getElementById('airdrop-wrapper');
  document.getElementById('tap-indicator').textContent = `${tapCount}/3`;

  wrapper.classList.remove('drop-anim', 'shake');
  void wrapper.offsetWidth;
  wrapper.classList.add('shake');

  if (tapCount === 3) {
    setTimeout(() => {
      wrapper.classList.add('hidden');
      document.getElementById('loot-container').classList.remove('hidden');
      
      // Langsung munculin panah di item pertama (AWM)
      highlightLoot(0);
      const btn = document.getElementById('btn-after-airdrop');
      btn.classList.remove('hidden');
      btn.textContent = 'LIHAT AWM →';
      btn.onclick = nextLootOrScreen;
    }, 350);
  }
}

function highlightLoot(idx) {
  lootOrder.forEach((id, i) => {
    const el = document.getElementById(`item-${id}`);
    el.classList.toggle('active-target', i === idx);
  });
}

function inspectItem(key) {
  document.getElementById('item-title').textContent = itemData[key].title;
  document.getElementById('item-text').textContent = itemData[key].text;
  document.getElementById('item-desc-box').classList.remove('hidden');
  document.getElementById(`item-${key}`).classList.add('inspected');
}

function nextLootOrScreen() {
  if (currentLootIdx < lootOrder.length) {
    const key = lootOrder[currentLootIdx];
    inspectItem(key);
    currentLootIdx++;

    const btn = document.getElementById('btn-after-airdrop');
    if (currentLootIdx < lootOrder.length) {
      highlightLoot(currentLootIdx);
      btn.textContent = `LIHAT ${lootOrder[currentLootIdx].toUpperCase()} →`;
    } else {
      highlightLoot(-1); // Hilangkan panah kalau semua sudah dibuka
      btn.textContent = 'NEXT →';
    }
  } else {
    transitionTo('screen-lovely');
  }
}

// --- LAYAR 2: LOVELY RUNNER ---
function runImSol() {
  startMusicOnce();
  document.getElementById('imsol').classList.add('running');
  document.getElementById('btn-run-sol').classList.add('hidden');

  setTimeout(() => {
    document.getElementById('lovely-done-msg').classList.remove('hidden');
    document.getElementById('btn-to-math').classList.remove('hidden');
  }, 2400);
}

// --- LAYAR 3: LOVE KARTESIUS NEON ---
function startMathSequence() {
  document.getElementById('math-intro').classList.add('hidden');
  document.getElementById('math-stage').classList.remove('hidden');

  const canvas = document.getElementById('mathCanvas');
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  const cx = w / 2, cy = h / 2 + 10;
  ctx.clearRect(0, 0, w, h);

  // 1. Tampilkan Rumus Neon dulu
  setTimeout(() => document.querySelector('.f1').classList.add('show'), 200);
  setTimeout(() => document.querySelector('.f2').classList.add('show'), 900);

  // 2. Baru gambar diagram kartesius
  setTimeout(() => {
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= w; i += 20) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(w, i); ctx.stroke();
    }
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(w, cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, h); ctx.stroke();
    ctx.fillStyle = '#7dd3fc';
    ctx.font = '12px Orbitron, monospace';
    ctx.fillText('x', w - 14, cy - 6);
    ctx.fillText('y', cx + 8, 16);
  }, 1700);

  // 3. Baru gambar LOVE NEON pelan-pelan
  setTimeout(() => {
    let t = 0;
    const scale = 7.6;
    ctx.beginPath();
    ctx.strokeStyle = '#fb7185';
    ctx.lineWidth = 3.5;
    ctx.shadowColor = '#f43f5e';
    ctx.shadowBlur = 18;

    const drawTimer = setInterval(() => {
      const x = 16 * Math.pow(Math.sin(t), 3);
      const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
      const px = cx + x * scale;
      const py = cy - y * scale;

      if (t === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
      ctx.stroke();

      t += 0.035;
      if (t > Math.PI * 2 + 0.04) {
        clearInterval(drawTimer);
        ctx.shadowBlur = 0;
        document.getElementById('mothers-day-text').classList.add('show');
        document.getElementById('btn-to-game').classList.remove('hidden');
      }
    }, 28);
  }, 2500);
}

// --- LAYAR 4: GAME MOTOR HUJAN ---
const gCanvas = document.getElementById('gameCanvas');
const gCtx = gCanvas.getContext('2d');
const MAX_SCORE = 20;
let gameLoop, score = 0, speed = 4, frameCount = 0, roadOffset = 0;
let motor = { x: 150, y: 360, w: 36, h: 52 };
let puddles = [], raindrops = [];
let moveLeft = false, moveRight = false;

const btnLeft = document.getElementById('btn-left');
const btnRight = document.getElementById('btn-right');

['touchstart', 'mousedown'].forEach(ev => {
  btnLeft.addEventListener(ev, e => { e.preventDefault(); moveLeft = true; });
  btnRight.addEventListener(ev, e => { e.preventDefault(); moveRight = true; });
});
['touchend', 'mouseup', 'touchcancel'].forEach(ev => {
  btnLeft.addEventListener(ev, () => moveLeft = false);
  btnRight.addEventListener(ev, () => moveRight = false);
});

function startGame() {
  document.getElementById('game-over').classList.add('hidden');
  document.getElementById('game-win').classList.add('hidden');
  score = 0; speed = 4; frameCount = 0;
  document.getElementById('score').textContent = score;
  motor.x = 152;
  puddles = [];
  raindrops = Array.from({ length: 45 }, () => ({
    x: Math.random() * gCanvas.width,
    y: Math.random() * gCanvas.height,
    l: 10 + Math.random() * 10
  }));

  if (gameLoop) cancelAnimationFrame(gameLoop);
  updateGame();
}

function updateGame() {
  frameCount++;
  gCtx.clearRect(0, 0, gCanvas.width, gCanvas.height);

  // Jalan & garis putus-putus
  gCtx.fillStyle = '#334155';
  gCtx.fillRect(0, 0, gCanvas.width, gCanvas.height);
  roadOffset = (roadOffset + speed) % 60;
  gCtx.fillStyle = '#cbd5e1';
  for (let y = roadOffset - 60; y < gCanvas.height; y += 60) {
    gCtx.fillRect(gCanvas.width / 2 - 4, y, 8, 30);
  }

  // Gerak motor
  if (moveLeft && motor.x > 14) motor.x -= 5.5;
  if (moveRight && motor.x < gCanvas.width - motor.w - 14) motor.x += 5.5;

  // Lampu depan & motor
  gCtx.fillStyle = 'rgba(254, 240, 138, 0.22)';
  gCtx.beginPath();
  gCtx.moveTo(motor.x + motor.w / 2, motor.y);
  gCtx.lineTo(motor.x - 20, motor.y - 70);
  gCtx.lineTo(motor.x + motor.w + 20, motor.y - 70);
  gCtx.closePath();
  gCtx.fill();

  gCtx.fillStyle = '#111827';
  gCtx.fillRect(motor.x + 12, motor.y - 4, 12, 60);
  gCtx.fillStyle = '#ef4444';
  gCtx.fillRect(motor.x + 6, motor.y + 8, 24, 34);
  gCtx.fillStyle = '#f8fafc';
  gCtx.beginPath();
  gCtx.arc(motor.x + 18, motor.y + 22, 10, 0, Math.PI * 2);
  gCtx.fill();

  // Munculkan genangan
  if (frameCount % 62 === 0) {
    const pw = 55 + Math.random() * 42;
    puddles.push({
      x: 16 + Math.random() * (gCanvas.width - pw - 32),
      y: -40, w: pw, h: 28 + Math.random() * 12
    });
  }

  for (let i = puddles.length - 1; i >= 0; i--) {
    const p = puddles[i];
    p.y += speed;

    gCtx.fillStyle = 'rgba(56, 189, 248, 0.65)';
    gCtx.beginPath();
    gCtx.ellipse(p.x + p.w / 2, p.y + p.h / 2, p.w / 2, p.h / 2, 0, 0, Math.PI * 2);
    gCtx.fill();

    // Cek kena genangan -> bunyi SFX splash
    if (
      motor.x + 8 < p.x + p.w &&
      motor.x + motor.w - 8 > p.x &&
      motor.y + 8 < p.y + p.h &&
      motor.y + motor.h - 8 > p.y
    ) {
      splashSfx.currentTime = 0;
      splashSfx.play().catch(() => {});
      document.getElementById('final-score').textContent = score;
      document.getElementById('game-over').classList.remove('hidden');
      return;
    }

    if (p.y > gCanvas.height) {
      puddles.splice(i, 1);
      score++;
      document.getElementById('score').textContent = score;
      if (score >= MAX_SCORE) {
        document.getElementById('game-win').classList.remove('hidden');
        return;
      }
      if (score % 6 === 0) speed += 0.35;
    }
  }

  // Hujan
  gCtx.strokeStyle = 'rgba(186, 230, 253, 0.6)';
  gCtx.lineWidth = 1.5;
  raindrops.forEach(r => {
    gCtx.beginPath();
    gCtx.moveTo(r.x, r.y);
    gCtx.lineTo(r.x - 3, r.y + r.l);
    gCtx.stroke();
    r.y += speed * 2.5 + 4;
    r.x -= 1;
    if (r.y > gCanvas.height) {
      r.y = -15; r.x = Math.random() * (gCanvas.width + 40);
    }
  });

  gameLoop = requestAnimationFrame(updateGame);
}

// === MINI-GAME BASKET (5X MASUK) ===
const bCanvas = document.getElementById('basketCanvas');
const bCtx = bCanvas.getContext('2d');
let basketLoop, basketScore = 0;
let hoop = { x: 125, y: 95, w: 80, dir: 1, speed: 2.2 };
let ball = { x: 165, y: 345, r: 16, vy: 0, shooting: false, scoredThisShot: false };
let basketMsg = '';
let basketMsgTimer = 0;

function initBasketGame() {
  basketScore = 0;
  document.getElementById('basket-score').textContent = basketScore;
  document.getElementById('btn-shoot').classList.remove('hidden');
  document.getElementById('btn-after-basket').classList.add('hidden');
  resetBall();
  hoop.speed = 2.2;
  if (basketLoop) cancelAnimationFrame(basketLoop);
  updateBasket();
}

function resetBall() {
  ball.x = bCanvas.width / 2;
  ball.y = 345;
  ball.vy = 0;
  ball.shooting = false;
  ball.scoredThisShot = false;
}

function shootBall() {
  if (ball.shooting || basketScore >= 5) return;
  ball.shooting = true;
  ball.vy = -12.5;
}

function updateBasket() {
  bCtx.clearRect(0, 0, bCanvas.width, bCanvas.height);

  // Papan ring gerak kiri-kanan
  if (basketScore < 5) {
    hoop.x += hoop.dir * hoop.speed;
    if (hoop.x <= 25 || hoop.x + hoop.w >= bCanvas.width - 25) {
      hoop.dir *= -1;
    }
  }

  // Gambar Papan Ring
  bCtx.fillStyle = '#f8fafc';
  bCtx.fillRect(hoop.x + 10, hoop.y - 45, hoop.w - 20, 48);
  bCtx.strokeStyle = '#ef4444';
  bCtx.lineWidth = 3;
  bCtx.strokeRect(hoop.x + 24, hoop.y - 26, hoop.w - 48, 26);

  // Jaring Ring
  bCtx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
  bCtx.lineWidth = 2;
  bCtx.beginPath();
  bCtx.moveTo(hoop.x + 8, hoop.y + 4);
  bCtx.lineTo(hoop.x + 20, hoop.y + 38);
  bCtx.lineTo(hoop.x + hoop.w - 20, hoop.y + 38);
  bCtx.lineTo(hoop.x + hoop.w - 8, hoop.y + 4);
  bCtx.stroke();

  // Ring Besi Oranye
  bCtx.strokeStyle = '#f97316';
  bCtx.lineWidth = 6;
  bCtx.beginPath();
  bCtx.moveTo(hoop.x, hoop.y + 4);
  bCtx.lineTo(hoop.x + hoop.w, hoop.y + 4);
  bCtx.stroke();

  // Gerak Bola
  if (ball.shooting) {
    ball.y += ball.vy;
    ball.vy += 0.35; // Gravitasi

    // Cek apakah bola masuk ring saat turun melewati tinggi ring
    if (
      !ball.scoredThisShot &&
      ball.vy > 0 &&
      ball.y >= hoop.y - 6 &&
      ball.y <= hoop.y + 20 &&
      ball.x > hoop.x + 10 &&
      ball.x < hoop.x + hoop.w - 10
    ) {
      ball.scoredThisShot = true;
      basketScore++;
      document.getElementById('basket-score').textContent = basketScore;
      hoop.speed += 0.35; // Makin cepat dikit tiap masuk
      basketMsg = 'masuk';
      basketMsgTimer = 45;

      if (basketScore >= 5) {
        document.getElementById('btn-shoot').classList.add('hidden');
        document.getElementById('btn-after-basket').classList.remove('hidden');
      }
    }

    if (ball.y > bCanvas.height + 30) {
      if (!ball.scoredThisShot) {
        basketMsg = 'Coba lagi!';
        basketMsgTimer = 35;
      }
      resetBall();
    }
  }

  // Gambar Bola Basket
  bCtx.fillStyle = '#ea580c';
  bCtx.beginPath();
  bCtx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
  bCtx.fill();
  bCtx.strokeStyle = '#1f2937';
  bCtx.lineWidth = 2;
  bCtx.stroke();

  // Garis Bola
  bCtx.beginPath();
  bCtx.moveTo(ball.x - ball.r, ball.y);
  bCtx.lineTo(ball.x + ball.r, ball.y);
  bCtx.moveTo(ball.x, ball.y - ball.r);
  bCtx.lineTo(ball.x, ball.y + ball.r);
  bCtx.stroke();

  // Teks Feedback
  if (basketMsgTimer > 0) {
    bCtx.fillStyle = '#fde047';
    bCtx.font = 'bold 20px system-ui';
    bCtx.textAlign = 'center';
    bCtx.fillText(basketMsg, bCanvas.width / 2, 220);
    basketMsgTimer--;
  }

  basketLoop = requestAnimationFrame(updateBasket);
}

// === FUNGSI TOMBOL PLAY PEMBUKA ===
function startExperience() {
  startMusicOnce(); // Lagu langsung muter saat diklik!
  transitionTo('screen-airdrop');
}

// === PERBAIKAN GAME BASKET (JAUH LEBIH GAMPANG MASUK) ===
hoop.w = 110;       // Ring diperlebar biar gampang masuk
hoop.speed = 1.4;   // Gerak ring diperlambat

shootBall = function () {
  if (ball.shooting || basketScore >= 5) return;
  ball.shooting = true;
  ball.vy = -13.2;  // Lemparan lebih tinggi & pas melewati ring
  ball.scoredThisShot = false;
};

updateBasket = function () {
  bCtx.clearRect(0, 0, bCanvas.width, bCanvas.height);

  // Gerak ring lebih santai
  if (basketScore < 5) {
    hoop.x += hoop.dir * hoop.speed;
    if (hoop.x <= 15 || hoop.x + hoop.w >= bCanvas.width - 15) {
      hoop.dir *= -1;
    }
  }

  // Gambar Papan Ring
  bCtx.fillStyle = '#f8fafc';
  bCtx.fillRect(hoop.x + 12, hoop.y - 45, hoop.w - 24, 48);
  bCtx.strokeStyle = '#ef4444';
  bCtx.lineWidth = 3;
  bCtx.strokeRect(hoop.x + 30, hoop.y - 26, hoop.w - 60, 26);

  // Jaring Ring
  bCtx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
  bCtx.lineWidth = 2;
  bCtx.beginPath();
  bCtx.moveTo(hoop.x + 8, hoop.y + 4);
  bCtx.lineTo(hoop.x + 24, hoop.y + 40);
  bCtx.lineTo(hoop.x + hoop.w - 24, hoop.y + 40);
  bCtx.lineTo(hoop.x + hoop.w - 8, hoop.y + 4);
  bCtx.stroke();

  // Ring Besi Oranye
  bCtx.strokeStyle = '#f97316';
  bCtx.lineWidth = 6;
  bCtx.beginPath();
  bCtx.moveTo(hoop.x, hoop.y + 4);
  bCtx.lineTo(hoop.x + hoop.w, hoop.y + 4);
  bCtx.stroke();

  // Gerak Bola (Gravitasi lebih lembut)
  if (ball.shooting) {
    ball.y += ball.vy;
    ball.vy += 0.28;

    // Area masuk (hitbox) diperluas biar lebih adil & gampang masuk
    if (
      !ball.scoredThisShot &&
      ball.vy > 0 &&
      ball.y >= hoop.y - 18 &&
      ball.y <= hoop.y + 30 &&
      ball.x >= hoop.x &&
      ball.x <= hoop.x + hoop.w
    ) {
      ball.scoredThisShot = true;
      basketScore++;
      document.getElementById('basket-score').textContent = basketScore;
      basketMsg = '🔥 MASUK!';
      basketMsgTimer = 45;

      if (basketScore >= 5) {
        document.getElementById('btn-shoot').classList.add('hidden');
        document.getElementById('btn-after-basket').classList.remove('hidden');
      }
    }

    if (ball.y > bCanvas.height + 30) {
      if (!ball.scoredThisShot) {
        basketMsg = 'Coba lagi!';
        basketMsgTimer = 35;
      }
      resetBall();
    }
  }

  // Gambar Bola Basket
  bCtx.fillStyle = '#ea580c';
  bCtx.beginPath();
  bCtx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
  bCtx.fill();
  bCtx.strokeStyle = '#1f2937';
  bCtx.lineWidth = 2;
  bCtx.stroke();

  bCtx.beginPath();
  bCtx.moveTo(ball.x - ball.r, ball.y);
  bCtx.lineTo(ball.x + ball.r, ball.y);
  bCtx.moveTo(ball.x, ball.y - ball.r);
  bCtx.lineTo(ball.x, ball.y + ball.r);
  bCtx.stroke();

  if (basketMsgTimer > 0) {
    bCtx.fillStyle = '#fde047';
    bCtx.font = 'bold 20px system-ui';
    bCtx.textAlign = 'center';
    bCtx.fillText(basketMsg, bCanvas.width / 2, 220);
    basketMsgTimer--;
  }

  basketLoop = requestAnimationFrame(updateBasket);
};

// === UPDATE LAYAR KARTESIUS: ANIMASI NULIS RUMUS PAKE PULPEN ===
function typeFormula(element, text, speed, callback) {
  element.textContent = '';
  element.classList.add('typing-cursor');
  let i = 0;

  const timer = setInterval(() => {
    element.textContent += text.charAt(i);
    i++;
    if (i >= text.length) {
      clearInterval(timer);
      element.classList.remove('typing-cursor');
      if (callback) callback();
    }
  }, speed);
}

startMathSequence = function () {
  document.getElementById('math-intro').classList.add('hidden');
  document.getElementById('math-stage').classList.remove('hidden');

  const f1 = document.querySelector('.f1');
  const f2 = document.querySelector('.f2');
  const canvas = document.getElementById('mathCanvas');
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  const cx = w / 2, cy = h / 2 + 10;

  ctx.clearRect(0, 0, w, h);
  f1.textContent = '';
  f2.textContent = '';

  // 1. Tulis rumus pertama per huruf (kayak pulpen)
  typeFormula(f1, '(x² + y² - 1)³ - x²y³ = 0', 75, () => {
    setTimeout(() => {
      typeFormula(f2, ' ', 10, () => {
        // 3. Setelah selesai nulis, baru munculkan Diagram Kartesius
        setTimeout(() => {
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
          ctx.lineWidth = 1;
          for (let i = 0; i <= w; i += 20) {
            ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(w, i); ctx.stroke();
          }
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(w, cy); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, h); ctx.stroke();
          ctx.fillStyle = '#7dd3fc';
          ctx.font = '12px Orbitron, monospace';
          ctx.fillText('x', w - 14, cy - 6);
          ctx.fillText('y', cx + 8, 16);

          // 4. Baru gambar LOVE NEON pelan-pelan
          setTimeout(() => {
            let t = 0;
            const scale = 7.6;
            ctx.beginPath();
            ctx.strokeStyle = '#fb7185';
            ctx.lineWidth = 3.5;
            ctx.shadowColor = '#f43f5e';
            ctx.shadowBlur = 18;

            const drawTimer = setInterval(() => {
              const x = 16 * Math.pow(Math.sin(t), 3);
              const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
              const px = cx + x * scale;
              const py = cy - y * scale;

              if (t === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
              ctx.stroke();

              t += 0.035;
              if (t > Math.PI * 2 + 0.04) {
                clearInterval(drawTimer);
                ctx.shadowBlur = 0;
                document.getElementById('mothers-day-text').classList.add('show');
                document.getElementById('btn-to-game').classList.remove('hidden');
              }
            }, 28);
          }, 500);
        }, 400);
      });
    }, 300);
  });
};

// === HUJAN REALISTIS + SFX HUJAN DI LAYAR LOVELY RUNNER ===
const rainSfx = document.getElementById('sfx-rain');
const rCanvas = document.getElementById('lovelyRainCanvas');
const rCtx = rCanvas.getContext('2d');
let lovelyRainLoop = null;
let rDrops = [];
let rSplashes = [];

function startLovelyRain() {
  rCanvas.width = window.innerWidth;
  rCanvas.height = window.innerHeight;

  // Bikin 110 tetes hujan dengan ukuran & kecepatan acak (efek jauh-dekat)
  rDrops = Array.from({ length: 110 }, () => ({
    x: Math.random() * rCanvas.width,
    y: Math.random() * rCanvas.height,
    len: 12 + Math.random() * 18,
    speed: 9 + Math.random() * 11,
    alpha: 0.2 + Math.random() * 0.45,
    width: Math.random() > 0.7 ? 1.8 : 1
  }));
  rSplashes = [];

  // Nyalakan suara hujan
  if (rainSfx) {
    rainSfx.volume = 0.5;
    rainSfx.play().catch(() => {});
  }

  if (lovelyRainLoop) cancelAnimationFrame(lovelyRainLoop);
  drawLovelyRain();
}

function stopLovelyRain() {
  if (lovelyRainLoop) {
    cancelAnimationFrame(lovelyRainLoop);
    lovelyRainLoop = null;
  }
  if (rainSfx) {
    rainSfx.pause();
    rainSfx.currentTime = 0;
  }
}

function drawLovelyRain() {
  rCtx.clearRect(0, 0, rCanvas.width, rCanvas.height);

  // Gambar tetesan hujan miring sedikit
  for (let i = 0; i < rDrops.length; i++) {
    const d = rDrops[i];
    rCtx.strokeStyle = `rgba(210, 235, 255, ${d.alpha})`;
    rCtx.lineWidth = d.width;
    rCtx.beginPath();
    rCtx.moveTo(d.x, d.y);
    rCtx.lineTo(d.x - 2.5, d.y + d.len);
    rCtx.stroke();

    d.y += d.speed;
    d.x -= 1.2;

    if (d.y > rCanvas.height) {
      // Kadang bikin percikan kecil di bawah
      if (Math.random() > 0.75) {
        rSplashes.push({ x: d.x, y: rCanvas.height - 6, r: 2, a: 0.5 });
      }
      d.y = -20;
      d.x = Math.random() * (rCanvas.width + 60);
    }
  }

  // Gambar percikan air
  for (let j = rSplashes.length - 1; j >= 0; j--) {
    const s = rSplashes[j];
    rCtx.strokeStyle = `rgba(210, 235, 255, ${s.a})`;
    rCtx.lineWidth = 1;
    rCtx.beginPath();
    rCtx.ellipse(s.x, s.y, s.r * 2, s.r * 0.6, 0, 0, Math.PI * 2);
    rCtx.stroke();
    s.r += 0.4;
    s.a -= 0.04;
    if (s.a <= 0) rSplashes.splice(j, 1);
  }

  lovelyRainLoop = requestAnimationFrame(drawLovelyRain);
}

// Otomatis nyalain hujan pas masuk layar Lovely Runner, matiin pas keluar
const oldTransitionTo = transitionTo;
transitionTo = function (nextScreenId, callback) {
  stopLovelyRain();
  oldTransitionTo(nextScreenId, () => {
    if (nextScreenId === 'screen-lovely') {
      startLovelyRain();
    }
    if (callback) callback();
  });
};