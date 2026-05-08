const canvas = document.querySelector("#game");
const ctx = canvas.getContext("2d");
const overlay = document.querySelector("#overlay");
const startBtn = document.querySelector("#startBtn");
const speedEl = document.querySelector("#speed");
const distanceEl = document.querySelector("#distance");
const bestEl = document.querySelector("#best");

const keys = new Set();
const touch = { left: false, right: false, boost: false, dragX: null };
const lanes = [-0.33, -0.11, 0.11, 0.33];

const state = {
  running: false,
  crashed: false,
  lastTime: 0,
  distance: 0,
  speed: 0,
  best: Number(localStorage.getItem("silver-circuit-best") || 0),
  boost: 100,
  roadOffset: 0,
  spawnTimer: 0,
  player: { x: 0, y: 0, width: 54, height: 94, vx: 0 },
  traffic: [],
  sparks: [],
  warnings: []
};

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  const scale = window.devicePixelRatio || 1;
  canvas.width = Math.max(640, Math.floor(rect.width * scale));
  canvas.height = Math.max(480, Math.floor(rect.height * scale));
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
}

function width() {
  return canvas.width / (window.devicePixelRatio || 1);
}

function height() {
  return canvas.height / (window.devicePixelRatio || 1);
}

function roadBounds() {
  const w = width();
  const roadW = Math.min(w * 0.76, 720);
  return {
    left: (w - roadW) / 2,
    right: (w + roadW) / 2,
    center: w / 2,
    roadW
  };
}

function resetGame() {
  const bounds = roadBounds();
  state.running = true;
  state.crashed = false;
  state.lastTime = performance.now();
  state.distance = 0;
  state.speed = 68;
  state.boost = 100;
  state.roadOffset = 0;
  state.spawnTimer = 0.85;
  state.player.x = bounds.center;
  state.player.y = height() - 120;
  state.player.vx = 0;
  state.traffic = [];
  state.sparks = [];
  state.warnings = [];
  overlay.classList.add("hidden");
  requestAnimationFrame(loop);
}

function inputActive(name) {
  if (name === "left") return keys.has("ArrowLeft") || keys.has("a") || keys.has("A") || touch.left;
  if (name === "right") return keys.has("ArrowRight") || keys.has("d") || keys.has("D") || touch.right;
  return keys.has("Shift") || keys.has("w") || keys.has("W") || keys.has("ArrowUp") || touch.boost;
}

function spawnTraffic() {
  const bounds = roadBounds();
  const lane = lanes[Math.floor(Math.random() * lanes.length)];
  const x = bounds.center + bounds.roadW * lane;
  state.warnings.push({ x, life: 0.72 });
  state.traffic.push({
    x,
    y: -190,
    width: 46 + Math.random() * 10,
    height: 78 + Math.random() * 18,
    speed: 55 + Math.random() * 42,
    color: ["#ff5964", "#16d9b5", "#55a7ff", "#f2f06f"][Math.floor(Math.random() * 4)]
  });
}

function update(dt) {
  const bounds = roadBounds();
  const boostOn = inputActive("boost") && state.boost > 0;
  const targetSpeed = boostOn ? 188 : 122;
  state.speed += (targetSpeed - state.speed) * Math.min(1, dt * 1.35);
  state.boost = Math.max(0, Math.min(100, state.boost + (boostOn ? -31 : 18) * dt));

  const buttonSteer = (inputActive("right") ? 1 : 0) - (inputActive("left") ? 1 : 0);
  let steer = buttonSteer;
  if (touch.dragX !== null) {
    const dragTarget = bounds.left + bounds.roadW * touch.dragX;
    steer += Math.max(-1, Math.min(1, (dragTarget - state.player.x) / 100));
  }

  state.player.vx += steer * 1180 * dt;
  state.player.vx *= Math.pow(0.002, dt);
  state.player.x += state.player.vx * dt;
  state.player.x = Math.max(bounds.left + 52, Math.min(bounds.right - 52, state.player.x));
  state.player.y = height() - 120;

  state.roadOffset = (state.roadOffset + state.speed * dt * 1.45) % 96;
  state.distance += state.speed * dt * 0.78;

  state.spawnTimer -= dt;
  if (state.spawnTimer <= 0) {
    spawnTraffic();
    state.spawnTimer = Math.max(0.82, 1.55 - state.distance / 7200);
  }

  for (const car of state.traffic) {
    car.y += (car.speed + state.speed * 0.58) * dt;
  }
  state.traffic = state.traffic.filter((car) => car.y < height() + 140);

  for (const warning of state.warnings) warning.life -= dt;
  state.warnings = state.warnings.filter((warning) => warning.life > 0);

  for (const spark of state.sparks) {
    spark.x += spark.vx * dt;
    spark.y += spark.vy * dt;
    spark.life -= dt;
  }
  state.sparks = state.sparks.filter((spark) => spark.life > 0);

  for (const car of state.traffic) {
    if (hit(state.player, car)) {
      crash();
      break;
    }
  }

  updateHud();
}

