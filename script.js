// --- 1. FITUR MENU UTAMA (LANDING SCREEN) ---
const landingMenu = document.getElementById('landingMenu');
const portfolioContent = document.getElementById('portfolioContent');
const startBtn = document.getElementById('startBtn');
const startMusicBtn = document.getElementById('startMusicBtn');
const bgmAudio = document.getElementById('bgmAudio');
const musicToggleBtn = document.getElementById('musicToggleBtn');

function enterPortfolio(playMusic = false) {
    playPixelBeep(700);
    landingMenu.style.display = 'none'; // Sembunyikan menu utama
    portfolioContent.classList.remove('portfolio-hidden');
    portfolioContent.classList.add('portfolio-visible');

    if (playMusic && bgmAudio) {
        bgmAudio.play().catch(e => console.log("Audio autoplay dibatasi browser"));
        musicToggleBtn.textContent = "PAUSE MUSIC ⏸";
        musicToggleBtn.style.backgroundColor = "#A8E6CF";
    }
}

startBtn.addEventListener('click', () => enterPortfolio(false));
startMusicBtn.addEventListener('click', () => enterPortfolio(true));


// --- 2. EFEK SUARA BEEP 8-BIT ---
function playPixelBeep(freq = 520) {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.type = 'square';
    oscillator.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.1);
}

// --- 3. GANTI WARNA TEMA HERO BOX ---
const themeColors = {
    blue: '#89CFF0',
    purple: '#BDB2FF',
    pink: '#FFADAD',
    green: '#A8E6CF',
    gold: '#FFD6A5'
};

const themeButtons = document.querySelectorAll('.theme-btn');
const heroBox = document.getElementById('heroBox');

themeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const selectedTheme = btn.getAttribute('data-theme');
        heroBox.style.backgroundColor = themeColors[selectedTheme];
        playPixelBeep(660);
    });
});

// --- 4. MODAL DETAIL PROYEK & MEMBER PPG ---
const modal = document.getElementById('projectModal');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalTech = document.getElementById('modalTech');
const closeModal = document.getElementById('closeModal');
const detailButtons = document.querySelectorAll('.detail-btn');

detailButtons.forEach(button => {
    button.addEventListener('click', () => {
        modalTitle.textContent = button.getAttribute('data-title');
        modalDesc.textContent = button.getAttribute('data-desc');
        modalTech.textContent = button.getAttribute('data-tech');
        modal.classList.add('active');
        playPixelBeep(580);
    });
});

closeModal.addEventListener('click', () => {
    modal.classList.remove('active');
    playPixelBeep(400);
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
});

// --- 5. KONTROL PEMUTAR MUSIK BGM ---
if (musicToggleBtn && bgmAudio) {
    musicToggleBtn.addEventListener('click', () => {
        if (bgmAudio.paused) {
            bgmAudio.play();
            musicToggleBtn.textContent = "PAUSE MUSIC ⏸";
            musicToggleBtn.style.backgroundColor = "#A8E6CF";
        } else {
            bgmAudio.pause();
            musicToggleBtn.textContent = "PLAY MUSIC 🎶";
            musicToggleBtn.style.backgroundColor = "#FFADAD";
        }
        playPixelBeep(700);
    });
}
// --- 6. FITUR FILTER PROJECT ---
const filterButtons = document.querySelectorAll('.filter-btn');
const projectItems = document.querySelectorAll('.project-item');

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        playPixelBeep(600);
        const filter = btn.getAttribute('data-filter');

        projectItems.forEach(item => {
            if (filter === 'all' || item.getAttribute('data-category') === filter) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// --- 7. SIMULASI KIRIM PESAN CONTACT ---
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        playPixelBeep(800);
        alert("Terima kasih! Pesanmu berhasil terkirim ke Dani Priyanto.");
        contactForm.reset();
    });
}
