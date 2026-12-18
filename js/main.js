// Mobile Navigation Toggle (shared across all 4 pages)
const menuBtn = document.getElementById("menuBtn");
const mainNav = document.getElementById("mainNav");

if (menuBtn && mainNav) {
    menuBtn.addEventListener("click", function () {
        const isOpen = mainNav.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 768) {
            mainNav.classList.remove("open");
            menuBtn.setAttribute("aria-expanded", "false");
        }
    });
}

// Services Page Category Filter
const filterPills = document.querySelectorAll(".filter-pill");
const serviceItems = document.querySelectorAll(".service-item");

if (filterPills.length > 0 && serviceItems.length > 0) {
    filterPills.forEach(function (pill) {
        pill.addEventListener("click", function () {
            filterPills.forEach(function (btn) {
                btn.classList.remove("active");
            });
            pill.classList.add("active");

            const category = pill.dataset.category;
            serviceItems.forEach(function (item) {
                const match = category === "all" || item.dataset.category === category;
                item.style.display = match ? "block" : "none";
            });
        });
    });
}

// Contact Page Form Validation
const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const nameInput = document.getElementById("contactName");
        const emailInput = document.getElementById("contactEmail");
        const serviceInput = document.getElementById("contactService");
        const messageInput = document.getElementById("contactMessage");
        const successBox = document.getElementById("contactSuccess");

        const nameErr = document.getElementById("contactNameError");
        const emailErr = document.getElementById("contactEmailError");
        const msgErr = document.getElementById("contactMessageError");

        let valid = true;

        if (nameInput.value.trim().length < 2) {
            nameErr.textContent = "Please enter your full name.";
            valid = false;
        } else {
            nameErr.textContent = "";
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
            emailErr.textContent = "Please enter a valid email address.";
            valid = false;
        } else {
            emailErr.textContent = "";
        }

        if (messageInput.value.trim().length < 10) {
            msgErr.textContent = "Please write a message of at least 10 characters.";
            valid = false;
        } else {
            msgErr.textContent = "";
        }

        if (valid) {
            successBox.hidden = false;
            successBox.innerHTML =
                "<strong>Form Validated (Static Demo), " + nameInput.value.trim() + "!</strong><br>" +
                "All fields for <strong>" + serviceInput.value + "</strong> passed client-side validation. " +
                "<em>Note: This is a front-end demo with no backend email server, so no email was sent to " +
                emailInput.value.trim() + ".</em>";
            contactForm.reset();
        } else {
            successBox.hidden = true;
        }
    });
              }
