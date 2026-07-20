const Notification = require("../models/Notification");

const createNotification = async ({
    recipient,
    sender = null,
    type,
    message,
}) => {
    try {
        const notification = await Notification.create({
            recipient,
            sender,
            type,
            message,
        });

        // Real-time notification (Socket.IO)
        if (global.io) {
            global.io.to(recipient.toString()).emit("newNotification", notification);
        }

        return notification;
    } catch (error) {
        console.error("Notification Error:", error.message);
    }
};

module.exports = createNotification;