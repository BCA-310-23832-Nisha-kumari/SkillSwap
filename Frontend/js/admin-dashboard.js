// Get JWT Token
const token = localStorage.getItem("token");

if (!token) {
    alert("Please login first.");
    window.location.href = "login.html";
}

// Load Dashboard Statistics
async function loadDashboardStats() {
    try {
        const response = await fetch("http://localhost:5000/api/admin/dashboard/stats", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (!data.success) {
            alert(data.message || "Unable to load dashboard.");
            return;
        }

        document.getElementById("totalUsers").textContent = data.stats.totalUsers;
        document.getElementById("totalSkills").textContent = data.stats.totalSkills;
        document.getElementById("totalRequests").textContent = data.stats.totalRequests;
        document.getElementById("totalConnections").textContent = data.stats.totalConnections;
        document.getElementById("totalRatings").textContent = data.stats.totalRatings;
        document.getElementById("pendingRequests").textContent = data.stats.pendingRequests;

    } catch (error) {
        console.error(error);
        alert("Server Error");
    }
}

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "login.html";
});

// Open Manage Users Page
document.getElementById("manageUsersBtn").addEventListener("click", () => {
    window.location.href = "admin-users.html";
});
// Open Manage Skills Page
document.getElementById("manageSkillsBtn").addEventListener("click", () => {
    window.location.href = "admin-skills.html";
});
// Load data when page opens
loadDashboardStats();