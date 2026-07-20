console.log("Search Page Loaded");

const searchBtn = document.getElementById("searchBtn");
const resultsDiv = document.getElementById("results");

searchBtn.addEventListener("click", async () => {

    const skillName = document.getElementById("skillInput").value;
    const token = localStorage.getItem("token");

    try {

        const response = await fetch(
            `http://localhost:5000/api/skills/search/${skillName}`,
            {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        resultsDiv.innerHTML = "";

        if (data.length === 0) {
            resultsDiv.innerHTML = `
                <div class="alert alert-warning text-center mt-3">
                    No students found with this skill.
                </div>
            `;
            return;
        }

        data.forEach(skill => {

            resultsDiv.innerHTML += `
                <div class="card mb-3">
                    <div class="card-body">
                        <h5>${skill.user.name || skill.user.fullName}</h5>
                        <p>Email: ${skill.user.email}</p>
                        <p>Skill: ${skill.skillName}</p>
                        <p>Level: ${skill.skillLevel}</p>

                        <button
                         class="btn btn-primary sendRequestBtn"
                          data-id="${skill.user._id}">
                         Send Swap Request
                         </button>
                    
                    </div>
                </div>
            `;

        });

        document.querySelectorAll(".sendRequestBtn").forEach(button => {

            button.addEventListener("click", async () => {

                const receiverId = button.dataset.id;

                try {

                    const response = await fetch(
                        "http://localhost:5000/api/requests/send",
                        {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json",
                                Authorization: `Bearer ${token}`
                            },
                            body: JSON.stringify({
                                receiverId
                            })
                        }
                    );

                    const data = await response.json();

                    alert(data.message);

                } catch (error) {

                    console.error(error);
                    alert("Error sending request");

                }

            });

        });

    } catch (error) {

        console.error(error);

    }

});