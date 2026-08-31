
/* =========================
   MOBILE MENU
========================= */
const open = document.querySelector(".btn-menu");
const close = document.querySelector(".close");
const menu = document.querySelector(".panel-mobile");
const overlay = document.querySelector(".overlay");


// باز کردن منو
open.addEventListener("click", function () {
    menu.classList.add("open-menu");
    overlay.classList.add("active");
});


// تابع بستن منو
function closeMenu() {
    menu.classList.remove("open-menu");
    overlay.classList.remove("active");
}


// بستن با دکمه ضربدر
close.addEventListener("click", function () {
    closeMenu();
});


// بستن با کلیک روی Overlay
overlay.addEventListener("click", function () {
    closeMenu();
});


// بستن منو بعد از کلیک روی لینک‌ها
const menuLinks = menu.querySelectorAll("a");

menuLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        closeMenu();
    });
});

/* =========================
   COPY TEXT
========================= */

function copyText(text, message) {
    navigator.clipboard.writeText(text);

    const toast = document.getElementById("copy-toast");

    toast.textContent = "✅ " + message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);
}


/* =========================
   TIMELINE
========================= */

const aboutSection = document.querySelector(".timeline-wrapper");
const progress = document.querySelector(".timeline-progress");
const glow = document.querySelector(".timeline-glow");
const items = document.querySelectorAll(".timeline-item");

function updateTimeline() {
    const rect = aboutSection.getBoundingClientRect();
    const start = window.innerHeight * 0.8;
    const end = rect.height;

    let percent = (start - rect.top) / end;

    percent = Math.max(0, Math.min(percent, 1));

    progress.style.height = `${percent * 100}%`;
    glow.style.top = `${percent * 100}%`;

    items.forEach(item => {
        if (item.getBoundingClientRect().top < window.innerHeight - 120) {
            item.classList.add("show2");
        }
    });
}

window.addEventListener("scroll", updateTimeline);

updateTimeline();


/* =========================
   CIRCUIT BACKGROUND
========================= */

const circuitContainer = document.querySelector(".circuit-lines");

const gridSize = 45;
const totalLines = 55;

const colors = [
    "#51dcff5e",
    "#ed62ff5e"
];

for (let i = 0; i < totalLines; i++) {
    const line = document.createElement("span");
    const horizontal = Math.random() > 0.5;

    line.classList.add("circuit-line");

    // رنگ تصادفی آبی یا صورتی
    line.style.color =
        colors[Math.floor(Math.random() * colors.length)];

    if (horizontal) {
        line.classList.add("horizontal");

        // فقط روی خطوط گرید
        line.style.top =
            Math.floor(
                Math.random() *
                (window.innerHeight / gridSize)
            ) *
            gridSize +
            "px";

        line.style.left = "-200px";

        line.style.width =
            (Math.floor(Math.random() * 3) + 1) *
            gridSize +
            "px";
    } else {
        line.classList.add("vertical");

        line.style.left =
            Math.floor(
                Math.random() *
                (window.innerWidth / gridSize)
            ) *
            gridSize +
            "px";

        line.style.top = "-200px";

        line.style.height =
            (Math.floor(Math.random() * 3) + 1) *
            gridSize +
            "px";
    }

    // سرعت آهسته تر
    line.style.animationDuration =
        Math.random() * 20 + 20 + "s";

    // شروع های متفاوت
    line.style.animationDelay =
        -(Math.random() * 30) + "s";

    circuitContainer.appendChild(line);
}


/* =========================
   PRELOADER
========================= */

window.addEventListener("load", () => {
    const loader = document.querySelector(".preloader");

    setTimeout(() => {
        loader.classList.add("hide");
    }, 900);
});


/* =========================
   REVEAL ANIMATION
========================= */

const revealItems = document.querySelectorAll(".reveal-item");

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                revealObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);

revealItems.forEach(item => {
    revealObserver.observe(item);
});


/* =========================
   WELCOME MESSAGE
========================= */

window.addEventListener("load", () => {
    const message = document.getElementById("welcomeMessage");
    const closeBtn = document.getElementById("closeWelcome");

    // نمایش پیام بعد از نیم ثانیه
    setTimeout(() => {
        message.classList.add("show");
    }, 500);

    // بسته شدن خودکار بعد از ۲ ثانیه
    setTimeout(() => {
        message.classList.remove("show");
    }, 3500);

    // بسته شدن با ضربدر
    closeBtn.addEventListener("click", () => {
        message.classList.remove("show");
    });
});


/* =========================
   CUSTOM CURSOR
========================= */

const cursor = document.querySelector(".custom-cursor");

let mouseX = 0;
let mouseY = 0;

let cursorX = 0;
let cursorY = 0;

let firstMove = true;


/* =========================
   MOUSE POSITION
========================= */

document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (firstMove) {
        cursorX = mouseX;
        cursorY = mouseY;

        firstMove = false;

        cursor.style.opacity = "1";
    }

    mouseGlow.style.opacity = "1";
});


/* =========================
   SMOOTH CURSOR MOVEMENT
========================= */

function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.22;
    cursorY += (mouseY - cursorY) * 0.22;

    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;

    requestAnimationFrame(animateCursor);
}

animateCursor();


/* =========================
   CURSOR HOVER ELEMENTS
========================= */

const hoverElements = document.querySelectorAll(
    "a, button, .project-card, .skill-card"
);

hoverElements.forEach(element => {
    element.addEventListener("mouseenter", () => {
        cursor.classList.add("hover");
    });

    element.addEventListener("mouseleave", () => {
        cursor.classList.remove("hover");
    });
});


/* =========================
   CURSOR CLICK
========================= */

document.addEventListener("mousedown", () => {
    cursor.classList.add("click");
});

document.addEventListener("mouseup", () => {
    cursor.classList.remove("click");
});


/* =========================
   MOUSE LEAVE
========================= */

document.addEventListener("mouseleave", () => {
    cursor.style.opacity = "0";
});

document.addEventListener("mouseenter", () => {
    if (!firstMove) {
        cursor.style.opacity = "1";
    }
});


/* =========================
   MOUSE GLOW
========================= */

const mouseGlow = document.querySelector(".mouse-glow");

let glowX = 0;
let glowY = 0;


/* =========================
   SMOOTH GLOW MOVEMENT
========================= */

function animateGlow() {
    glowX += (mouseX - glowX) * 0.10;
    glowY += (mouseY - glowY) * 0.08;

    mouseGlow.style.left = `${glowX}px`;
    mouseGlow.style.top = `${glowY}px`;

    requestAnimationFrame(animateGlow);
}

animateGlow();
