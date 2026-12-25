
// =====================================
// 1. MOBILE NAVIGATION MENU
// =====================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close the mobile menu after clicking a navigation link
const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
        menuToggle.textContent = "☰";
    });
});


// =====================================
// 2. RESERVATION FORM VALIDATION
// =====================================

const reservationForm = document.getElementById("reservation-form");
const formMessage = document.getElementById("form-message");

const reservationDate = document.getElementById("reservation-date");

// Prevent selecting a date in the past
const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

reservationDate.min = localToday;


// Check the reservation when the user submits the form
reservationForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const customerName = document.getElementById("customer-name").value.trim();
    const customerEmail = document.getElementById("customer-email").value.trim();
    const selectedDate = reservationDate.value;
    const guestCount = document.getElementById("guest-count").value;

    // Check that all fields are completed
    if (
        customerName === "" ||
        customerEmail === "" ||
        selectedDate === "" ||
        guestCount === ""
    ) {
        formMessage.textContent = "Please complete all the fields.";
        formMessage.style.color = "#c0392b";
        return;
    }

    // Check that the selected date is not in the past
    if (selectedDate < localToday) {
        formMessage.textContent = "Please choose a future date.";
        formMessage.style.color = "#c0392b";
        return;
    }

    // Display a confirmation message
    formMessage.textContent =
        "Thank you, " + customerName +
        "! Your reservation request has been received.";

    formMessage.style.color = "#354b35";

    // Clear the form after successful validation
    reservationForm.reset();

    // Restore the minimum date after resetting
    reservationDate.min = localToday;
});
