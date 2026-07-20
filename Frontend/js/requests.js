console.log("Requests Page Loaded");

const token = localStorage.getItem("token");

const incomingDiv = document.getElementById("incomingRequests");
const outgoingDiv = document.getElementById("outgoingRequests");

document.addEventListener("DOMContentLoaded", () => {
    fetchIncomingRequests();
    fetchOutgoingRequests();
});

async function fetchIncomingRequests() {
    try {
        const res = await fetch("http://localhost:5000/api/requests/incoming", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const data = await res.json();

        incomingDiv.innerHTML = "";

        if (data.length === 0) {
            incomingDiv.innerHTML = `<p class="empty-message">No incoming requests</p>`;
            return;
        }

        data.forEach(req => {
            incomingDiv.innerHTML += createRequestCard(req, true);
        });

    } catch (err) {
        console.error(err);
    }
}

async function fetchOutgoingRequests() {
    try {
        const res = await fetch("http://localhost:5000/api/requests/outgoing", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const data = await res.json();

        outgoingDiv.innerHTML = "";

        if (data.length === 0) {
            outgoingDiv.innerHTML = `<p class="empty-message">No outgoing requests</p>`;
            return;
        }

        data.forEach(req => {
            outgoingDiv.innerHTML += createRequestCard(req, false);
        });

    } catch (err) {
        console.error(err);
    }
}

function createRequestCard(req, isIncoming) {

    const user = isIncoming ? req.senderId : req.receiverId;

    let buttons = "";

    if (isIncoming && req.status === "pending") {
        buttons = `
            <div class="request-actions">
                <button class="accept-btn" onclick="acceptRequest('${req._id}')">Accept</button>
                <button class="reject-btn" onclick="rejectRequest('${req._id}')">Reject</button>
            </div>
        `;
    }

    return `
        <div class="request-card">

            <h4>👤 ${user.name || user.fullName || "User"}</h4>
            <p>📧 ${user.email}</p>

            <p>
                Status:
                <span class="status-badge ${req.status}">
                    ${req.status.toUpperCase()}
                </span>
            </p>

            ${buttons}

        </div>
    `;
}

async function acceptRequest(requestId) {
    try {
        const res = await fetch(`http://localhost:5000/api/requests/accept/${requestId}`, {
            method: "PUT",
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const data = await res.json();

        alert(data.message);

        fetchIncomingRequests();

    } catch (err) {
        console.error(err);
    }
}

async function rejectRequest(requestId) {
    try {
        const res = await fetch(`http://localhost:5000/api/requests/reject/${requestId}`, {
            method: "PUT",
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const data = await res.json();

        alert(data.message);

        fetchIncomingRequests();

    } catch (err) {
        console.error(err);
    }
}