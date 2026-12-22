// =================================
// 1. SELECT HTML ELEMENTS
// =================================

const navbar = document.getElementById("navbar");

const hamburger = document.getElementById("hamburger");

const navLinks = document.getElementById("navLinks");

const navItems = document.querySelectorAll(".nav-link");


// =================================
// 2. NAVBAR SCROLL EFFECT
// =================================

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {

        navbar.classList.add("scrolled");

    }

    else {

        navbar.classList.remove("scrolled");

    }

});


// =================================
// 3. HAMBURGER MENU
// =================================

hamburger.addEventListener("click", function () {

    navLinks.classList.toggle("show");

});


// =================================
// 4. CLOSE MOBILE MENU
// =================================

navItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");

    });

});


// =================================
// 5. ACTIVE NAVIGATION LINK
// =================================

const sections = document.querySelectorAll("section[id]");


window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            currentSection = section.getAttribute("id");

        }

    });


    navItems.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

});


// =================================
// 6. CONTACT FORM VALIDATION
// =================================

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");


contactForm.addEventListener("submit", function (event) {

    event.preventDefault();


    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();


    if (
        name === "" ||
        email === "" ||
        subject === "" ||
        message === ""
    ) {

        formMessage.textContent = "Please fill in all fields.";

        return;

    }


    formMessage.textContent =
        "Thank you, " + name + "! Your form has been validated successfully.";


    contactForm.reset();

});