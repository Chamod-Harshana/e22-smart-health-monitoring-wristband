
// Mobile navigation menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    const icon = menuToggle.querySelector("i");

    if (navLinks.classList.contains("active")) {
        icon.setAttribute("data-lucide", "x");
    } else {
        icon.setAttribute("data-lucide", "menu");
    }

    if (window.lucide) {
        lucide.createIcons();
    }
});

// Close menu after clicking a navigation link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");

        const icon = menuToggle.querySelector("i");
        icon.setAttribute("data-lucide", "menu");

        if (window.lucide) {
            lucide.createIcons();
        }
    });
});

// Reveal sections when scrolling
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

document.querySelectorAll(
    ".section-heading, .feature-card, .architecture-card, .team-card, .technology-item"
).forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
});

// Initialize icons when the optional CDN library is available
if (window.lucide) {
    lucide.createIcons();
}
