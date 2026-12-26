/* =====================================
   main.js
   Interactive Project Category Filtering
   & Smooth Navigation Enhancements
===================================== */

document.addEventListener("DOMContentLoaded", () => {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll("[data-category]");

    if (filterButtons.length && projectCards.length) {
        filterButtons.forEach((btn) => {
            btn.addEventListener("click", () => {
                const target = btn.getAttribute("data-filter");
                filterButtons.forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");

                projectCards.forEach((card) => {
                    const cat = card.getAttribute("data-category");
                    const show = target === "all" || cat === target;
                    card.style.display = show ? "flex" : "none";
                });
            });
        });
    }
});
