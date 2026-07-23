import { jsPDF } from "jspdf";

const generateReport = (interview) => {
  const doc = new jsPDF();

  let y = 20;

  // Title
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("AI MOCK INTERVIEW REPORT", 20, y);

  y += 15;

  // Interview Details
  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");

  doc.text(`Field: ${interview.field}`, 20, y);
  y += 10;

  doc.text(`Level: ${interview.level}`, 20, y);
  y += 10;

  doc.text(`Total Score: ${interview.totalScore}`, 20, y);
  y += 15;

  // Questions
  doc.setFont("helvetica", "bold");
  doc.text("Questions & Feedback", 20, y);

  y += 10;

  interview.questions.forEach((q, index) => {
    // Add new page if needed
    if (y > 250) {
      doc.addPage();
      y = 20;
    }

    doc.setFont("helvetica", "bold");
    doc.text(`Question ${index + 1}`, 20, y);

    y += 8;

    doc.setFont("helvetica", "normal");

    const questionLines = doc.splitTextToSize(
      `Question: ${q.question}`,
      170
    );

    doc.text(questionLines, 20, y);

    y += questionLines.length * 7;

    const answerLines = doc.splitTextToSize(
      `Answer: ${q.answer || "Not Answered"}`,
      170
    );

    doc.text(answerLines, 20, y);

    y += answerLines.length * 7;

    doc.text(`Score: ${q.score}/10`, 20, y);

    y += 8;

    const feedbackLines = doc.splitTextToSize(
      `Feedback: ${q.feedback || "No Feedback"}`,
      170
    );

    doc.text(feedbackLines, 20, y);

    y += feedbackLines.length * 10;
  });

  doc.save("Interview_Report.pdf");
};

export default generateReport;