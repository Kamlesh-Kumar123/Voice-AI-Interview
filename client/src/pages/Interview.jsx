import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import useTextToSpeech from "../hooks/useTextToSpeech";
import VoiceRecorder from "../components/VoiceRecorder";

function Interview() {
  const navigate = useNavigate();

  const interview = JSON.parse(localStorage.getItem("currentInterview"));

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const currentQuestionText =
    interview?.questions?.[currentQuestion]?.question || "";

  const { speakAgain } = useTextToSpeech(currentQuestionText);

  const submitAnswer = async () => {
    if (!answer.trim()) {
      alert("Please enter an answer");
      return;
    }

    setLoading(true);

    try {
      const question = interview.questions[currentQuestion];

      const res = await API.post(
        `/interviews/${interview._id}/answer`,
        {
          questionId: question._id,
          answer,
        }
      );

      alert(
        `Score: ${res.data.question.score}/10\n\nFeedback:\n${res.data.question.feedback}`
      );

      interview.questions[currentQuestion] = res.data.question;
      interview.totalScore = res.data.totalScore;

      localStorage.setItem(
        "currentInterview",
        JSON.stringify(interview)
      );

      setAnswer("");

      if (currentQuestion < interview.questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        navigate("/result");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center p-6">
      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-4xl">

        <h2 className="text-3xl font-bold mb-2">
          AI Mock Interview
        </h2>

        <p className="text-gray-500 mb-6">
          Question {currentQuestion + 1} of {interview.questions.length}
        </p>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-5 rounded-lg">

          <div className="flex justify-between items-center">

            <h3 className="text-xl font-semibold">
              {interview.questions[currentQuestion].question}
            </h3>

            <button
              onClick={speakAgain}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              🔊 Speak Again
            </button>

          </div>

        </div>

        <textarea
          className="w-full mt-6 border rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows="8"
          placeholder="Write your answer here or record your voice..."
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        />

        <div className="mt-5">
          <VoiceRecorder
            interviewId={interview._id}
            token={localStorage.getItem("token")}
            onTranscript={(text) => setAnswer(text)}
          />
        </div>

        <div className="mt-5">
          <p className="text-gray-600">
            🎤 Click <b>Start Recording</b>, answer the question, then click
            <b> Stop Recording</b> and <b>Upload & Transcribe</b>.
            The transcript will automatically appear in the text box above.
          </p>
        </div>

        <div className="flex gap-4 mt-6">

          <button
            onClick={submitAnswer}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg disabled:bg-gray-400"
          >
            {loading ? "Checking..." : "Submit Answer"}
          </button>

        </div>

      </div>
    </div>
  );
}

export default Interview;