function hit(player, car) {
  const px = player.x - player.width / 2;
  const py = player.y - player.height / 2;
  const cx = car.x - car.width / 2;
  const cy = car.y - car.height / 2;
  return px < cx + car.width - 10 &&
    px + player.width - 10 > cx &&
    py < cy + car.height - 12 &&
    py + player.height - 12 > cy;
}

function crash() {
  if (state.crashed) return;
  state.running = false;
  state.crashed = true;
  for (let i = 0; i < 36; i += 1) {
    state.sparks.push({
      x: state.player.x,
      y: state.player.y - 24,
      vx: (Math.random() - 0.5) * 440,
      vy: (Math.random() - 0.5) * 440,
      life: 0.35 + Math.random() * 0.5
    });
  }
  state.best = Math.max(state.best, Math.floor(state.distance));
  localStorage.setItem("silver-circuit-best", String(state.best));
  updateHud();
  render();
  overlay.querySelector(".tag").textContent = "Crash";
  overlay.querySelector("h2").textContent = `${Math.floor(state.distance)}m 주행`;
  overlay.querySelector("p:not(.tag)").textContent = "장애물 출현 간격과 속도를 완화해 다시 도전하기 쉬워졌습니다.";
  startBtn.textContent = "다시 시작";
  overlay.classList.remove("hidden");
}

function updateHud() {
  speedEl.textContent = Math.round(state.speed);
  distanceEl.textContent = `${Math.floor(state.distance)}m`;
  bestEl.textContent = `${Math.floor(state.best)}m`;
}

function drawRoad(bounds) {
  const h = height();
  ctx.fillStyle = "#20242b";
  ctx.fillRect(bounds.left, 0, bounds.roadW, h);

  ctx.fillStyle = "#15171c";
  ctx.fillRect(0, 0, bounds.left, h);
  ctx.fillRect(bounds.right, 0, width() - bounds.right, h);

  ctx.fillStyle = "#f5f2e9";
  for (let y = -96 + state.roadOffset; y < h + 110; y += 96) {
    for (const lane of [-0.22, 0, 0.22]) {
      ctx.fillRect(bounds.center + bounds.roadW * lane - 4, y, 8, 52);
    }
  }

  ctx.fillStyle = "#ffcc3d";
  for (let y = -60 + state.roadOffset; y < h + 70; y += 58) {
    ctx.fillRect(bounds.left + 18, y, 8, 30);
    ctx.fillRect(bounds.right - 26, y, 8, 30);
  }
}

