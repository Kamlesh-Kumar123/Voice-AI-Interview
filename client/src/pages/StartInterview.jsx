import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function StartInterview() {
  const navigate = useNavigate();

  const [field, setField] = useState("");
  const [level, setLevel] = useState("Beginner");
  const [loading, setLoading] = useState(false);

  const handleStart = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await API.post("/interviews/start", {
        field,
        level,
      });

      // Save interview
      localStorage.setItem(
        "currentInterview",
        JSON.stringify(res.data.interview)
      );

      alert("Interview Created Successfully");

      navigate("/interview");

    } catch (error) {
      alert(error.response?.data?.message || "Failed to start interview");
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        width: "500px",
        margin: "50px auto",
      }}
    >
      <h1>Start AI Interview</h1>

      <form onSubmit={handleStart}>
        <input
          type="text"
          placeholder="Enter Field (Example: Web Development)"
          value={field}
          onChange={(e) => setField(e.target.value)}
          required
        />

        <br />
        <br />

        <select
          value={level}
          onChange={(e) => setLevel(e.target.value)}
        >
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>

        <br />
        <br />

        <button type="submit">
          {loading ? "Generating Questions..." : "Start Interview"}
        </button>
      </form>
    </div>
  );
}

export default StartInterview;