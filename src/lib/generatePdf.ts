import { jsPDF } from "jspdf";

export const generateTestReportPDF = (results: any) => {
  const doc = new jsPDF();
  
  // Header
  doc.setFontSize(22);
  doc.setTextColor(37, 99, 235); // #2563EB
  doc.text("Rapport de Tests Unitaires et d'Intégration", 20, 20);
  
  doc.setFontSize(12);
  doc.setTextColor(100);
  doc.text(`Date du rapport: ${new Date().toLocaleDateString()}`, 20, 30);
  doc.text(`Projet: T-Link Télécom`, 20, 37);

  let y = 50;

  // Summary
  doc.setFontSize(16);
  doc.setTextColor(0);
  doc.text("Résumé des résultats", 20, y);
  y += 10;
  
  doc.setFontSize(12);
  doc.text(`Total des tests: ${results.numTotalTests || 0}`, 25, y);
  y += 7;
  doc.setTextColor(34, 197, 94); // Green
  doc.text(`Réussis: ${results.numPassedTests || 0}`, 25, y);
  y += 7;
  doc.setTextColor(239, 68, 68); // Red
  doc.text(`Échoués: ${results.numFailedTests || 0}`, 25, y);
  y += 15;

  // Details
  doc.setFontSize(16);
  doc.setTextColor(0);
  doc.text("Détails par fichier", 20, y);
  y += 10;

  results.testResults?.forEach((suite: any) => {
    if (y > 270) {
      doc.addPage();
      y = 20;
    }
    
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(50);
    const fileName = suite.name.split('/').pop();
    doc.text(`Fichier: ${fileName}`, 25, y);
    y += 7;

    suite.assertionResults?.forEach((test: any) => {
      if (y > 270) {
        doc.addPage();
        y = 20;
      }
      
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      const statusIcon = test.status === "passed" ? "[PASS]" : "[FAIL]";
      doc.setTextColor(test.status === "passed" ? [34, 197, 94] : [239, 68, 68]);
      doc.text(`${statusIcon} ${test.title}`, 30, y);
      y += 6;
    });
    
    y += 5;
  });

  doc.save("rapport-tests-tlink.pdf");
};
