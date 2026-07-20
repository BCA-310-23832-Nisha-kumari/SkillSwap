document.addEventListener("DOMContentLoaded", async () => {
  const token = localStorage.getItem("token");

  try {
    const res = await fetch("http://localhost:5000/api/users/profile", {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token}`
      }
    });

    const data = await res.json();

    if (res.ok) {
      document.getElementById("college").value = data.college || "";
      document.getElementById("branch").value = data.branch || "";
      document.getElementById("semester").value = data.semester || "";
    } else {
      alert(data.message || "Failed to load profile");
    }

  } catch (error) {
    console.log(error);
    alert("Server error");
  }
});

document.getElementById("editProfileForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const token = localStorage.getItem("token");

  const college = document.getElementById("college").value;
  const branch = document.getElementById("branch").value;
  const semester = document.getElementById("semester").value;

  try {
    const res = await fetch("http://localhost:5000/api/users/profile", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({
        college,
        branch,
        semester
      })
    });

    const data = await res.json();

    if (res.ok) {
      alert("Profile updated successfully!");
      window.location.href = "profile.html?refresh=true";
    } else {
      alert(data.message || "Update failed");
    }

  } catch (error) {
    console.log(error);
    alert("Server error");
  }
});