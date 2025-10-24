class Player {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = 30;
    this.color = "dodgerblue";
    this.speed = 4;
    this.hp = 100;
    this.bullets = [];
  }

  move(keys) {
    if (keys["ArrowUp"]) this.y -= this.speed;
    if (keys["ArrowDown"]) this.y += this.speed;
    if (keys["ArrowLeft"]) this.x -= this.speed;
    if (keys["ArrowRight"]) this.x += this.speed;
  }

  shoot(targetX, targetY) {
    const angle = Math.atan2(targetY - this.y, targetX - this.x);
    this.bullets.push({
      x: this.x,
      y: this.y,
      dx: Math.cos(angle) * 7,
      dy: Math.sin(angle) * 7,
    });
  }

  updateBullets(ctx, enemies) {
    this.bullets.forEach((b, i) => {
      b.x += b.dx;
      b.y += b.dy;
      ctx.fillStyle = "yellow";
      ctx.beginPath();
      ctx.arc(b.x, b.y, 5, 0, Math.PI * 2);
      ctx.fill();

      enemies.forEach((enemy) => {
        if (
          Math.abs(b.x - enemy.x) < enemy.size &&
          Math.abs(b.y - enemy.y) < enemy.size
        ) {
          enemy.hp -= 10;
          this.bullets.splice(i, 1);
        }
      });
    });
  }

  draw(ctx) {
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x - this.size / 2, this.y - this.size / 2, this.size, this.size);
  }
}
