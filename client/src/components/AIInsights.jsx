import { useEffect, useState } from "react";
import API from "../services/api";

function AIInsights() {
  const [insights, setInsights] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInsights();
  }, []);

  const fetchInsights = async () => {
    try {
      const res = await API.get("/interviews/insights");
      setInsights(res.data.insights);
    } catch (error) {
      console.error(error);
      setInsights("Unable to load AI insights at the moment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 mt-10">
      <h2 className="text-2xl font-bold text-blue-600 mb-4">
        🤖 AI Career Coach
      </h2>

      {loading ? (
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-500">Generating AI insights...</p>
        </div>
      ) : (
        <div className="whitespace-pre-wrap text-gray-700 leading-8">
          {insights}
        </div>
      )}
    </div>
  );
}

export default AIInsights;