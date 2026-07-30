// ======================================
// CUSTOM CURSOR
// ======================================

const cursor = document.getElementById("cursor");
const cursorTrail = document.getElementById("cursorTrail");

let mouseX = 0;
let mouseY = 0;
let trailX = 0;
let trailY = 0;

if (cursor && cursorTrail) {
  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    cursor.style.left = mouseX + "px";
    cursor.style.top = mouseY + "px";
  });

  function animateTrail() {
    trailX += (mouseX - trailX) * 0.12;
    trailY += (mouseY - trailY) * 0.12;

    cursorTrail.style.left = trailX + "px";
    cursorTrail.style.top = trailY + "px";

    requestAnimationFrame(animateTrail);
  }

  animateTrail();
}

// ======================================
// DARK MODE
// ======================================

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
  const icon = themeToggle.querySelector(".icon");

  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    icon.textContent = "☼";
  }

  themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
      localStorage.setItem("theme", "dark");
      icon.textContent = "☼";
    } else {
      localStorage.setItem("theme", "light");
      icon.textContent = "☾";
    }

  });
}

// ======================================
// NAVBAR SCROLL EFFECT
// ======================================

const nav = document.getElementById("nav");

if (nav) {

  window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
      nav.classList.add("scrolled");
    } else {
      nav.classList.remove("scrolled");
    }

  });

}

// ======================================
// MOBILE NAVIGATION
// ======================================

const navToggle = document.getElementById("navToggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {

  navToggle.addEventListener("click", () => {

    navLinks.classList.toggle("open");

    const bars = navToggle.querySelectorAll("span");

    if (navLinks.classList.contains("open")) {

      bars[0].style.transform = "translateY(7px) rotate(45deg)";
      bars[1].style.opacity = "0";
      bars[2].style.transform = "translateY(-7px) rotate(-45deg)";

    } else {

      bars[0].style.transform = "";
      bars[1].style.opacity = "";
      bars[2].style.transform = "";

    }

  });

  document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

      navLinks.classList.remove("open");

      const bars = navToggle.querySelectorAll("span");

      bars[0].style.transform = "";
      bars[1].style.opacity = "";
      bars[2].style.transform = "";

    });

  });

}

// ======================================
// SCROLL REVEAL
// ======================================

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(

(entries) => {

entries.forEach(entry => {

if (entry.isIntersecting) {

entry.target.classList.add("visible");

revealObserver.unobserve(entry.target);

}

});

},

{

threshold: 0.15

}

);

revealElements.forEach(el => revealObserver.observe(el));

// ======================================
// ACTIVE NAV LINK
// ======================================

const sections = document.querySelectorAll("section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");

const activeSectionObserver = new IntersectionObserver(

(entries) => {

entries.forEach(entry => {

if (entry.isIntersecting) {

navAnchors.forEach(link => {

link.style.color = "";

if (link.getAttribute("href") === "#" + entry.target.id) {

link.style.color = "var(--accent)";

}

});

}

});

},

{

threshold: 0.5

}

);

sections.forEach(section => activeSectionObserver.observe(section));

// ======================================
// HERO STATS COUNT-UP
// ======================================

function countUp(element, target, suffix = "") {

let count = 0;

const increment = target / 40;

const timer = setInterval(() => {

count += increment;

if (count >= target) {

count = target;

clearInterval(timer);

}

element.textContent = Math.floor(count) + suffix;

}, 30);

}

const statsContainer = document.querySelector(".hero-stats");

if (statsContainer) {

const statsObserver = new IntersectionObserver(

(entries) => {

entries.forEach(entry => {

if (entry.isIntersecting) {

const numbers = entry.target.querySelectorAll(".stat-num");

numbers.forEach(num => {

const raw = num.textContent.trim();

const plus = raw.endsWith("+");

const value = parseFloat(raw);

if (!isNaN(value)) {

countUp(num, value, plus ? "+" : "");

}

});

statsObserver.unobserve(entry.target);

}

});

},

{

threshold: 0.5

}

);

statsObserver.observe(statsContainer);

}

// ======================================
// PROJECT CARD TILT
// ======================================

document.querySelectorAll(".project-card").forEach(card => {

card.addEventListener("mousemove", (e) => {

const rect = card.getBoundingClientRect();

const x = (e.clientX - rect.left) / rect.width - 0.5;

const y = (e.clientY - rect.top) / rect.height - 0.5;

card.style.transform =
`perspective(700px)
 rotateY(${x * 5}deg)
 rotateX(${-y * 5}deg)`;

});

card.addEventListener("mouseleave", () => {

card.style.transform = "";

});

});

// ======================================
// SMOOTH SCROLL FOR LINKS
// ======================================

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

// ======================================
// CONSOLE MESSAGE
// ======================================

console.log(
"%cRonit Kumar Singh Portfolio",
"color:#0055ff;font-size:18px;font-weight:bold;"
);

console.log(
"%cBuilt with HTML • CSS • JavaScript",
"color:#777;font-size:13px;"
);