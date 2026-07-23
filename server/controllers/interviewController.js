const transcribeAudio = require("../utils/whisper");
const fs = require("fs");
const Interview = require("../models/Interview");
const groq = require("../config/groq");

// ==========================================
// Start Interview
// ==========================================

const startInterview = async (req, res) => {
  try {
    const { field, level } = req.body;

    if (!field || !level) {
      return res.status(400).json({
        message: "Field and level are required",
      });
    }

    const prompt = `
Generate exactly 5 ${level} interview questions for ${field}.

Return ONLY a valid JSON array.

Example:
[
  "Question 1",
  "Question 2",
  "Question 3",
  "Question 4",
  "Question 5"
]
`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
    });

    const aiResponse = completion.choices[0].message.content
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const questionArray = JSON.parse(aiResponse);

    const questions = questionArray.map((q) => ({
      question: q,
    }));

    const interview = await Interview.create({
      user: req.user.id,
      field,
      level,
      questions,
    });

    res.status(201).json({
      message: "Interview created successfully",
      interview,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};

// ==========================================
// Get Interview By ID
// ==========================================

const getInterviewById = async (req, res) => {
  try {
    const interview = await Interview.findById(req.params.id);

    if (!interview) {
      return res.status(404).json({
        message: "Interview not found",
      });
    }

    if (interview.user.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Access denied",
      });
    }

    res.status(200).json(interview);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};

// ==========================================
// Submit Answer & AI Evaluation
// ==========================================

const submitAnswer = async (req, res) => {
  try {
    const { questionId, answer } = req.body;

    if (!questionId || !answer) {
      return res.status(400).json({
        message: "Question ID and answer are required",
      });
    }

    const interview = await Interview.findById(req.params.id);

    if (!interview) {
      return res.status(404).json({
        message: "Interview not found",
      });
    }

    if (interview.user.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Access denied",
      });
    }

    const question = interview.questions.id(questionId);

    if (!question) {
      return res.status(404).json({
        message: "Question not found",
      });
    }

    const prompt = `
You are an expert technical interviewer.

Question:
${question.question}

Candidate Answer:
${answer}

Evaluate the answer.

Give a score between 0 and 10.

Return ONLY valid JSON in this format:

{
  "score": 8,
  "feedback": "Your feedback here"
}
`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.3,
    });

    const aiResponse = completion.choices[0].message.content
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const evaluation = JSON.parse(aiResponse);

    question.answer = answer;
    question.score = evaluation.score;
    question.feedback = evaluation.feedback;

    // Calculate total score
    interview.totalScore = interview.questions.reduce(
      (sum, q) => sum + (q.score || 0),
      0
    );

    // Mark interview as completed
    const allAnswered = interview.questions.every(
      (q) => q.answer && q.answer.trim() !== ""
    );

    if (allAnswered) {
      interview.status = "Completed";
    }

    await interview.save();

    res.status(200).json({
      message: "Answer evaluated successfully",
      question,
      totalScore: interview.totalScore,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};

// ==========================================
// Get My Interviews
// ==========================================

const getMyInterviews = async (req, res) => {
  try {
    const interviews = await Interview.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json(interviews);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

// ==========================================
// AI Interview Insights
// ==========================================

const getAIInsights = async (req, res) => {
  try {
    const interviews = await Interview.find({
      user: req.user.id,
      status: "Completed",
    });

    if (interviews.length === 0) {
      return res.status(200).json({
        insights:
          "No completed interviews found yet. Complete your first interview to receive AI-powered insights.",
      });
    }

    let interviewSummary = "";

    interviews.forEach((interview, index) => {
      interviewSummary += `
Interview ${index + 1}
Field: ${interview.field}
Level: ${interview.level}
Total Score: ${interview.totalScore}

`;

      interview.questions.forEach((q, i) => {
        interviewSummary += `
Question ${i + 1}: ${q.question}
Answer: ${q.answer || "Not Answered"}
Score: ${q.score || 0}/10
Feedback: ${q.feedback || "No Feedback"}

`;
      });
    });

    const prompt = `
You are an expert AI interview coach.

Analyze the candidate's interview history below.

${interviewSummary}

Generate a report with the following sections:

1. Overall Performance
2. Strengths
3. Weaknesses
4. Recommended Topics to Practice
5. Final Motivation

Keep the response under 250 words.
`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.4,
    });

    const insights = completion.choices[0].message.content;

    res.status(200).json({
      insights,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};


const transcribeInterviewAudio = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Audio file not uploaded",
      });
    }

    const transcript = await transcribeAudio(req.file.path);

    fs.unlinkSync(req.file.path);

    res.status(200).json({
      transcript,
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Transcription failed",
    });
  }
};


module.exports = {
  startInterview,
  getInterviewById,
  submitAnswer,
  getMyInterviews,
  getAIInsights,
  transcribeInterviewAudio,
};