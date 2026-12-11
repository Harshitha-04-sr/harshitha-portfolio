
// ======================================
// HARSHITHA S R - PORTFOLIO JAVASCRIPT
// ======================================


// 1. THEME TOGGLE

const themeToggle = document.getElementById("themeToggle");

const themeIcon = themeToggle.querySelector("i");

const body = document.body;


// Load saved theme when website opens

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
    body.classList.add("dark-theme");
}


// Update theme icon

function updateThemeIcon() {

    if (body.classList.contains("dark-theme")) {

        themeIcon.classList.remove("fa-moon");
        themeIcon.classList.add("fa-sun");

        themeToggle.setAttribute("aria-label", "Switch to light theme");

    } else {

        themeIcon.classList.remove("fa-sun");
        themeIcon.classList.add("fa-moon");

        themeToggle.setAttribute("aria-label", "Switch to dark theme");

    }

}


// Set initial theme icon

updateThemeIcon();


// Change theme when button is clicked

themeToggle.addEventListener("click", function () {

    body.classList.toggle("dark-theme");

    if (body.classList.contains("dark-theme")) {

        localStorage.setItem("portfolio-theme", "dark");

    } else {

        localStorage.setItem("portfolio-theme", "light");

    }

    updateThemeIcon();

});



// 2. MOBILE NAVIGATION MENU

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

const menuIcon = menuToggle.querySelector("i");


// Open and close mobile menu

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    const isOpen = navLinks.classList.contains("show");

    menuIcon.classList.toggle("fa-bars", !isOpen);
    menuIcon.classList.toggle("fa-xmark", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});


// Close menu after clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");

        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.add("fa-bars");

        menuToggle.setAttribute("aria-label", "Open navigation menu");

    });

});



// 3. AUTOMATIC COPYRIGHT YEAR

const yearElement = document.getElementById("year");

yearElement.textContent = new Date().getFullYear();



// 4. ACTIVE NAVIGATION LINK ON SCROLL

const sections = document.querySelectorAll("main section[id]");

const navigationLinks = document.querySelectorAll(".nav-links a");


function updateActiveLink() {

    let currentSection = "home";

    const scrollPosition = window.scrollY + 150;

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop;

        const sectionHeight = section.offsetHeight;

        if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionTop + sectionHeight
        ) {

            currentSection = section.getAttribute("id");

        }

    });


    navigationLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

}


window.addEventListener("scroll", updateActiveLink);

updateActiveLink();



// 5. CLOSE MOBILE MENU WHEN RESIZING TO DESKTOP

window.addEventListener("resize", function () {

    if (window.innerWidth > 768) {

        navLinks.classList.remove("show");

        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.add("fa-bars");

        menuToggle.setAttribute("aria-label", "Open navigation menu");

    }

});



// 6. CONSOLE MESSAGE

console.log("Welcome to Harshitha S R's Portfolio!");

