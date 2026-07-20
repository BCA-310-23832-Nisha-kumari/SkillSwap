const token = localStorage.getItem("token");
if (!token) {
    window.location.href = "login.html";
}
const user = JSON.parse(localStorage.getItem("user"));
if (user) {
    document.getElementById("userName").innerText = user.fullName;
    document.getElementById("userEmail").innerText = user.email;
}
// Logout
const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "login.html";
});

function showLoading() {
    const container = document.getElementById("skillsContainer");
    container.innerHTML = `
        <div class="skill-item skeleton skill-skeleton"></div>
        <div class="skill-item skeleton skill-skeleton"></div>
        <div class="skill-item skeleton skill-skeleton"></div>
    `;
}

async function loadSkills() {

    const skillsContainer = document.getElementById("skillsContainer");
    showLoading();
    try {
        const response = await fetch("http://localhost:5000/api/skills/my-skills", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });
        const data = await response.json();
        console.log("Backend Response Data:", data);
        if (!data.success || !data.skills || data.skills.length === 0) {
           document.querySelector(".skills-section").style.display = "none";
         return;
        }
        document.querySelector(".skills-section").style.display = "block";

        // RENDER SKILLS (cleaner approach)
        skillsContainer.innerHTML = "";

        data.skills.forEach(skill => {

            const skillDiv = document.createElement("div");
            skillDiv.className = "skill-item";

            skillDiv.innerHTML = `
                <div>
                    <span class="skill-name">${skill.skillName}</span>
                    <div class="skill-level">${skill.skillLevel}</div>
                </div>

                <button
                    onclick="deleteSkill('${skill._id}')"
                    class="delete-btn"
                >
                    Delete
                </button>
            `;

            skillDiv.style.opacity = "0";
            skillsContainer.appendChild(skillDiv);

         setTimeout(() => {
         skillDiv.style.opacity = "1";
         skillDiv.style.transform = "translateY(0)";
          }, 50);
        });

    } catch (error) {
        console.error("Fetch Error:", error);

        skillsContainer.innerHTML = `
            <p class="empty-state" style="color:#ef4444;">
             ⚠ Failed to load skills. Please try again later.
             </p>
        `;
    }
}

loadSkills();

window.deleteSkill = async function (skillId) {

    const token = localStorage.getItem("token");

    try {
        const response = await fetch(
            `http://localhost:5000/api/skills/delete/${skillId}`,
            {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (data.success) {
            loadSkills(); // refresh list
        } else {
            alert(data.message || "Failed to delete skill");
        }

    } catch (error) {
        console.error(error);
        alert("Something went wrong!");
    }
};

async function loadDashboardStats() {

    try {
        const headers = {
            "Authorization": `Bearer ${token}`
        };

        // Skills count
        const skillsRes = await fetch("http://localhost:5000/api/skills/my-skills", { headers });
        const skillsData = await skillsRes.json();

        document.getElementById("totalSkills").innerText =
            skillsData.skills ? skillsData.skills.length : 0;

        // Connections (safe fallback)
        try {
            const connRes = await fetch("http://localhost:5000/api/connections", { headers });
            const connData = await connRes.json();

            document.getElementById("totalConnections").innerText =
                connData.connections ? connData.connections.length : 0;

        } catch {
            document.getElementById("totalConnections").innerText = "0";
        }

        // Requests (safe fallback)
        try {
            const reqRes = await fetch("http://localhost:5000/api/requests/incoming", { headers });
            const reqData = await reqRes.json();

            document.getElementById("pendingRequests").innerText =
                reqData.requests ? reqData.requests.length : 0;

        } catch {
            document.getElementById("pendingRequests").innerText = "0";
        }

        // Ratings (static for now)
        document.getElementById("totalRatings").innerText = "4.5";

    } catch (error) {
        console.error("Stats error:", error);
    }
}
loadDashboardStats();