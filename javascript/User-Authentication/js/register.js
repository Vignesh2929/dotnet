
const registerForm = document.getElementById("registerForm");
const message = document.getElementById("message");

registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (!fullName || !username || !email || !password || !confirmPassword) {
        message.textContent = "Please fill all fields";
        message.className = "error";
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        message.textContent = "Please enter a valid email";
        message.className = "error";
        return;
    }

    if (password.length < 6) {
        message.textContent = "Password must contain at least 6 characters";
        message.className = "error";
        return;
    }

    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match";
        message.className = "error";
        return;
    }

    const user = {
        fullName: fullName,
        username: username,
        email: email,
        password: password
    };

    const existingUser = JSON.parse(localStorage.getItem("user"));

    if (existingUser && existingUser.username === username) {
        message.textContent = "Username already exists";
        message.className = "error";
        return;
    }

   localStorage.setItem("user", JSON.stringify(user));

message.textContent = "Registration successful!";
message.className = "success";

window.location.href = "login.html";
});
