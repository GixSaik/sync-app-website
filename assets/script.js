/* LOADING SCREEN */
window.addEventListener("load", () => {
    const loading = document.getElementById("loading-screen");
    if (loading) {
        loading.style.opacity = "0";
        setTimeout(() => loading.remove(), 400);
    }
});

/* OPEN & CLOSE MODALS */
function openModal(id) {
    document.getElementById(id).style.display = "flex";
}
function closeModal(id) {
    document.getElementById(id).style.display = "none";
}

/* VISUALIZER */
const canvas = document.getElementById("visualizer");
if (canvas) {
    const ctx = canvas.getContext("2d");

    function draw() {
        canvas.width = window.innerWidth;
        canvas.height = 140;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const barCount = 20;
        const barWidth = canvas.width / barCount;

        for (let i = 0; i < barCount; i++) {
            let barHeight = 20 + Math.random() * 50;
            let x = i * barWidth;

            ctx.fillStyle = "rgba(200, 130, 255, 0.35)";
            ctx.fillRect(x, canvas.height - barHeight, barWidth * 0.6, barHeight);
        }

        requestAnimationFrame(draw);
    }
    draw();
}

/* SCROLL ANIMATIONS */
document.addEventListener("DOMContentLoaded", () => {
    const elements = document.querySelectorAll(".scroll-anim");

    function animate() {
        elements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight - 60) {
                el.classList.add("visible");
            }
        });
    }

    window.addEventListener("scroll", animate);
    animate();
});

/* THEME */
function toggleTheme() {
    document.body.classList.toggle("light-mode");
}

/* MUSIC */
const bgMusic = new Audio("assets/music.mp3");
bgMusic.loop = true;
bgMusic.volume = 0.4;

function toggleMusic() {
    const btn = document.getElementById("musicBtn");
    if (!btn) return;

    if (bgMusic.paused) {
        bgMusic.play();
        btn.innerText = "🔊";
    } else {
        bgMusic.pause();
        btn.innerText = "🔇";
    }
}
