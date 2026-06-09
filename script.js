
// =========================
// 🍪 LOADER (SMOOTH FADE)
// =========================
window.addEventListener("load", function () {
    const loader = document.getElementById("loader");

    if (loader) {
        setTimeout(() => {
            loader.style.opacity = "0";
            loader.style.transition = "0.6s ease";

            setTimeout(() => {
                loader.style.display = "none";
            }, 600);

        }, 500);
    }
});

// =========================
// 💖 BUTTON CLICK EFFECT
// =========================
document.addEventListener("DOMContentLoaded", function () {

    const btn = document.querySelector(".btn");

    if (btn) {
        btn.addEventListener("click", function () {

            // small nice feedback instead of harsh alert
            alert("Thanks for visiting 💖");

        });
    }

});

// =========================
// ✨ SMOOTH SCROLL FIX (extra polish)
// =========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });

});