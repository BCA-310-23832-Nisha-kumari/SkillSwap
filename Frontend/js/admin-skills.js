const token = localStorage.getItem("token");

if (!token) {
    alert("Please login first.");
    window.location.href = "login.html";
}

const tableBody = document.getElementById("skillsTableBody");
const searchInput = document.getElementById("searchSkill");

let allSkills = [];

// ===========================
// Delete Skill
// ===========================
tableBody.addEventListener("click", async (e) => {

    if (!e.target.classList.contains("delete-skill")) return;

    const skillId = e.target.dataset.id;

    const confirmDelete = confirm("Are you sure you want to delete this skill?");

    if (!confirmDelete) return;

    try {

        const response = await fetch(
            `http://localhost:5000/api/admin/skills/${skillId}`,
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
            loadSkills();
        }

    } catch (error) {

        console.error("Delete Skill Error:", error);
        alert("Server Error");

    }

});
// Load Skills
async function loadSkills() {

    try {

        const response = await fetch(
            "http://localhost:5000/api/admin/skills",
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

        allSkills = data.skills;

        displaySkills(allSkills);

    } catch (error) {

        console.error(error);
        alert("Server Error");

    }

}

// Display Skills
function displaySkills(skills) {

    tableBody.innerHTML = "";

    skills.forEach(skill => {

        tableBody.innerHTML += `
            <tr>
                <td>${skill.user?.fullName || "N/A"}</td>
                <td>${skill.user?.email || "N/A"}</td>
                <td>${skill.skillName}</td>
                <td>${skill.skillLevel}</td>
                <td>${new Date(skill.createdAt).toLocaleDateString()}</td>
                <td>
                    <button
                        class="btn btn-sm btn-danger delete-skill"
                        data-id="${skill._id}">
                        Delete
                    </button>
                </td>
            </tr>
        `;

    });

}

// Search Skills
searchInput.addEventListener("input", () => {

    const keyword = searchInput.value.toLowerCase();

    const filteredSkills = allSkills.filter(skill =>

        skill.skillName.toLowerCase().includes(keyword) ||

        skill.user?.fullName.toLowerCase().includes(keyword) ||

        skill.user?.email.toLowerCase().includes(keyword)

    );

    displaySkills(filteredSkills);

});

// Initial Load
loadSkills();