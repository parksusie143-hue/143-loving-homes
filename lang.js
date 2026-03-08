let currentLang = "en";

document.getElementById("langBtn").addEventListener("click", () => {
    currentLang = currentLang === "en" ? "ar" : "en";
    document.getElementById("langBtn").innerText = currentLang === "en" ? "AR" : "EN";

    // تغيير اتجاه الصفحة بالعربي
    document.body.style.direction = currentLang === "ar" ? "rtl" : "ltr";

    // تغيير كل النصوص
    document.querySelectorAll("[data-en]").forEach(el => {
        el.innerText = el.getAttribute(`data-${currentLang}`);
    });
});
document.addEventListener("DOMContentLoaded", function () {
    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    if (menuBtn && navLinks) {
        menuBtn.addEventListener("click", () => {
            navLinks.classList.toggle("open");
        });
    }
});

