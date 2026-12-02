// JavaScript form validation for the John O'Reilly Cars contact form.
// HTML validation (required, type="email") can be switched off by the
// user, so JavaScript checks every field again before the form is sent.

function validateForm() {
    // Get the values the user typed in (trim removes extra spaces)
    let firstName = document.getElementById("firstName").value.trim();
    let lastName = document.getElementById("lastName").value.trim();
    let email = document.getElementById("email").value.trim();
    let reason = document.getElementById("reason").value;
    let message = document.getElementById("message").value.trim();

    // Regular expression from the lecture to check the email format:
    // text, then @, then text, then a dot, then more text
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Regular expression for names: letters, spaces, hyphens and
    // apostrophes only (so names like O'Reilly are allowed)
    let nameRegex = /^[A-Za-z' -]+$/;

    // 1. Blank field checks
    if (firstName === "") {
        alert("Please enter your first name.");
        return false;
    }

    if (lastName === "") {
        alert("Please enter your last name.");
        return false;
    }

    if (email === "") {
        alert("Please enter your email address.");
        return false;
    }

    if (reason === "") {
        alert("Please choose a reason for your inquiry.");
        return false;
    }

    if (message === "") {
        alert("Please enter a message.");
        return false;
    }

    // 2. Format checks
    if (!nameRegex.test(firstName) || !nameRegex.test(lastName)) {
        alert("Names can only contain letters, spaces, hyphens and apostrophes.");
        return false;
    }

    if (!emailRegex.test(email)) {
        alert("Please enter a valid email address, e.g. name@example.com");
        return false;
    }

    // 3. Length check
    if (message.length < 10) {
        alert("Your message must be at least 10 characters long.");
        return false;
    }

    // Everything is valid
    alert("Thank you " + firstName + ", your message has been sent!");

    // There is no server to send the data to yet, so clear the form
    // and return false to stay on the page.
    document.getElementById("contact-form").reset();
    return false;
}
