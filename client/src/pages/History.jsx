import { useEffect, useState } from "react";
import API from "../services/api";

function History() {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await API.get("/interviews");
      setInterviews(res.data);
    } catch (err) {
      console.log(err);
    }

    setLoading(false);
  };

  if (loading) {
    return (
      <div className="flex justify-center mt-20 text-2xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-10">
      <h1 className="text-4xl font-bold mb-8">
        Interview History
      </h1>

      {interviews.length === 0 ? (
        <h2>No interviews found.</h2>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {interviews.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h2 className="text-2xl font-bold">
                {item.field}
              </h2>

              <p className="mt-2 text-gray-600">
                Level: {item.level}
              </p>

              <p className="mt-2">
                Score:
                <span className="font-bold text-blue-600">
                  {" "}
                  {item.totalScore}/50
                </span>
              </p>

              <p className="text-gray-500 mt-3">
                {new Date(item.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default History;