
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

if (sessionStorage.getItem("loggedIn") === "true") {
    window.location.href = "home.html";
}

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    if (!username || !password) {
        message.textContent = "Please enter username and password";
        message.className = "error";
        return;
    }

    const user = JSON.parse(localStorage.getItem("user"));

    if (user && user.username === username && user.password === password) {
        sessionStorage.setItem("loggedIn", "true");
        sessionStorage.setItem("loggedInUser", username);

        window.location.href = "home.html";
    } else {
        message.textContent = "Invalid username or password";
        message.className = "error";
    }
});
