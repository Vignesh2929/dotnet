
const welcome = document.getElementById("welcome");
const userElement = document.getElementById("user");
const emailElement = document.getElementById("email");
const logoutBtn = document.getElementById("logoutBtn");

const loggedIn = sessionStorage.getItem("loggedIn");
const loggedInUser = sessionStorage.getItem("loggedInUser");

const user = JSON.parse(localStorage.getItem("user"));

if (loggedIn !== "true" || !user || user.username !== loggedInUser) {
    sessionStorage.clear();
    window.location.href = "login.html";
} else {
    welcome.textContent = "Welcome, " + user.fullName + "!";
    userElement.textContent = user.username;
    emailElement.textContent = user.email;
}

logoutBtn.addEventListener("click", function() {
    sessionStorage.removeItem("loggedIn");
    sessionStorage.removeItem("loggedInUser");

    window.location.href = "login.html";
});
