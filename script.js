// --- 1. BACKGROUND HEARTS ---
const heartContainer = document.getElementById('heart-bg');
const hearts = [];

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    heart.innerHTML = Math.random() > 0.6 ? '❤️' : (Math.random() > 0.5 ? '💖' : '🌸');

    // Position
    const startX = Math.random() * 100;
    const startY = Math.random() * 100;
    heart.style.left = startX + 'vw';
    heart.style.top = startY + 'vh';

    // Style
    const size = Math.random() * 1.5 + 0.8;
    heart.style.fontSize = size + 'rem';
    heart.style.opacity = Math.random() * 0.4 + 0.2;

    // Physics
    const speedX = (Math.random() - 0.5) * 0.05;
    const speedY = (Math.random() - 0.5) * 0.05;

    // Use a custom object instead of style props for smooth physics
    hearts.push({
        el: heart,
        x: startX,
        y: startY,
        vx: speedX,
        vy: speedY
    });
    heartContainer.appendChild(heart);
}

// Create initial hearts
for (let i = 0; i < 50; i++) createHeart();

// Animation Loop
function animateHearts() {
    hearts.forEach(h => {
        h.x += h.vx; h.y += h.vy;
        if (h.x < -5) h.x = 105; if (h.x > 105) h.x = -5;
        if (h.y < -5) h.y = 105; if (h.y > 105) h.y = -5;
        h.el.style.left = h.x + 'vw';
        h.el.style.top = h.y + 'vh';
    });
    requestAnimationFrame(animateHearts);
}
animateHearts();


// --- 2. TRANSITIONS & BLOOM ---
function triggerTransition(callback) {
    const overlay = document.getElementById('transition-overlay');
    overlay.classList.add('active'); // Start wipe effect logic if CSS allows

    // Floral Bloom Generation
    for (let i = 0; i < 60; i++) {
        const item = document.createElement('div');
        item.classList.add('bloom-heart');
        const shapes = ['💖', '❤️', '🌹', '🌸', '🌺', '🌷', '🌻', '💐'];
        item.innerHTML = shapes[Math.floor(Math.random() * shapes.length)];

        item.style.left = Math.random() * 100 + 'vw';
        item.style.top = Math.random() * 100 + 'vh';
        item.style.animationDelay = (Math.random() * 0.5) + 's';
        item.style.fontSize = (Math.random() * 3 + 2) + 'rem';

        overlay.appendChild(item);
    }

    // Expanding Heart Effect
    const bigHeart = document.createElement('div');
    bigHeart.classList.add('expanding-heart');
    bigHeart.innerHTML = '💗';
    overlay.appendChild(bigHeart);

    setTimeout(() => {
        // HIDE ALL PREVIOUS SECTIONS
        document.querySelectorAll('.container').forEach(c => {
            if (!c.classList.contains('hidden')) {
                c.classList.add('hidden');
                c.classList.remove('visible');
            }
        });

        if (callback) callback();

        // Cleanup
        setTimeout(() => {
            overlay.classList.remove('active');
            overlay.innerHTML = '';
        }, 500); // Shorter cleanup to prevent blocking
    }, 800);
}

function nextSection(current) {
    triggerTransition(() => {
        // Logic moved inside triggerTransition callback to ensure sync
        // Just show the next one
        const next = document.getElementById(`section-${current + 1}`);
        if (next) {
            next.classList.remove('hidden');
            next.classList.add('visible');
        }
    });
}


// --- 3. YES / NO BUTTONS ---
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');

// Runaway Logic
function runAway() {
    const btnRect = noBtn.getBoundingClientRect();
    const maxX = window.innerWidth - btnRect.width - 20;
    const maxY = window.innerHeight - btnRect.height - 20;

    noBtn.style.position = 'fixed'; // Fix position on first interaction
    noBtn.style.left = Math.random() * maxX + 'px';
    noBtn.style.top = Math.random() * maxY + 'px';
}
if (noBtn) {
    ['mouseover', 'click', 'touchstart'].forEach(evt =>
        noBtn.addEventListener(evt, (e) => { e.preventDefault(); runAway(); })
    );
}

// Yes Logic
if (yesBtn) {
    yesBtn.addEventListener('click', () => {
        launchConfetti();
        triggerTransition(() => {
            const success = document.getElementById('section-success');
            if (success) {
                success.classList.remove('hidden');
                success.classList.add('visible');
            }
        });
    });
}


// --- 4. ENVELOPE INTERACTION ---
function openEnvelope() {
    const container = document.querySelector('.envelope-container');
    const modal = document.getElementById('letter-modal');

    // 1. Open Envelope Animation
    container.classList.add('open');

    // 2. Show Letter Modal after delay
    setTimeout(() => {
        modal.classList.remove('hidden');
        // Trigger CSS fade in
        requestAnimationFrame(() => modal.classList.add('visible'));
    }, 800);
}


// --- 5. EXTRAS ---
// --- 5. EXTRAS ---
function launchConfetti() {
    // Simple confetti burst
    confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 } });
}

// Music Control
const audio = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-control');

function toggleMusic() {
    if (!audio.paused) {
        audio.pause();
        musicBtn.classList.remove('rolling');
    } else {
        audio.play().catch(e => console.error("Audio play blocked", e));
        musicBtn.classList.add('rolling');
    }
}

if (musicBtn && audio) {
    musicBtn.addEventListener('click', toggleMusic);

    // Try to auto-play on load
    audio.play().catch(e => {
        console.log("Autoplay blocked by browser policy", e);
        // Revert to paused state if blocked
        musicBtn.classList.remove('rolling');

        // Add one-time click listener to start music interaction
        document.body.addEventListener('click', () => {
            if (audio.paused) {
                audio.play().then(() => {
                    musicBtn.classList.add('rolling');
                });
            }
        }, { once: true });
    });
}
