import { useNavigate } from "react-router-dom";
import generateReport from "../utils/generateReport";

function Result() {
  const navigate = useNavigate();

  const interview = JSON.parse(
    localStorage.getItem("currentInterview")
  );

  if (!interview) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <h2 className="text-2xl font-bold text-red-600">
          No Interview Found
        </h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-xl p-8">

        <h1 className="text-4xl font-bold text-center text-green-600">
          🎉 Interview Completed
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Congratulations! Here is your interview performance.
        </p>

        {/* Score Card */}
        <div className="mt-8 bg-blue-50 border-l-4 border-blue-600 rounded-lg p-6">
          <h2 className="text-3xl font-bold text-blue-700">
            Total Score: {interview.totalScore}
          </h2>

          <p className="mt-2 text-gray-600">
            Field: <span className="font-semibold">{interview.field}</span>
          </p>

          <p className="text-gray-600">
            Level: <span className="font-semibold">{interview.level}</span>
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 mt-8">

          <button
            onClick={() => generateReport(interview)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
          >
            📥 Download Report
          </button>

          <button
            onClick={() => navigate("/dashboard")}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold"
          >
            🏠 Back to Dashboard
          </button>

        </div>

        {/* Questions */}
        <div className="mt-10">

          <h2 className="text-2xl font-bold mb-6">
            Interview Summary
          </h2>

          {interview.questions.map((q, index) => (
            <div
              key={q._id || index}
              className="bg-gray-50 border rounded-xl p-6 mb-6 shadow-sm"
            >

              <h3 className="text-xl font-bold text-blue-600 mb-4">
                Question {index + 1}
              </h3>

              <p className="mb-3">
                <span className="font-semibold">
                  Question:
                </span>{" "}
                {q.question}
              </p>

              <p className="mb-3">
                <span className="font-semibold">
                  Your Answer:
                </span>{" "}
                {q.answer || "No Answer"}
              </p>

              <p className="mb-3">
                <span className="font-semibold">
                  Score:
                </span>{" "}
                <span className="text-green-600 font-bold">
                  {q.score}/10
                </span>
              </p>

              <p>
                <span className="font-semibold">
                  Feedback:
                </span>{" "}
                {q.feedback}
              </p>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

export default Result;