
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("show");

    const isOpen = navMenu.classList.contains("show");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// CLOSE MENU AFTER CLICKING A LINK

const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("show");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// FAQ ACCORDION

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(function (question) {

    question.addEventListener("click", function () {

        const faqItem = question.parentElement;

        faqItem.classList.toggle("active");

        const icon = question.querySelector("span");

        icon.textContent = faqItem.classList.contains("active")
            ? "−"
            : "+";

        question.setAttribute(
            "aria-expanded",
            faqItem.classList.contains("active")
        );

    });

});


// ENQUIRY FORM

const orderForm = document.getElementById("orderForm");

const formMessage = document.getElementById("formMessage");

orderForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const email = document.getElementById("email").value.trim();

    const cakeType = document.getElementById("cakeType").value;

    const orderDate = document.getElementById("orderDate").value;

    if (!name || !phone || !email || !cakeType || !orderDate) {

        formMessage.textContent = "Please fill in all required fields.";

        return;

    }

    if (!/^[0-9]{10}$/.test(phone)) {

        formMessage.textContent = "Please enter a valid 10-digit phone number.";

        return;

    }

    formMessage.textContent =
        "Your details have been validated! Connect a form service to send your enquiry.";

    formMessage.style.color = "#477A4B";

    // No enquiry is sent or stored yet.
});
