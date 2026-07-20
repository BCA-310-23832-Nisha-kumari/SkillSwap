const SwapRequest = require("../models/SwapRequest");
const Connection = require("../models/Connection");
const User = require("../models/User");
const createNotification = require("../utils/notificationHelper");

exports.sendRequest = async (req, res) => {
    try {
        const { receiverId } = req.body;

        if (receiverId === req.user.id) {
            return res.status(400).json({
                message: "You cannot send a request to yourself"
            });
        }

        const existingRequest = await SwapRequest.findOne({
            senderId: req.user.id,
            receiverId
        });

        if (existingRequest) {
            return res.status(400).json({
                message: "Request already sent"
            });
        }

        const newRequest = new SwapRequest({
            senderId: req.user.id,
            receiverId
        });

        await newRequest.save();
        const sender = await User.findById(req.user.id).select("fullName");
        await createNotification({
        recipient: receiverId,
        sender: req.user.id,
        type: "swap_request",
        message: `${sender.fullName} sent you a skill swap request.`,
        });

        res.status(201).json({
            message: "Swap request sent successfully",
            request: newRequest
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server Error"
        });
    }
};

exports.getIncomingRequests = async (req, res) => {
    try {

        const requests = await SwapRequest.find({
            receiverId: req.user.id
        })
        .populate("senderId", "fullName email")
        .sort({ createdAt: -1 });

        res.status(200).json(requests);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server Error"
        });
    }
};

exports.getOutgoingRequests = async (req, res) => {
    try {

        const requests = await SwapRequest.find({
            senderId: req.user.id
        })
        .populate("receiverId", "fullName email")
        .sort({ createdAt: -1 });

        res.status(200).json(requests);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server Error"
        });
    }
};

exports.acceptRequest = async (req, res) => {
    try {

        const request = await SwapRequest.findById(req.params.requestId);

        if (!request) {
            return res.status(404).json({
                message: "Request not found"
            });
        }

        if (request.receiverId.toString() !== req.user.id) {
            return res.status(403).json({
                message: "Unauthorized"
            });
        }

        if (request.status !== "pending") {
            return res.status(400).json({
                message: "Request has already been processed"
            });
        }

        // Accept request
        request.status = "accepted";
        await request.save();

        // Check if connection already exists
        const existingConnection = await Connection.findOne({
            $or: [
                {
                    user1: request.senderId,
                    user2: request.receiverId
                },
                {
                    user1: request.receiverId,
                    user2: request.senderId
                }
            ]
        });

        let connection = existingConnection;

        // Create only if it doesn't already exist
        if (!existingConnection) {
            connection = new Connection({
                user1: request.senderId,
                user2: request.receiverId,
                request: request._id
            });

            await connection.save();
        }

        res.status(200).json({
            message: "Swap request accepted successfully",
            request,
            connection
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server Error"
        });
    }
};

exports.rejectRequest = async (req, res) => {
    try {

        const request = await SwapRequest.findById(req.params.requestId);

        if (!request) {
            return res.status(404).json({
                message: "Request not found"
            });
        }

        if (request.receiverId.toString() !== req.user.id) {
            return res.status(403).json({
                message: "Unauthorized"
            });
        }

        if (request.status !== "pending") {
            return res.status(400).json({
                message: "Request has already been processed"
            });
        }

        request.status = "rejected";
        await request.save();

        res.status(200).json({
            message: "Swap request rejected successfully",
            request
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server Error"
        });
    }
};