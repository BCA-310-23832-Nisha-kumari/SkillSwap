const token = localStorage.getItem("token");

const urlParams = new URLSearchParams(window.location.search);
const userId = urlParams.get("userId");

const apiUrl = userId
    ? `http://localhost:5000/api/users/${userId}`
    : "http://localhost:5000/api/users/profile";

async function loadProfile() {
    try {
        const response = await fetch(apiUrl, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const user = await response.json();

        if (userId) {
            document.getElementById("profileTitle").textContent = "Student Profile";
            document.getElementById("ratingSection").style.display = "block";
            document.getElementById("editProfileBtn").style.display = "none";
            checkUserRating(userId);
        } else {
            document.getElementById("profileTitle").textContent = "My Profile";
            document.getElementById("ratingSection").style.display = "none";
        }

        document.getElementById("fullName").textContent = user.fullName || "Not Available";
        document.getElementById("email").textContent = user.email || "Not Available";
        document.getElementById("college").textContent = user.college || "Not Available";
        document.getElementById("branch").textContent = user.branch || "Not Available";
        document.getElementById("semester").textContent = user.semester || "Not Available";

        loadReviews(userId || user._id);
    } catch (error) {
        console.error(error);
        alert("Failed to load profile.");
    }
}

async function checkUserRating(id) {
    try {
        const response = await fetch(`http://localhost:5000/api/ratings/check/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const data = await response.json();
        if (!data.success) return;

        if (data.alreadyRated) {
            document.getElementById("rating").style.display = "none";
            document.getElementById("feedback").style.display = "none";
            document.getElementById("submitRatingBtn").style.display = "none";
            document.getElementById("ratingMessage").innerHTML = "⭐ You have already rated this student.";
        }
    } catch (error) {
        console.error(error);
    }
}

async function loadReviews(id) {
    try {
        const response = await fetch(`http://localhost:5000/api/users/${id}/reviews`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const data = await response.json();
        if (!data.success) return;

        document.getElementById("averageRating").textContent = data.user.averageRating || 0;
        document.getElementById("totalReviews").textContent = data.user.totalReviews || 0;

        const container = document.getElementById("reviewsContainer");
        container.innerHTML = "";

        if (data.reviews.length === 0) {
            container.innerHTML = "<p>No reviews yet.</p>";
            return;
        }

        data.reviews.forEach(review => {
            container.innerHTML += `
                <div style="border:1px solid #ddd;padding:12px;margin-bottom:15px;border-radius:8px;">
                    <h4>${review.reviewer.fullName}</h4>
                    <p>⭐ ${review.rating}/5</p>
                    <p>${review.feedback}</p>
                    <small>${new Date(review.createdAt).toLocaleDateString()}</small>
                </div>
            `;
        });
    } catch (error) {
        console.error(error);
    }
} 
loadProfile();

document.getElementById("downloadPdfBtn").addEventListener("click", generatePDF);

function generatePDF() {

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Colors
    const blue = [41, 128, 185];

    // ===== Header =====
    doc.setFillColor(...blue);
    doc.rect(0, 0, 210, 30, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("SkillSwap", 105, 14, { align: "center" });

    doc.setFontSize(11);
    doc.text("Student Skill Exchange Platform", 105, 22, { align: "center" });

    // Reset text color
    doc.setTextColor(0, 0, 0);

    // ===== Report Title =====
    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    doc.text("STUDENT REPORT", 105, 42, { align: "center" });

    // ===== Personal Information =====
    doc.setDrawColor(...blue);
    doc.line(20, 50, 190, 50);

    doc.setFontSize(14);
    doc.setTextColor(...blue);
    doc.text("Personal Information", 20, 60);

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(12);

    doc.text(`Name : ${document.getElementById("fullName").textContent}`, 20, 72);
    doc.text(`Email : ${document.getElementById("email").textContent}`, 20, 82);
    doc.text(`College : ${document.getElementById("college").textContent}`, 20, 92);
    doc.text(`Branch : ${document.getElementById("branch").textContent}`, 20, 102);
    doc.text(`Semester : ${document.getElementById("semester").textContent}`, 20, 112);

    // ===== Rating =====
    doc.line(20, 122, 190, 122);

    doc.setTextColor(...blue);
    doc.setFontSize(14);
    doc.text("Rating Summary", 20, 132);

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(12);

    doc.text(
        `Average Rating : ${document.getElementById("averageRating").textContent} / 5`,
        20,
        144
    );

    doc.text(
        `Total Reviews : ${document.getElementById("totalReviews").textContent}`,
        20,
        154
    );

    // ===== Report Details =====
    doc.line(20, 164, 190, 164);

    doc.setTextColor(...blue);
    doc.setFontSize(14);
    doc.text("Report Details", 20, 174);

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(11);

    doc.text(`Generated On : ${new Date().toLocaleString()}`, 20, 186);

    // ===== Footer =====
    doc.setFillColor(...blue);
    doc.rect(0, 280, 210, 17, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.text(
        "© 2026 SkillSwap | Student Skill Exchange Platform",
        105,
        290,
        { align: "center" }
    );

    doc.save("SkillSwap_Student_Report.pdf");
}
// Edit Profile Button
document.getElementById("editProfileBtn").addEventListener("click", () => {
    window.location.href = "edit-profile.html";
});