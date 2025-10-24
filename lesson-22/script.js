const square = document.getElementById('square');
let step = 0;
const path = [
  { dx: 1, dy: 0 },   // ➡️
  { dx: -1, dy: 1 },  // ↙️
  { dx: 1, dy: 0 },   // ➡️
  { dx: -1, dy: -1 }, // ↖️
];

let posX = 0;
let posY = 0;

function move() {
  const dir = path[step % path.length];
  posX += dir.dx * 2;
  posY += dir.dy * 2;


  posX = Math.max(0, Math.min(270, posX));
  posY = Math.max(0, Math.min(270, posY));

  square.style.left = posX + 'px';
  square.style.top = posY + 'px';


  if ((dir.dx > 0 && posX >= 270) || 
      (dir.dx < 0 && posX <= 0 && dir.dy === 1) || 
      (dir.dy < 0 && posY <= 0)) {
    step++;
  }

  requestAnimationFrame(move);
}

move();
