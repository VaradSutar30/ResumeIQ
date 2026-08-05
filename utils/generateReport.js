import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function generateReport(result) {
  const doc = new jsPDF();

  doc.setFontSize(24);
  doc.text("Resume Analysis Report", 20, 20);

  doc.setFontSize(16);
  doc.text(`ATS Score : ${result.atsScore}%`, 20, 35);
  doc.text(`Overall Rating : ${result.overallRating}`, 20, 45);

  doc.setFontSize(14);
  doc.text("Summary", 20, 60);

  doc.setFontSize(11);
  doc.text(result.summary, 20, 70, {
    maxWidth: 170,
  });

  autoTable(doc, {
    startY: 95,

    head: [["Matched Skills"]],

    body: result.matchedSkills.map((skill) => [skill]),
  });

  autoTable(doc, {
    startY: doc.lastAutoTable.finalY + 10,

    head: [["Missing Skills"]],

    body: result.missingSkills.map((skill) => [skill]),
  });

  autoTable(doc, {
    startY: doc.lastAutoTable.finalY + 10,

    head: [["AI Suggestions"]],

    body: result.suggestions.map((item) => [item]),
  });

  doc.save("Resume-Analysis-Report.pdf");
}