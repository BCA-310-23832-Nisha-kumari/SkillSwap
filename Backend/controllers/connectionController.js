const Connection = require("../models/Connection");

exports.getMyConnections = async (req, res) => {
    try {

        const connections = await Connection.find({
            $or: [
                { user1: req.user.id },
                { user2: req.user.id }
            ]
        })
        .populate(
            "user1",
            "fullName email college branch semester profilePhoto rating"
        )
        .populate(
            "user2",
            "fullName email college branch semester profilePhoto rating"
        )
        .sort({ connectedAt: -1 });

        const formattedConnections = connections.map(connection => {

            const connectedUser =
                connection.user1._id.toString() === req.user.id
                    ? connection.user2
                    : connection.user1;

            return {
                _id: connection._id,
                connectedUser,
                connectedAt: connection.connectedAt
            };
        });

        res.status(200).json({
            success: true,
            count: formattedConnections.length,
            connections: formattedConnections
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
};