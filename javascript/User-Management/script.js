
const API_URL = "https://dummyjson.com/users";

const usersContainer = document.getElementById("usersContainer");
const searchInput = document.getElementById("searchInput");
const genderFilter = document.getElementById("genderFilter");
const ageFilter = document.getElementById("ageFilter");
const departmentFilter = document.getElementById("departmentFilter");
const sortFilter = document.getElementById("sortFilter");

const loading = document.getElementById("loading");
const errorMessage = document.getElementById("errorMessage");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageNumber = document.getElementById("pageNumber");

const userModal = document.getElementById("userModal");
const modalDetails = document.getElementById("modalDetails");

let users = [];
let currentPage = 1;
const limit = 10;
let totalUsers = 0;

async function fetchUsers() {
    loading.style.display = "block";
    errorMessage.textContent = "";
    usersContainer.innerHTML = "";

    try {
        const skip = (currentPage - 1) * limit;

        const response = await fetch(
            `${API_URL}?limit=${limit}&skip=${skip}`
        );

        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        const data = await response.json();

        users = data.users;
        totalUsers = data.total;

        updateStatistics();
        populateDepartments();
        displayUsers();

    } catch (error) {
        errorMessage.textContent =
            "Unable to load users. Please try again later.";

        usersContainer.innerHTML = "";

    } finally {
        loading.style.display = "none";
    }
}

function updateStatistics() {
    document.getElementById("totalUsers").textContent = totalUsers;

    document.getElementById("maleUsers").textContent =
        users.filter(user => user.gender === "male").length;

    document.getElementById("femaleUsers").textContent =
        users.filter(user => user.gender === "female").length;

    const departments = new Set(
        users.map(user => user.company.department)
    );

    document.getElementById("totalDepartments").textContent =
        departments.size;
}

function populateDepartments() {
    const departments = new Set(
        users.map(user => user.company.department)
    );

    const selectedDepartment = departmentFilter.value;

    departmentFilter.innerHTML =
        '<option value="">All Departments</option>';

    departments.forEach(department => {
        const option = document.createElement("option");

        option.value = department;
        option.textContent = department;

        departmentFilter.appendChild(option);
    });

    if (departments.has(selectedDepartment)) {
        departmentFilter.value = selectedDepartment;
    }
}

function displayUsers() {
    usersContainer.innerHTML = "";

    let filteredUsers = users.filter(user => {
        const searchValue = searchInput.value.toLowerCase();

        const fullName =
            `${user.firstName} ${user.lastName}`.toLowerCase();

        const matchesSearch =
            user.firstName.toLowerCase().includes(searchValue) ||
            user.lastName.toLowerCase().includes(searchValue) ||
            fullName.includes(searchValue);

        const matchesGender =
            !genderFilter.value ||
            user.gender === genderFilter.value;

        const matchesAge =
            ageFilter.value === "above"
                ? user.age > 30
                : ageFilter.value === "below"
                    ? user.age < 30
                    : true;

        const matchesDepartment =
            !departmentFilter.value ||
            user.company.department === departmentFilter.value;

        return (
            matchesSearch &&
            matchesGender &&
            matchesAge &&
            matchesDepartment
        );
    });

    if (sortFilter.value === "first-asc") {
        filteredUsers.sort((a, b) =>
            a.firstName.localeCompare(b.firstName)
        );
    }

    if (sortFilter.value === "first-desc") {
        filteredUsers.sort((a, b) =>
            b.firstName.localeCompare(a.firstName)
        );
    }

    if (sortFilter.value === "age-asc") {
        filteredUsers.sort((a, b) => a.age - b.age);
    }

    if (sortFilter.value === "age-desc") {
        filteredUsers.sort((a, b) => b.age - a.age);
    }

    if (filteredUsers.length === 0) {
        usersContainer.textContent = "No users found.";
    }

    filteredUsers.forEach(user => {
        const card = document.createElement("div");

        card.className = "user-card";

        const image = document.createElement("img");
        image.src = user.image;
        image.alt = `${user.firstName} ${user.lastName}`;

        const name = document.createElement("h3");
        name.textContent = `${user.firstName} ${user.lastName}`;

        const details = [
            `User ID: ${user.id}`,
            `Age: ${user.age}`,
            `Gender: ${user.gender}`,
            `Email: ${user.email}`,
            `Phone: ${user.phone}`,
            `Address: ${user.address.address}, ${user.address.city}`,
            `Company: ${user.company.name}`
        ];

        card.appendChild(image);
        card.appendChild(name);

        details.forEach(detail => {
            const paragraph = document.createElement("p");
            paragraph.textContent = detail;
            card.appendChild(paragraph);
        });

        const viewButton = document.createElement("button");
        viewButton.textContent = "View Details";

        viewButton.addEventListener("click", () => {
            showUserDetails(user.id);
        });

        card.appendChild(viewButton);
        usersContainer.appendChild(card);
    });

    pageNumber.textContent = `Page ${currentPage}`;

    prevBtn.disabled = currentPage === 1;

    nextBtn.disabled =
        currentPage * limit >= totalUsers;

    prevBtn.style.opacity =
        prevBtn.disabled ? "0.5" : "1";

    nextBtn.style.opacity =
        nextBtn.disabled ? "0.5" : "1";
}

