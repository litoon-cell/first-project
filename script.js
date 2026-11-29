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

        themeToggle.textContent =
            document.body.classList.contains("light-mode") ? "🌙" : "☀️";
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

