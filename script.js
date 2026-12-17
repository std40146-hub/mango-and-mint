
// =====================================
// MANGO & MINT - JAVASCRIPT
// =====================================

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Open and close mobile navigation
menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});

// Close navigation after selecting a link
const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", function (event) {

    // Prevent the default form submission
    event.preventDefault();

    // Get form values
    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    // Clear previous message
    formMessage.textContent = "";

    formMessage.className = "";

    // Check empty fields
    if (name === "" || email === "" || message === "") {

        showMessage("Please fill in all fields!", "error");

        return;

    }

    // Check name length
    if (name.length < 2) {

        showMessage("Please enter a valid name.", "error");

        return;

    }

    // Validate email address
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        showMessage("Please enter a valid email address.", "error");

        return;

    }

    // Check message length
    if (message.length < 10) {

        showMessage("Your message must contain at least 10 characters.", "error");

        return;

    }

    // Display successful submission message
    showMessage(
        "Thank you, " + name + "! Your message has been validated successfully.",
        "success"
    );

    // Reset the form
    contactForm.reset();

});


// FUNCTION TO UPDATE THE DOM

function showMessage(text, type) {

    formMessage.textContent = text;

    formMessage.classList.add(type);

}


// COPYRIGHT YEAR

const currentYear = new Date().getFullYear();

const copyright = document.querySelector(".copyright");

copyright.textContent =
    "© " + currentYear + " Mango & Mint. All Rights Reserved.";

    