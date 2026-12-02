// Contact form validation for John O'Reilly Cars

const form = document.getElementById("contact-form");
const successMessage = document.getElementById("form-success");

// The HTML attributes (required, type="email", etc.) still work if
// JavaScript is turned off. When JavaScript is on, we switch off the
// browser's pop-ups and show our own clearer messages under each field.
form.noValidate = true;

// Letters, spaces, hyphens and apostrophes only (e.g. "O'Reilly", "Mary-Kate")
const namePattern = /^[A-Za-zÀ-ſ' -]+$/;

// Something@something.something
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Show an error message under a field and mark it as invalid
function showError(field, message) {
    const errorSpan = document.getElementById(field.id + "-error");
    errorSpan.textContent = message;
    field.classList.add("invalid");
    field.setAttribute("aria-invalid", "true");
}

// Clear the error message for a field
function clearError(field) {
    const errorSpan = document.getElementById(field.id + "-error");
    errorSpan.textContent = "";
    field.classList.remove("invalid");
    field.removeAttribute("aria-invalid");
}

// Check one field. Returns true if it is valid.
function validateField(field) {
    const value = field.value.trim();

    if (field.id === "first-name" || field.id === "last-name") {
        const label = field.id === "first-name" ? "first name" : "last name";
        if (value === "") {
            showError(field, "Please enter your " + label + ".");
            return false;
        }
        if (value.length < 2) {
            showError(field, "Your " + label + " must be at least 2 letters.");
            return false;
        }
        if (!namePattern.test(value)) {
            showError(field, "Your " + label + " can only contain letters, spaces, hyphens and apostrophes.");
            return false;
        }
    }

    if (field.id === "email") {
        if (value === "") {
            showError(field, "Please enter your email address.");
            return false;
        }
        if (!emailPattern.test(value)) {
            showError(field, "Please enter a valid email address, e.g. name@example.com.");
            return false;
        }
    }

    if (field.id === "reason") {
        if (value === "") {
            showError(field, "Please choose a reason for your inquiry.");
            return false;
        }
    }

    if (field.id === "message") {
        if (value === "") {
            showError(field, "Please enter a message.");
            return false;
        }
        if (value.length < 10) {
            showError(field, "Your message must be at least 10 characters long.");
            return false;
        }
    }

    clearError(field);
    return true;
}

const fields = form.querySelectorAll("input, select, textarea");

// Check each field when the user leaves it, and re-check while
// they fix a field that already has an error
fields.forEach(function (field) {
    field.addEventListener("blur", function () {
        validateField(field);
    });

    field.addEventListener("input", function () {
        if (field.classList.contains("invalid")) {
            validateField(field);
        }
    });
});

// Check every field when the form is submitted
form.addEventListener("submit", function (event) {
    event.preventDefault();
    successMessage.textContent = "";

    let formIsValid = true;
    let firstInvalidField = null;

    fields.forEach(function (field) {
        if (!validateField(field)) {
            formIsValid = false;
            if (firstInvalidField === null) {
                firstInvalidField = field;
            }
        }
    });

    if (!formIsValid) {
        // Move the cursor to the first field that needs fixing
        firstInvalidField.focus();
        return;
    }

    // No server is set up yet, so just thank the user and clear the form
    const firstName = document.getElementById("first-name").value.trim();
    successMessage.textContent = "Thanks " + firstName + ", your message has been sent!";
    form.reset();
});
