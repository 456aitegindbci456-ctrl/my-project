const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const keys = {};
let player = new Player(400, 300);
let enemies = [];

for (let i = 0; i < 5; i++) {
  enemies.push(new Enemy(getRandomInt(0, 800), getRandomInt(0, 600)));
}

document.addEventListener("keydown", (e) => {
  keys[e.key] = true;
});
document.addEventListener("keyup", (e) => {
  keys[e.key] = false;
});
canvas.addEventListener("click", (e) => {
  const rect = canvas.getBoundingClientRect();
  const mx = e.clientX - rect.left;
  const my = e.clientY - rect.top;
  player.shoot(mx, my);
});

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  player.move(keys);
  player.draw(ctx);
  player.updateBullets(ctx, enemies);

  enemies = enemies.filter(e => e.hp > 0);
  enemies.forEach((enemy) => {
    enemy.update(player);
    enemy.draw(ctx);
  });

  requestAnimationFrame(gameLoop);
}

gameLoop();
