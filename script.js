// ============================
// 1. MOBILE NAVIGATION
// ============================

// Mengambil tombol hamburger (sesuai id="menuToggle" di HTML)
const menuToggle = document.getElementById("menuToggle");

// Mengambil daftar navigasi
const navMenu = document.querySelector(".nav-menu");

// Pastikan elemennya ada sebelum menjalankan script
if (menuToggle && navMenu) {

    // Ketika tombol hamburger diklik
    menuToggle.addEventListener("click", function () {
        // Menambahkan atau menghapus class active
        navMenu.classList.toggle("active");

        // Memperbarui status aksesibilitas tombol
        const isOpen = navMenu.classList.contains("active");
        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    // Menutup menu setelah salah satu link diklik
    const navLinks = document.querySelectorAll(".nav-menu a");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navMenu.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

const themeToggle = document.getElementById('themeToggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
    // Menambah atau menghapus class 'light-mode' pada <body>
    body.classList.toggle('light-mode');

    // Mengganti ikon matahari (☀) menjadi bulan (☾) dan sebaliknya
    if (body.classList.contains('light-mode')) {
        themeToggle.textContent = '☾';
    } else {
        themeToggle.textContent = '☀';
    }
});
