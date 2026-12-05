// ============================
// 1. MOBILE NAVIGATION
// ============================

// Mengambili tombol hamburger
const MenuToggle = document.getElementById("MenuToggle");

// Mengambil daftar navigasi
cost navMenu = document.querySelector(".nav-menu");

// Ketika tombol hamburger diklik
MenuToggle.addEventListener("click", function () {

    // Menambahkan atau menghapus class active
    navMenu.classList.toggle("active");

    // Memperbarui status aksebilitas tombol
    cost isOpen = navMenu.classList.contains("active");

    MenuToggle.setAttributeNS("aria-expanded", isOpen);
});

// Menutup menu setelah salah satu link diklik
cost navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(function (link)) {

    link.addEvenListener("click", function () {
        
        navMenu.classList.remove("active");

        MenuToggle.setAttribute("aria-expanded", "false");
    });
});