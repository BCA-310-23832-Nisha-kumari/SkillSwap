const Message = require("../models/Message");
const Connection = require("../models/Connection");
// Send Message
exports.sendMessage = async (req, res) => {
    try {
        const sender = req.user.id;
        const { receiver, message } = req.body;
        const connection = await Connection.findOne({
    $or: [
        { user1: sender, user2: receiver },
        { user1: receiver, user2: sender },
    ],
});

if (!connection) {
    return res.status(403).json({
        success: false,
        message: "You can only chat with connected users.",
    });
}

        const newMessage = await Message.create({
            sender,
            receiver,
            message,
        });
        io.to(receiver).emit("receiveMessage", newMessage);
        io.to(sender).emit("receiveMessage", newMessage);

        res.status(201).json({
            success: true,
            message: "Message sent successfully.",
            data: newMessage,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Server Error",
        });
    }
};
// Get Conversation
exports.getConversation = async (req, res) => {
    try {
        const userId = req.user.id;
        const otherUserId = req.params.userId;
        const connection = await Connection.findOne({
    $or: [
        { user1: userId, user2: otherUserId },
        { user1: otherUserId, user2: userId },
    ],
});

if (!connection) {
    return res.status(403).json({
        success: false,
        message: "You can only view chats with connected users.",
    });
}

        const messages = await Message.find({
            $or: [
                { sender: userId, receiver: otherUserId },
                { sender: otherUserId, receiver: userId },
            ],
        }).sort({ createdAt: 1 });

        res.status(200).json({
            success: true,
            data: messages,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Server Error",
        });
    }
};