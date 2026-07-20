const token = localStorage.getItem("token");

if (!token) {
    alert("Please login first.");
    window.location.href = "login.html";
}

const tableBody = document.getElementById("usersTableBody");
const searchInput = document.getElementById("searchUser");

let allUsers = [];

// ===========================
// Load Users
// ===========================
async function loadUsers() {

    try {

        const response = await fetch(
            "http://localhost:5000/api/admin/users",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!data.success) {
            alert(data.message);
            return;
        }

        allUsers = data.users;

        displayUsers(allUsers);

    } catch (error) {

        console.error("LOAD USERS ERROR:", error);
        alert("Server Error");

    }

}

// ===========================
// Display Users
// ===========================
function displayUsers(users) {

    tableBody.innerHTML = "";

    users.forEach(user => {

        tableBody.innerHTML += `
            <tr>
                <td>${user.fullName}</td>
                <td>${user.email}</td>
                <td>${user.role}</td>
                <td>${new Date(user.createdAt).toLocaleDateString()}</td>
                <td>

                    <button
                        class="btn btn-sm btn-info view-user"
                        data-id="${user._id}">
                        View
                    </button>

                    <button
                        class="btn btn-sm btn-danger delete-user"
                        data-id="${user._id}">
                        Delete
                    </button>

                </td>
            </tr>
        `;

    });

}

// ===========================
// View User
// ===========================
tableBody.addEventListener("click", (e) => {

    if (!e.target.classList.contains("view-user")) return;

    const userId = e.target.dataset.id;

    openUserModal(userId);

});

// ===========================
// Delete User
// ===========================
tableBody.addEventListener("click", async (e) => {

    if (!e.target.classList.contains("delete-user")) return;

    const userId = e.target.dataset.id;

    const confirmDelete = confirm("Are you sure you want to delete this user?");

    if (!confirmDelete) return;

    try {

        const response = await fetch(
            `http://localhost:5000/api/admin/users/${userId}`,
            {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        alert(data.message);

        if (data.success) {
            loadUsers();
        }

    } catch (error) {

        console.error(error);
        alert("Server Error");

    }

});

async function openUserModal(userId) {

    try {

        const response = await fetch(
            `http://localhost:5000/api/admin/users/${userId}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!data.success) {
            alert(data.message);
            return;
        }

        const user = data.user;
        const skills = data.skills;

        document.getElementById("modalName").textContent = user.fullName;
        document.getElementById("modalEmail").textContent = user.email;
        document.getElementById("modalRole").textContent = user.role;
        document.getElementById("modalCollege").textContent =
            user.college || "N/A";

        document.getElementById("modalBranch").textContent =
           user.branch || "N/A";

        document.getElementById("modalSemester").textContent =
            user.semester || "N/A";

        document.getElementById("modalRating").textContent =
           user.averageRating ?? 0;

        document.getElementById("modalReviews").textContent =
           user.totalReviews ?? 0;
        document.getElementById("modalJoined").textContent =
            new Date(user.createdAt).toLocaleString();

        const skillsText = skills.length
            ? skills.map(skill => `${skill.skillName} (${skill.skillLevel})`).join(", ")
            : "No skills added";

        document.getElementById("modalSkills").textContent = skillsText;

        const modal = new bootstrap.Modal(
            document.getElementById("userModal")
        );

        modal.show();

    } catch (error) {

        console.error(error);
        alert("Failed to load user details.");

    }

}

// ===========================
// Search
// ===========================
searchInput.addEventListener("input", () => {

    const keyword = searchInput.value.toLowerCase();

    const filteredUsers = allUsers.filter(user =>
        user.fullName.toLowerCase().includes(keyword) ||
        user.email.toLowerCase().includes(keyword)
    );

    displayUsers(filteredUsers);

});

// ===========================
// Initial Load
// ===========================
loadUsers();