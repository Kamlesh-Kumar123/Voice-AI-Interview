import { useRef, useState } from "react";

const useRecorder = () => {
  const mediaRecorder = useRef(null);
  const chunks = useRef([]);

  const [recording, setRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState(null);

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: true,
    });

    mediaRecorder.current = new MediaRecorder(stream);

    chunks.current = [];

    mediaRecorder.current.ondataavailable = (event) => {
      chunks.current.push(event.data);
    };

    mediaRecorder.current.onstop = () => {
      const blob = new Blob(chunks.current, {
        type: "audio/webm",
      });

      setAudioBlob(blob);
    };

    mediaRecorder.current.start();
    setRecording(true);
  };

  const stopRecording = () => {
    mediaRecorder.current.stop();
    setRecording(false);
  };

  return {
    recording,
    audioBlob,
    startRecording,
    stopRecording,
  };
};

export default useRecorder;