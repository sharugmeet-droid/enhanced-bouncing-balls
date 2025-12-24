const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth - 20;
canvas.height = window.innerHeight - 100;

class Ball {
  constructor(x, y, dx, dy, radius, color) {
    this.x = x;
    this.y = y;
    this.dx = dx;
    this.dy = dy;
    this.radius = radius;
    this.color = color;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI*2);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.closePath();
  }

  update() {
    if (this.x + this.radius > canvas.width || this.x - this.radius < 0) {
      this.dx = -this.dx;
    }

    if (this.y + this.radius > canvas.height || this.y - this.radius < 0) {
      this.dy = -this.dy;
    }

    this.x += this.dx;
    this.y += this.dy;

    this.draw();
  }
}

const colors = ['#f87171','#34d399','#60a5fa','#facc15','#f472b6'];
const balls = [];

function random(min, max) {
  return Math.random() * (max - min) + min;
}

// Initial balls
for (let i = 0; i < 5; i++) {
  balls.push(new Ball(random(50, canvas.width-50), random(50, canvas.height-50), random(-3,3), random(-3,3), random(20,40), colors[Math.floor(random(0, colors.length))]));
}

function animate() {
  ctx.fillStyle = 'rgba(17,17,17,0.3)';
  ctx.fillRect(0,0,canvas.width, canvas.height);

  balls.forEach(ball => ball.update());

  requestAnimationFrame(animate);
}

animate();

// Add new ball dynamically
document.getElementById('addBall').addEventListener('click', () => {
  balls.push(new Ball(random(50, canvas.width-50), random(50, canvas.height-50), random(-3,3), random(-3,3), random(20,40), colors[Math.floor(random(0, colors.length))]));
});
