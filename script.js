const canvas = document.createElement("canvas");
document.body.appendChild(canvas);
canvas.id = "lampCanvas";
canvas.style.position = "fixed";
canvas.style.top = "0";
canvas.style.left = "0";
canvas.style.zIndex = "0";
canvas.style.pointerEvents = "none";

const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const colors = ["#ff4d6d", "#ffcc00", "#00ffcc", "#00ccff", "#ff00ff", "#00ff00"];
const lamps = [];

class Lamp {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = Math.random() * 4 + 3;
    this.color = colors[Math.floor(Math.random() * colors.length)];
    this.alpha = Math.random();
    this.fade = Math.random() * 0.02 + 0.01;
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.hexToRgb(this.color)}, ${this.alpha})`;
    ctx.shadowColor = this.color;
    ctx.shadowBlur = 15;
    ctx.fill();
    ctx.closePath();
  }
  update() {
    this.alpha += this.fade;
    if (this.alpha >= 1 || this.alpha <= 0) {
      this.fade *= -1;
    }
    this.draw();
  }
  hexToRgb(hex) {
    const bigint = parseInt(hex.slice(1), 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return `${r},${g},${b}`;
  }
}

function init() {
  const margin = 30;
  const count = 50;
  for (let i = 0; i < count; i++) {
    let side = Math.floor(Math.random() * 4);
    let x, y;
    if (side === 0) { // atas
      x = Math.random() * canvas.width;
      y = margin;
    } else if (side === 1) { // kanan
      x = canvas.width - margin;
      y = Math.random() * canvas.height;
    } else if (side === 2) { // bawah
      x = Math.random() * canvas.width;
      y = canvas.height - margin;
    } else { // kiri
      x = margin;
      y = Math.random() * canvas.height;
    }
    lamps.push(new Lamp(x, y));
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  lamps.forEach(l => l.update());
  requestAnimationFrame(animate);
}

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  lamps.length = 0;
  init();
});

init();
animate();