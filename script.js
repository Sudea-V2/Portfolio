/* =====================
   EXPERIENCE TIMER
===================== */
const startDate = new Date('2025-07-07');
const timerEl = document.getElementById('timer');

function updateTimer() {
    if (!timerEl) return;
    const now = new Date();
    const diff = now - startDate;
    const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365));
    const months = Math.floor((diff % (1000 * 60 * 60 * 24 * 365)) / (1000 * 60 * 60 * 24 * 30));
    timerEl.textContent = `${years} year(s) ${months} month(s)`;
}

updateTimer();
setInterval(updateTimer, 1000 * 60 * 60 * 24);

/* =====================
   FADE-IN ON SCROLL
===================== */
const faders = document.querySelectorAll('.fade-in');

const appearOnScroll = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        });
    },
    { threshold: 0.1 }
);

faders.forEach(fader => appearOnScroll.observe(fader));

/* =====================
   3D MODEL SHOWCASE + POPUP
===================== */
const folders = document.querySelectorAll('.folder-box');
const popupModal = document.getElementById('folder-modal');
const popupClose = document.querySelector('.popup-close');
const popupContent = document.querySelector('.popup-content');

// Videos per folder
const folderData = {
    props: ['Lantern vid.mp4'],
    creatures: ['placeholder3.mp4'],
    structures: ['placeholder4.mp4'],
    environment: ['placeholder5.mp4']
};

// Hover preview
folders.forEach(folder => {
    const img = folder.querySelector('img');
    const video = folder.querySelector('video');

    folder.addEventListener('mouseenter', () => {
        if (!video) return;
        img.style.opacity = '0';
        video.style.display = 'block';
        video.play();
    });

    folder.addEventListener('mouseleave', () => {
        if (!video) return;
        video.pause();
        video.currentTime = 0;
        video.style.display = 'none';
        img.style.opacity = '1';
    });

    // Click → open popup
    folder.addEventListener('click', () => {
        const key = folder.dataset.folder;
        const videos = folderData[key];

        popupContent.innerHTML = '';

        if (!videos || videos.length === 0) {
            popupContent.innerHTML = `<p style="color:#777;text-align:center;width:100%;">No videos yet</p>`;
        } else {
            videos.forEach(src => {
                const vid = document.createElement('video');
                vid.src = src;
                vid.loop = true;
                vid.muted = true;
                vid.autoplay = true;
                vid.playsInline = true;
                vid.style.width = '100%';
                vid.style.maxWidth = '900px';
                vid.style.margin = '0 auto';
                popupContent.appendChild(vid);
            });
        }

        popupModal.classList.remove('hidden');
    });
});

// Close popup
popupClose.addEventListener('click', () => {
    popupModal.classList.add('hidden');
    popupContent.querySelectorAll('video').forEach(v => {
        v.pause();
        v.currentTime = 0;
    });
});

/* =====================
   FULLSCREEN VIDEO
===================== */
const fullscreenModal = document.getElementById('video-fullscreen');
const fullscreenVideo = document.getElementById('fullscreen-video');
const fullscreenClose = document.querySelector('.video-fullscreen-close');

// Click popup video → fullscreen
popupContent.addEventListener('click', (e) => {
    if (e.target.tagName !== 'VIDEO') return;

    fullscreenVideo.src = e.target.src;
    fullscreenVideo.currentTime = 0;
    fullscreenVideo.play();

    fullscreenModal.classList.remove('hidden');
});

// Close fullscreen
fullscreenClose.addEventListener('click', closeFullscreen);
fullscreenModal.addEventListener('click', (e) => {
    if (e.target === fullscreenModal) closeFullscreen();
});

function closeFullscreen() {
    fullscreenModal.classList.add('hidden');
    fullscreenVideo.pause();
    fullscreenVideo.src = '';
}

/* =====================
   DYNAMIC STAR RATINGS
===================== */
document.querySelectorAll('.review-card').forEach(card => {
    const starsContainer = card.querySelector('.stars');
    const rating = parseInt(starsContainer.dataset.rating);
    starsContainer.innerHTML = '';
    for (let i = 1; i <= 5; i++) {
        const star = document.createElement('span');
        star.textContent = '★';
        star.style.color = i <= rating ? '#FFD700' : '#555';
        starsContainer.appendChild(star);
    }
});

/* =====================
   REVIEWS SMOOTH SCROLL DUPLICATION
===================== */
const track = document.querySelector('.reviews-track');
track.innerHTML += track.innerHTML.cloneNode(true).outerHTML;
