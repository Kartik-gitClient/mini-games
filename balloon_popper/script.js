// Simple Balloon Popper game
// Balloons rise from bottom to top; click to pop and gain points.

const gameArea = document.getElementById('game-area');
const scoreEl = document.getElementById('score');
let score = 0;
let balloonId = 0;

function createBalloon() {
    const balloon = document.createElement('div');
    balloon.className = 'balloon';
    const id = 'balloon-' + balloonId++;
    balloon.id = id;
    // Random horizontal position within game area
    const areaWidth = gameArea.clientWidth;
    const x = Math.random() * (areaWidth - 50); // balloon width
    balloon.style.left = x + 'px';
    // Set animation via JS (using requestAnimationFrame)
    let y = -100; // start below
    const speed = 1 + Math.random() * 2; // pixels per frame
    function step() {
        y += speed;
        balloon.style.bottom = y + 'px';
        // If balloon moves out of view, remove it
        if (y > gameArea.clientHeight + 100) {
            balloon.remove();
        } else {
            requestAnimationFrame(step);
        }
    }
    // Click to pop
    balloon.addEventListener('click', () => {
        score++;
        scoreEl.textContent = score;
        // Simple pop animation: shrink then remove
        balloon.style.transition = 'transform 0.2s, opacity 0.2s';
        balloon.style.transform = 'scale(0)';
        balloon.style.opacity = '0';
        setTimeout(() => balloon.remove(), 200);
    });
    gameArea.appendChild(balloon);
    requestAnimationFrame(step);
}

// Spawn balloons at intervals
setInterval(createBalloon, 800);

// Initial balloons
for (let i = 0; i < 3; i++) {
    setTimeout(createBalloon, i * 300);
}
