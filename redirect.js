document.addEventListener("DOMContentLoaded", function () {
    // ====== PENGATURAN ======
    var mobilePage = "/mobile-home"; // Ganti dengan slug / URL halaman mobile kamu
    var maxWidth = 768; // Lebar maksimum layar yang dianggap mobile (px)
    var bypassKey = "desktop=1"; // Query parameter untuk bypass redirect
    // ========================

    // Cek apakah user ingin bypass ke versi desktop
    if (window.location.search.includes(bypassKey)) {
        sessionStorage.setItem("bypassMobile", "true");
    }

    // Jika user sudah bypass sebelumnya, hentikan script
    if (sessionStorage.getItem("bypassMobile") === "true") {
        return;
    }

    // Cek apakah device mobile
    var isMobile = window.innerWidth <= maxWidth && /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    // Redirect jika mobile dan bukan halaman mobile
    if (isMobile && !window.location.pathname.includes(mobilePage)) {
        window.location.href = mobilePage;
    }
});
