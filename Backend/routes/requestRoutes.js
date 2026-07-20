const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const requestController = require("../controllers/requestController");

router.get("/test", (req, res) => {
    res.send("Request Route Working");
});

router.post(
    "/send",
    authMiddleware,
    requestController.sendRequest
);

router.get(
    "/incoming",
    authMiddleware,
    requestController.getIncomingRequests
);

router.get(
    "/outgoing",
    authMiddleware,
    requestController.getOutgoingRequests
);

router.put(
    "/accept/:requestId",
    authMiddleware,
    requestController.acceptRequest
);

router.put(
    "/reject/:requestId",
    authMiddleware,
    requestController.rejectRequest
);

module.exports = router;