const { spawn } = require("child_process");
const path = require("path");

const transcribeAudio = (audioPath) => {
  return new Promise((resolve, reject) => {
    const pythonScript = path.join(
      __dirname,
      "..",
      "python",
      "transcribe.py"
    );

    const python = spawn("python", [pythonScript, audioPath]);

    let result = "";
    let error = "";

    python.stdout.on("data", (data) => {
      result += data.toString();
    });

    python.stderr.on("data", (data) => {
      error += data.toString();
    });

    python.on("close", (code) => {
      if (code !== 0) {
        return reject(error);
      }

      try {
        const response = JSON.parse(result);

        if (!response.success) {
          return reject(response.error);
        }

        resolve(response.transcript);
      } catch (err) {
        reject(err);
      }
    });
  });
};

module.exports = transcribeAudio;