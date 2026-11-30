function showMessage() {
    alert("Welcome to Litoon's Tech Journey! 🚀");
}/* Typing Animation */
const typingText = document.getElementById("typing-text");
const words = ["Future Web Developer", "Tech Explorer", "Creative Learner"];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];

    typingText.textContent = deleting
        ? currentWord.substring(0, charIndex--)
        : currentWord.substring(0, charIndex++);

    if (!deleting && charIndex > currentWord.length) {
        deleting = true;
        setTimeout(typeEffect, 1200);
        return;
    }

    if (deleting && charIndex < 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        charIndex = 0;
    }

    setTimeout(typeEffect, deleting ? 50 : 100);
}

if (typingText) {
    typeEffect();
}

/* Scroll Reveal Animation */
const sections = document.querySelectorAll(".section");

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    sections.forEach((section) => {
        section.classList.add("reveal-ready");
        observer.observe(section);
    });
}


/* Back To Top Function */
const backToTop = document.getElementById("backToTop");

if (backToTop) {
    window.addEventListener("scroll", () => {
        backToTop.style.display =
            window.scrollY > 300 ? "block" : "none";
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


/* Dark and Light Mode Toggle */
const themeToggle = document.getElementById("themeToggle");
if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");

        const isLight = document.body.classList.contains("light-mode");

        themeToggle.textContent = isLight ? "🌙" : "☀️";

        localStorage.setItem(
            "portfolio-theme",
            isLight ? "light" : "dark"
        );
    });
}


/* Contact Form */
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        formMessage.textContent = "Thank you! Your message has been received.";
        formMessage.style.color = "#38bdf8";

        contactForm.reset();
    });
}
/* First Visit Theme Selection */
const savedTheme = localStorage.getItem("portfolio-theme");
const themeWelcome = document.getElementById("themeWelcome");

function setPortfolioTheme(theme) {
    const isLight = theme === "light";
    document.body.classList.toggle("light-mode", isLight);
    if (themeToggle) {
        themeToggle.textContent = isLight ? "🌙" : "☀️";
    }
    localStorage.setItem("portfolio-theme", theme);
    if (themeWelcome) themeWelcome.classList.remove("show");
}

if (savedTheme === "light" || savedTheme === "dark") {
    setPortfolioTheme(savedTheme);
} else if (themeWelcome) {
    themeWelcome.classList.add("show");
}

document.getElementById("chooseDark")?.addEventListener("click", () => {
    setPortfolioTheme("dark");
});

document.getElementById("chooseLight")?.addEventListener("click", () => {
    setPortfolioTheme("light");
});/* Active Navbar Link */
const navLinks = document.querySelectorAll(".nav-links a");
const pageSections = document.querySelectorAll("main[id], section[id]");

window.addEventListener("scroll", () => {
    let currentSection = "";

    pageSections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 150) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + currentSection
        );
    });
});

/* Mobile Menu Toggle */
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.querySelector(".nav-links");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("menu-open");
    });
}


/* Close Mobile Menu After Clicking a Link */
navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("menu-open");
    });
});


/* Hide Page Loader */
window.addEventListener("load", () => {
    setTimeout(() => {
        const pageLoader = document.getElementById("pageLoader");

        if (pageLoader) {
            pageLoader.classList.add("hidden");

            setTimeout(() => {
                pageLoader.style.display = "none";
            }, 500);
        }
    }, 2000);
});
