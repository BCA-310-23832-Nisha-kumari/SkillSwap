const skillForm = document.getElementById("skillForm");
const message = document.getElementById("message");

skillForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const skillName = document.getElementById("skillName").value;
    const skillLevel = document.getElementById("skillLevel").value;

    const token = localStorage.getItem("token");

    if (!token) {
        message.innerText = "Please login first!";
        message.style.color = "red";
        return;
    }

    try {
        const response = await fetch(
            "http://localhost:5000/api/skills/add",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    // Adding "Bearer " string to match our backend authMiddleware format smoothly
                    "Authorization": `Bearer ${token}` 
                },
                body: JSON.stringify({
                    skillName,
                    skillLevel
                })
            }
        );

        const data = await response.json();

        if (data.success) {
            message.innerText = "Skill Added Successfully";
            message.style.color = "green";
            skillForm.reset();
        } else {
            message.innerText = data.message;
            message.style.color = "red";
        }

    } catch (error) {
        console.error(error);
        message.innerText = "Server Error";
        message.style.color = "red";
    }
});