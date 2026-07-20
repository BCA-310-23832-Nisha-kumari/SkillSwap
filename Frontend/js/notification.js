const socket = io("http://localhost:5000");
const currentUser = JSON.parse(localStorage.getItem("user"));
const notificationCount = document.getElementById("notificationCount");
// Hide badge initially
if (notificationCount) {
    notificationCount.style.display = "none";
}
if (currentUser) {
    socket.on("connect", () => {
    console.log("🔔 Notification Socket Connected:", socket.id);
    socket.emit("join", currentUser.id);
    loadNotifications();
    });
    socket.on("newNotification", (notification) => {
    console.log("🔔 New Notification:", notification);
    loadNotifications();
});
}

// Load Notifications
async function loadNotifications() {
    try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://localhost:5000/api/notifications", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        const notifications = await response.json();
        const notificationList = document.getElementById("notificationList");
        if (!notificationList) return;
        notificationList.innerHTML = "";
        let unreadCount = 0;
        if (notifications.length === 0) {
            notificationList.innerHTML = `
                <p class="no-notification">
                    No notifications yet.
                </p>
            `;
            return;
        }
        notifications.forEach(notification => {
            if (!notification.isRead) {
               unreadCount++;
            }
            notificationList.innerHTML += `
                <div class="notification-item">
                    <p>${notification.message}</p>
                    <small>${new Date(notification.createdAt).toLocaleString()}</small>
                </div>
            `;
        });
        if (notificationCount) {
        if (unreadCount > 0) {
        notificationCount.textContent = unreadCount;
        notificationCount.style.display = "flex";
       } else {
        notificationCount.style.display = "none";
      }
     }

    } catch (error) {
        console.error("Error loading notifications:", error);
    }
}

// Mark Notifications as Read
async function markNotificationsAsRead() {
    try {
        const token = localStorage.getItem("token");
        await fetch("http://localhost:5000/api/notifications/read", {
            method: "PUT",
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        if (notificationCount) {
            notificationCount.style.display = "none";
            notificationCount.textContent = "";
        }
    } catch (error) {
        console.error("Error marking notifications as read:", error);
    }
}

// Notification Dropdown Toggle
const notificationBtn = document.getElementById("notificationBtn");
const notificationDropdown = document.getElementById("notificationDropdown");
if (notificationBtn && notificationDropdown) {
    notificationBtn.addEventListener("click", async (e) => {
    e.stopPropagation();
    if (notificationDropdown.style.display === "block") {
        notificationDropdown.style.display = "none";
    } else {
        notificationDropdown.style.display = "block";
        await markNotificationsAsRead();
        await loadNotifications();
    }
   });
    document.addEventListener("click", () => {
        notificationDropdown.style.display = "none";
    });
    notificationDropdown.addEventListener("click", (e) => {
        e.stopPropagation();
    });
}