function drawWarnings() {
  ctx.save();
  for (const warning of state.warnings) {
    ctx.globalAlpha = Math.max(0, warning.life);
    ctx.fillStyle = "#ffcc3d";
    ctx.beginPath();
    ctx.moveTo(warning.x, 28);
    ctx.lineTo(warning.x - 16, 58);
    ctx.lineTo(warning.x + 16, 58);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawTrafficCar(car) {
  ctx.save();
  ctx.translate(car.x, car.y);
  ctx.fillStyle = car.color;
  roundRect(-car.width / 2, -car.height / 2, car.width, car.height, 8);
  ctx.fill();
  ctx.fillStyle = "#101114";
  roundRect(-car.width * 0.31, -car.height * 0.25, car.width * 0.62, car.height * 0.34, 5);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.82)";
  ctx.fillRect(-car.width * 0.34, -car.height * 0.44, car.width * 0.18, 9);
  ctx.fillRect(car.width * 0.16, -car.height * 0.44, car.width * 0.18, 9);
  ctx.restore();
}

function drawMercedesCar() {
  const { x, y, width: w, height: h, vx } = state.player;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(vx * 0.00045);

  const body = ctx.createLinearGradient(-w / 2, 0, w / 2, 0);
  body.addColorStop(0, "#858d97");
  body.addColorStop(0.18, "#f3f6f8");
  body.addColorStop(0.52, "#b9c1ca");
  body.addColorStop(0.86, "#ffffff");
  body.addColorStop(1, "#747c86");

  ctx.fillStyle = body;
  roundRect(-w / 2, -h / 2, w, h, 13);
  ctx.fill();

  ctx.fillStyle = "#111820";
  roundRect(-w * 0.34, -h * 0.25, w * 0.68, h * 0.31, 8);
  ctx.fill();

  ctx.fillStyle = "#cfd5dc";
  roundRect(-w * 0.25, -h * 0.47, w * 0.5, h * 0.17, 6);
  ctx.fill();

  ctx.strokeStyle = "#1a2028";
  ctx.lineWidth = 2;
  for (let i = -2; i <= 2; i += 1) {
    ctx.beginPath();
    ctx.moveTo(i * w * 0.08, -h * 0.45);
    ctx.lineTo(i * w * 0.08, -h * 0.32);
    ctx.stroke();
  }

  ctx.fillStyle = "#fff6c7";
  roundRect(-w * 0.39, -h * 0.47, w * 0.17, 8, 3);
  ctx.fill();
  roundRect(w * 0.22, -h * 0.47, w * 0.17, 8, 3);
  ctx.fill();

  drawStar(0, -h * 0.37, Math.min(w, h) * 0.13);

  if (inputActive("boost") && state.boost > 0) {
    ctx.fillStyle = "#16d9b5";
    ctx.beginPath();
    ctx.moveTo(-w * 0.24, h * 0.5);
    ctx.lineTo(0, h * 0.92 + Math.random() * 18);
    ctx.lineTo(w * 0.24, h * 0.5);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawStar(x, y, r) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "#f2f5f7";
  ctx.strokeStyle = "#10141a";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = "#1a2028";
  ctx.lineWidth = 1.7;
  for (let i = 0; i < 3; i += 1) {
    const angle = -Math.PI / 2 + i * (Math.PI * 2 / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(angle) * r * 0.78, Math.sin(angle) * r * 0.78);
    ctx.stroke();
  }
  ctx.restore();
}

function drawSparks() {
  for (const spark of state.sparks) {
    ctx.globalAlpha = Math.max(0, spark.life * 2);
    ctx.fillStyle = Math.random() > 0.45 ? "#ffcc3d" : "#ff5964";
    ctx.fillRect(spark.x, spark.y, 4, 4);
  }
  ctx.globalAlpha = 1;
}

function render() {
  const bounds = roadBounds();
  ctx.clearRect(0, 0, width(), height());
  drawRoad(bounds);
  drawWarnings();
  for (const car of state.traffic) drawTrafficCar(car);
  drawMercedesCar();
  drawSparks();

  const boostWidth = Math.min(190, width() * 0.28);
  ctx.fillStyle = "rgba(0,0,0,0.38)";
  roundRect(18, height() - 24, boostWidth, 8, 4);
  ctx.fill();
  ctx.fillStyle = "#16d9b5";
  roundRect(18, height() - 24, boostWidth * (state.boost / 100), 8, 4);
  ctx.fill();
}

function roundRect(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function loop(now) {
  const dt = Math.min(0.033, (now - state.lastTime) / 1000);
  state.lastTime = now;
  update(dt);
  render();
  if (state.running) requestAnimationFrame(loop);
}

function bindHold(button, prop) {
  const on = (event) => {
    event.preventDefault();
    touch[prop] = true;
    button.setPointerCapture?.(event.pointerId);
  };
  const off = (event) => {
    event.preventDefault();
    touch[prop] = false;
  };
  button.addEventListener("pointerdown", on);
  button.addEventListener("pointerup", off);
  button.addEventListener("pointercancel", off);
  button.addEventListener("lostpointercapture", off);
  button.addEventListener("touchstart", on, { passive: false });
  button.addEventListener("touchend", off, { passive: false });
}

function setDrag(event) {
  const bounds = roadBounds();
  const rect = canvas.getBoundingClientRect();
  const x = event.clientX - rect.left;
  touch.dragX = Math.max(0.06, Math.min(0.94, (x - bounds.left) / bounds.roadW));
}

window.addEventListener("keydown", (event) => {
  keys.add(event.key);
  if ((event.key === "Enter" || event.key === " ") && !state.running) resetGame();
});
window.addEventListener("keyup", (event) => keys.delete(event.key));
window.addEventListener("resize", () => {
  resizeCanvas();
  if (!state.running) render();
});

canvas.addEventListener("pointerdown", (event) => {
  event.preventDefault();
  setDrag(event);
  canvas.setPointerCapture?.(event.pointerId);
});
canvas.addEventListener("pointermove", (event) => {
  if (touch.dragX !== null) setDrag(event);
});
canvas.addEventListener("pointerup", () => {
  touch.dragX = null;
});
canvas.addEventListener("pointercancel", () => {
  touch.dragX = null;
});

startBtn.addEventListener("click", resetGame);
bindHold(document.querySelector("#leftBtn"), "left");
bindHold(document.querySelector("#rightBtn"), "right");
bindHold(document.querySelector("#boostBtn"), "boost");

resizeCanvas();
state.player.x = roadBounds().center;
state.player.y = height() - 120;
updateHud();
render();
