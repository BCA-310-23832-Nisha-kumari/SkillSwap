const token = localStorage.getItem("token");

if (!token) {
    alert("Please login first.");
    window.location.href = "login.html";
}

const connectionsContainer = document.getElementById("connectionsContainer");

async function loadConnections() {

    try {

        const response = await fetch("http://localhost:5000/api/connections", {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to fetch connections");
        }

        if (data.connections.length === 0) {

            connectionsContainer.innerHTML = `
                <div class="no-connections">
                    <h2>No Connections Yet</h2>
                    <p>
                        Accept a swap request to build your network.
                    </p>
                </div>
            `;

            return;
        }

        displayConnections(data.connections);

    } catch (error) {

        console.error(error);

        connectionsContainer.innerHTML = `
            <div class="no-connections">
                <h2>Error</h2>
                <p>${error.message}</p>
            </div>
        `;
    }
}

function displayConnections(connections) {

    connectionsContainer.innerHTML = "";

    connections.forEach(connection => {

        const user = connection.connectedUser;

        const card = document.createElement("div");

        card.className = "connection-card";

        card.innerHTML = `
            <h3>${user.fullName}</h3>

            <p><strong>Email:</strong> ${user.email}</p>

            <p><strong>College:</strong> ${user.college || "Not Provided"}</p>

            <p><strong>Branch:</strong> ${user.branch || "Not Provided"}</p>

            <p><strong>Semester:</strong> ${user.semester || "Not Provided"}</p>

            <p><strong>Rating:</strong> ⭐ ${user.rating}</p>

            <div class="connection-buttons">
                <button onclick="viewProfile('${user._id}')">
                 View Profile
                 </button>

               <button onclick="openChat('${user._id}', '${user.fullName}')">
                 Chat
                </button>
           </div>
        `;

        connectionsContainer.appendChild(card);

    });

}

function viewProfile(userId) {
    window.location.href = `profile.html?userId=${userId}`;
}

function openChat(userId, userName) {
    window.location.href = `chat.html?userId=${userId}&name=${encodeURIComponent(userName)}`;
}

loadConnections();