async function showUserDetails(userId) {
    try {
        const response = await fetch(`${API_URL}/${userId}`);

        if (!response.ok) {
            throw new Error("Unable to fetch user details");
        }

        const user = await response.json();

        modalDetails.innerHTML = "";

        const image = document.createElement("img");
        image.src = user.image;
        image.alt = `${user.firstName} ${user.lastName}`;

        const heading = document.createElement("h2");
        heading.textContent = `${user.firstName} ${user.lastName}`;

        modalDetails.appendChild(image);
        modalDetails.appendChild(heading);

        const details = {
            "User ID": user.id,
            "First Name": user.firstName,
            "Last Name": user.lastName,
            "Age": user.age,
            "Gender": user.gender,
            "Email": user.email,
            "Phone": user.phone,
            "Address": `${user.address.address}, ${user.address.city}, ${user.address.state}, ${user.address.country}`,
            "Company": user.company.name,
            "Department": user.company.department,
            "Job Title": user.company.title,
            "University": user.university,
            "Birth Date": user.birthDate
        };

        Object.entries(details).forEach(([key, value]) => {
            const paragraph = document.createElement("p");
            const strong = document.createElement("strong");

            strong.textContent = `${key}: `;
            paragraph.appendChild(strong);
            paragraph.appendChild(document.createTextNode(value));

            modalDetails.appendChild(paragraph);
        });

        userModal.style.display = "flex";

    } catch (error) {
        alert("Unable to load user details.");
    }
}

searchInput.addEventListener("input", displayUsers);

genderFilter.addEventListener("change", displayUsers);

ageFilter.addEventListener("change", displayUsers);

departmentFilter.addEventListener("change", displayUsers);

sortFilter.addEventListener("change", displayUsers);

prevBtn.addEventListener("click", () => {
    if (currentPage > 1) {
        currentPage--;
        fetchUsers();
    }
});

nextBtn.addEventListener("click", () => {
    if (currentPage * limit < totalUsers) {
        currentPage++;
        fetchUsers();
    }
});

document.getElementById("refreshBtn").addEventListener("click", () => {
    currentPage = 1;
    searchInput.value = "";
    genderFilter.value = "";
    ageFilter.value = "";
    departmentFilter.value = "";
    sortFilter.value = "";

    fetchUsers();
});

document.getElementById("closeModal").addEventListener("click", () => {
    userModal.style.display = "none";
});

userModal.addEventListener("click", event => {
    if (event.target === userModal) {
        userModal.style.display = "none";
    }
});

fetchUsers();
