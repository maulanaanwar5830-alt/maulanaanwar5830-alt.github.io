// ============================
// 1. MOBILE NAVIGATION
// ============================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.querySelector(".nav-menu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {
        navMenu.classList.toggle("active");

        const isOpen = navMenu.classList.contains("active");
        menuToggle.setAttribute("aria-expanded", isOpen);

        // Ganti ikon hamburger (☰) jadi silang (✕) saat menu terbuka
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    // Menutup menu setelah salah satu link diklik
    const navLinks = document.querySelectorAll(".nav-menu a");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navMenu.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        });
    });
}

// ============================
// 2. DARK / LIGHT MODE
// ============================

const themeToggle = document.getElementById("themeToggle");
const body = document.body;

// Terapkan tema yang tersimpan dari kunjungan sebelumnya
const savedTheme = localStorage.getItem("manwar-theme");
if (savedTheme === "light") {
    body.classList.add("light-mode");
    if (themeToggle) themeToggle.textContent = "☾";
}

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        body.classList.toggle("light-mode");

        const isLight = body.classList.contains("light-mode");
        themeToggle.textContent = isLight ? "☾" : "☀";

        localStorage.setItem("manwar-theme", isLight ? "light" : "dark");
    });
}

// ============================
// 3. JAM LIVE SESUAI DEVICE PENGUNJUNG
// ============================

const liveClock = document.getElementById("liveClock");

function updateClock() {
    if (!liveClock) return;

    // new Date() otomatis pakai jam & zona waktu dari device si pengunjung,
    // bukan dari server atau jam Manwar sendiri.
    const now = new Date();

    liveClock.textContent = now.toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
    });
}

if (liveClock) {
    updateClock();
    setInterval(updateClock, 1000);
}

// ============================
// 4. TAHUN FOOTER OTOMATIS
// ============================

const yearEl = document.getElementById("year");
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}
