import { useEffect } from "react";
import API from "../services/api";
import useRecorder from "../hooks/useRecorder";

const VoiceRecorder = ({ interviewId, onTranscript }) => {
  const {
    recording,
    audioBlob,
    startRecording,
    stopRecording,
  } = useRecorder();

  const uploadAudio = async () => {
    if (!audioBlob) return;

    try {
      const formData = new FormData();

      formData.append("audio", audioBlob, "answer.webm");

      const res = await API.post(
        `/interviews/${interviewId}/transcribe`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      onTranscript(res.data.transcript);
    } catch (err) {
      console.error(err);
      alert("Failed to transcribe audio.");
    }
  };

  useEffect(() => {
    if (audioBlob) {
      uploadAudio();
    }
  }, [audioBlob]);

  return (
    <div className="flex gap-4 mt-4">
      {!recording ? (
        <button
          onClick={startRecording}
          className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-lg"
        >
          🎤 Start Recording
        </button>
      ) : (
        <button
          onClick={stopRecording}
          className="bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-lg"
        >
          ⏹ Stop Recording
        </button>
      )}
    </div>
  );
};

export default VoiceRecorder;