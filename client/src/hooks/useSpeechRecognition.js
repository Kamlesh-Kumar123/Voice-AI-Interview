import { useEffect, useRef, useState } from "react";

function useSpeechRecognition() {
  const recognitionRef = useRef(null);

  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.log("❌ Speech Recognition not supported");
      return;
    }

    console.log("✅ Speech Recognition Supported");

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onstart = () => {
      console.log("🎤 Recording Started");
      setIsListening(true);
    };

    recognition.onend = () => {
      console.log("🛑 Recording Ended");
      setIsListening(false);
    };

    recognition.onerror = (event) => {
      console.log("❌ Error:", event.error);
    };

    recognition.onresult = (event) => {
      let text = "";

      for (let i = 0; i < event.results.length; i++) {
        text += event.results[i][0].transcript + " ";
      }

      console.log("📝 Transcript:", text);

      setTranscript(text.trim());
    };

    recognitionRef.current = recognition;
  }, []);

  const startListening = () => {
    console.log("▶️ Start button clicked");

    try {
      recognitionRef.current?.start();
    } catch (err) {
      console.log("Start Error:", err);
    }
  };

  const stopListening = () => {
    console.log("⏹ Stop button clicked");
    recognitionRef.current?.stop();
  };

  return {
    transcript,
    isListening,
    startListening,
    stopListening,
    setTranscript,
  };
}

export default useSpeechRecognition;