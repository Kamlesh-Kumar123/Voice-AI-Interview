const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
  startInterview,
  getInterviewById,
  submitAnswer,
  getMyInterviews,
  getAIInsights,
  transcribeInterviewAudio,
} = require("../controllers/interviewController");

// ==========================================
// AI Insights
// GET /api/interviews/insights
// ==========================================
router.get("/insights", protect, getAIInsights);

// ==========================================
// Start a new interview
// POST /api/interviews/start
// ==========================================
router.post("/start", protect, startInterview);

// ==========================================
// Get all interviews of logged-in user
// GET /api/interviews
// ==========================================
router.get("/", protect, getMyInterviews);

// ==========================================
// Transcribe interview audio
// POST /api/interviews/:id/transcribe
// ==========================================
router.post(
  "/:id/transcribe",
  protect,
  upload.single("audio"),
  transcribeInterviewAudio
);

// ==========================================
// Get interview by ID
// GET /api/interviews/:id
// ==========================================
router.get("/:id", protect, getInterviewById);

// ==========================================
// Submit answer for a question
// POST /api/interviews/:id/answer
// ==========================================
router.post("/:id/answer", protect, submitAnswer);

module.exports = router;