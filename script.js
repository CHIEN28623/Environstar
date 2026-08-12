const $ = (s, p=document) => p.querySelector(s);
const $$ = (s, p=document) => [...p.querySelectorAll(s)];

const header = $("#header");
const navMenu = $("#navMenu");
const hamburger = $("#hamburger");
const backTop = $("#backTop");

hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("open");
    document.body.classList.toggle("menu-open");
    hamburger.textContent = navMenu.classList.contains("open") ? "×" : "☰";
});

$$(".nav-menu a").forEach(a => a.addEventListener("click", () => {
    navMenu.classList.remove("open");
    document.body.classList.remove("menu-open");
    hamburger.textContent = "☰";
}));

window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 20);
    backTop.classList.toggle("show", window.scrollY > 500);
});

backTop.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));

/* Hero slider */
const slides = $$(".hero-slide");
const dots = $$("#heroDots button");
let currentSlide = 0;
let sliderTimer;

function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("active", i === currentSlide));
    dots.forEach((dot, i) => dot.classList.toggle("active", i === currentSlide));
}
function nextSlide() { showSlide(currentSlide + 1); }
function prevSlide() { showSlide(currentSlide - 1); }
$("#nextSlide").addEventListener("click", () => { nextSlide(); resetTimer(); });
$("#prevSlide").addEventListener("click", () => { prevSlide(); resetTimer(); });
dots.forEach((dot, i) => dot.addEventListener("click", () => { showSlide(i); resetTimer(); }));
function resetTimer() {
    clearInterval(sliderTimer);
    sliderTimer = setInterval(nextSlide, 6000);
}
resetTimer();

/* Counter */
let counted = false;
function animateCounter(el, target) {
    const duration = 1400;
    const start = performance.now();
    function frame(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.floor(target * eased);
        el.textContent = value.toLocaleString("vi-VN") + "+";
        if (progress < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
}
const statsWrap = $(".stats-wrap");
const counterObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !counted) {
        counted = true;
        $$("[data-count]").forEach(el => animateCounter(el, Number(el.dataset.count)));
        counterObserver.disconnect();
    }
}, {threshold:.25});
counterObserver.observe(statsWrap);

/* Reveal animation */
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, {threshold:.12});
$$(".reveal").forEach(el => revealObserver.observe(el));

/* Active navigation */
const sections = $$("main section[id]");
const navLinks = $$(".nav-menu a");
const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => link.classList.toggle(
                "active", link.getAttribute("href") === "#" + entry.target.id
            ));
        }
    });
}, {rootMargin:"-35% 0px -55% 0px"});
sections.forEach(section => navObserver.observe(section));

/* Video modal */
const modal = $("#videoModal");
function openModal() {
    modal.classList.add("show");
    document.body.classList.add("menu-open");
}
function closeModal() {
    modal.classList.remove("show");
    document.body.classList.remove("menu-open");
}
$("#videoBtn").addEventListener("click", openModal);
$("#videoBtn2").addEventListener("click", openModal);
$("#modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

/* Contact form demo */
$("#contactForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = e.target.name.value.trim();
    alert(`Cảm ơn ${name || "bạn"}! Thông tin liên hệ đã được ghi nhận.`);
    e.target.reset();
});

/* Language button demo */
$("#langBtn").addEventListener("click", () => {
    alert("Demo ngôn ngữ: có thể tích hợp VI / EN / 中文 sau khi kết nối backend.");
});
