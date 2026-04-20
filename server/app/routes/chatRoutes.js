const express = require("express");
const router = express.Router();
const chatController = require("../controllers/chatController");

// GET /api/chat/health
// router.get("/health", chatController.health);

// POST /api/chat
router.post("/", chatController.chat);

module.exports = router;
