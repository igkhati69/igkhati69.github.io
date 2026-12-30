function validateForm() {
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let valid = true;

    document.getElementById("email-error").textContent = "";
    document.getElementById("password-error").textContent = "";
    document.getElementById("result").textContent = "";

    if (!emailPattern.test(email)) {
        document.getElementById("email-error").textContent =
            "Please enter a valid email address.";
        valid = false;
    }

    if (password.length <= 6) {
        document.getElementById("password-error").textContent =
            "Password must contain more than six characters.";
        valid = false;
    }

    if (valid) {
        document.getElementById("result").textContent =
            "Validation successful.";
    }

    return false;
}
