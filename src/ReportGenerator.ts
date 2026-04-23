import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export const generatePedagogicalPDF = async (municipalityName: string, schoolsData: any[], municipalStats: any) => {
  const element = document.getElementById('pedagogical-report-template');
  if (!element) return;

  // Make it visible temporarily for capturing
  element.style.display = 'block';
  element.style.position = 'absolute';
  element.style.left = '-9999px';
  element.style.top = '0';

  try {
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      windowWidth: 800
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`Relatorio_Pedagogico_${municipalityName}_2026.pdf`);
  } catch (error) {
    console.error('Error generating PDF:', error);
  } finally {
    // Hide it again
    element.style.display = 'none';
  }
};
