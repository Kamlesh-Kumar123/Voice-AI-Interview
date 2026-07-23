import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import PerformanceChart from "../components/PerformanceChart";
import AIInsights from "../components/AIInsights";

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [stats, setStats] = useState({
    total: 0,
    average: 0,
    best: 0,
  });

  const [interviews, setInterviews] = useState([]);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await API.get("/interviews");
      const interviewData = res.data;

      setInterviews(interviewData);

      if (interviewData.length === 0) {
        setStats({
          total: 0,
          average: 0,
          best: 0,
        });
        return;
      }

      const total = interviewData.length;

      const totalScore = interviewData.reduce(
        (sum, interview) => sum + interview.totalScore,
        0
      );

      const average = (totalScore / total).toFixed(1);

      const best = Math.max(
        ...interviewData.map((interview) => interview.totalScore)
      );

      setStats({
        total,
        average,
        best,
      });
    } catch (err) {
      console.log(err);
    }
  };

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const averagePercentage = Math.min(
    100,
    ((Number(stats.average) || 0) / 50) * 100
  );

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Navbar */}
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">
            🎤 AI Mock Interview
          </h1>

          <button
            onClick={logout}
            className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto p-8">
        {/* Welcome */}
        <h2 className="text-4xl font-bold">
          Welcome, {user?.name} 👋
        </h2>

        <p className="text-gray-500 mt-2">
          Practice consistently and improve your interview skills.
        </p>

        {/* Analytics Cards */}
        <div className="grid lg:grid-cols-3 gap-6 mt-10">
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
            <p className="text-gray-500">📄 Total Interviews</p>

            <h2 className="text-5xl font-bold text-blue-600 mt-3">
              {stats.total}
            </h2>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
            <p className="text-gray-500">📊 Average Score</p>

            <h2 className="text-5xl font-bold text-green-600 mt-3">
              {stats.average}/50
            </h2>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
            <p className="text-gray-500">🏆 Best Score</p>

            <h2 className="text-5xl font-bold text-yellow-500 mt-3">
              {stats.best}/50
            </h2>
          </div>
        </div>

        {/* Performance Overview */}
        <div className="bg-white rounded-xl shadow-lg p-8 mt-10">
          <h2 className="text-2xl font-bold">
            📈 Performance Overview
          </h2>

          <p className="text-gray-500 mt-2">
            Your current average interview score.
          </p>

          <div className="w-full bg-gray-200 rounded-full h-5 mt-6">
            <div
              className="bg-green-500 h-5 rounded-full transition-all duration-700"
              style={{
                width: `${averagePercentage}%`,
              }}
            ></div>
          </div>

          <div className="flex justify-between mt-3 text-gray-600">
            <span>0</span>
            <span>{stats.average}/50</span>
            <span>50</span>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-8 mt-10">
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition">
            <h2 className="text-2xl font-bold">
              🎤 Start Interview
            </h2>

            <p className="mt-3 text-gray-500">
              Begin a new AI-powered mock interview.
            </p>

            <button
              onClick={() => navigate("/start")}
              className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
            >
              Start Now
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition">
            <h2 className="text-2xl font-bold">
              📜 Interview History
            </h2>

            <p className="mt-3 text-gray-500">
              Review all your previous interview attempts.
            </p>

            <button
              onClick={() => navigate("/history")}
              className="mt-6 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg"
            >
              View History
            </button>
          </div>
        </div>

        {/* Performance Charts */}
        <div className="mt-10">
          <PerformanceChart interviews={interviews} />
        </div>

        {/* AI Insights */}
        <div className="mt-10">
          <AIInsights />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;