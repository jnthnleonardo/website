document.addEventListener("DOMContentLoaded", function() {
    var isMobile = window.innerWidth <= 768 && /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (isMobile && !window.location.pathname.includes("/mobile-home")) {
        window.location.href = "/mobile-home";
    }
});
