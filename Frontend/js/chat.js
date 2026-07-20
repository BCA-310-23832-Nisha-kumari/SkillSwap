const token = localStorage.getItem("token");
const socket = io("http://localhost:5000");
const currentUser = JSON.parse(localStorage.getItem("user"));
console.log(JSON.stringify(currentUser, null, 2));
console.log("Current User ID:", currentUser.id);

socket.on("connect", () => {
console.log("✅ Socket Connected:", socket.id);
console.log("Joining Room:", currentUser.id);
socket.emit("join", currentUser.id);
});

socket.on("newNotification", (notification) => {
    console.log("🔔 New Notification:", notification);
});

if (!token) {
    alert("Please login first.");
    window.location.href = "login.html";
}

const params = new URLSearchParams(window.location.search);

const userId = params.get("userId");
const userName = params.get("name");

const chatUserName = document.getElementById("chatUserName");
const backButton = document.getElementById("backButton");
const chatMessages = document.getElementById("chatMessages");
const messageInput = document.getElementById("messageInput");
const sendButton = document.getElementById("sendButton");

chatUserName.textContent = userName || "Chat";

backButton.addEventListener("click", () => {
    window.location.href = "connections.html";
});

async function loadMessages() {
    try {
        const response = await fetch(
            `http://localhost:5000/api/chat/conversation/${userId}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message);
        }
        chatMessages.innerHTML = "";
        data.data.forEach(message => {
      const div = document.createElement("div");

    if (message.sender === userId) {
        div.className = "received-message";
    } else {
        div.className = "sent-message";
    }
    div.textContent = message.message;
    chatMessages.appendChild(div);
});
chatMessages.scrollTop = chatMessages.scrollHeight;
    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}

async function sendMessage() {
    const message = messageInput.value.trim();
    if (!message) return;
    try {
        const response = await fetch("http://localhost:5000/api/chat/send", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                receiver: userId,
                message,
            }),
        });
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message);
        }
        messageInput.value = "";
    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}
sendButton.addEventListener("click", sendMessage);
messageInput.addEventListener("keypress", (event) => {

    if (event.key === "Enter") {
        sendMessage();
    }
});

socket.on("receiveMessage", (message) => {
    const div = document.createElement("div");
    if (message.sender === userId) {
        div.className = "received-message";
    } else {
        div.className = "sent-message";
    }
    div.textContent = message.message;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
});
loadMessages();