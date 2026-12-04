import { jsPDF } from 'jspdf';
import { pickLang } from '../data/i18n';
import { PROFILE, PROJECTS, SKILL_BRANCHES } from '../data/portfolioData';

/**
 * Generates and directly downloads a clean, ATS-friendly A4 PDF CV
 * matching the currently selected language ('id' or 'en').
 */
export function downloadCvPdf(lang = 'id') {
  const isId = lang === 'id';
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 16;
  const contentWidth = pageWidth - marginX * 2;
  let y = 18;

  const ensureSpace = (needed = 12) => {
    if (y + needed > pageHeight - 16) {
      doc.addPage();
      y = 18;
    }
  };

  const addSectionTitle = (title) => {
    ensureSpace(14);
    y += 3;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(37, 99, 235);
    doc.text(title.toUpperCase(), marginX, y);
    y += 2;
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.35);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 5.5;
  };

  const addWrappedText = (text, { fontSize = 9.5, color = [30, 41, 59], bold = false, lineHeight = 4.4 } = {}) => {
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(text, contentWidth);
    lines.forEach((line) => {
      ensureSpace(lineHeight + 2);
      doc.text(line, marginX, y);
      y += lineHeight;
    });
  };

  // --- HEADER ---
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(15, 23, 42);
  doc.text(PROFILE.name, marginX, y);
  y += 6.5;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`${pickLang(PROFILE.role, lang)}  •  ${pickLang(PROFILE.status, lang)}`, marginX, y);
  y += 5.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  doc.text(
    `Email: faridarrasyd20@gmail.com   |   GitHub: github.com/SeikaaL   |   Portfolio: seikaal.github.io`,
    marginX,
    y
  );
  y += 3.5;

  doc.setDrawColor(37, 99, 235);
  doc.setLineWidth(0.6);
  doc.line(marginX, y, pageWidth - marginX, y);
  y += 5;

  // --- PROFILE SUMMARY ---
  addSectionTitle(isId ? 'Ringkasan Profil' : 'Profile Summary');
  addWrappedText(pickLang(PROFILE.bio, lang), { fontSize: 9.5, lineHeight: 4.5 });
  y += 2;

  // --- EDUCATION ---
  addSectionTitle(isId ? 'Pendidikan' : 'Education');
  addWrappedText(pickLang(PROFILE.university, lang), { fontSize: 10, bold: true, color: [15, 23, 42], lineHeight: 4.5 });
  addWrappedText(
    isId
      ? 'Fokus Minat: Pengembangan Game 2D/2.5D (Godot Engine), Algoritma & Struktur Data, Pemrograman Berorientasi Objek (Java & Python), dan Pipeline Aset Pixel Art (Aseprite).'
      : 'Focus Areas: 2D/2.5D Game Development (Godot Engine), Algorithms & Data Structures, Object-Oriented Programming (Java & Python), and Pixel Art Asset Pipelines (Aseprite).',
    { fontSize: 9, color: [71, 85, 105], lineHeight: 4.3 }
  );
  y += 2;

  // --- CORE TECH STACK ---
  addSectionTitle(isId ? 'Keahlian Utama' : 'Core Tech Stack');
  SKILL_BRANCHES.forEach((branch) => {
    const nodeNames = branch.nodes.map((n) => pickLang(n.name, lang)).join(' • ');
    addWrappedText(`${branch.title}: ${nodeNames}`, { fontSize: 9.2, lineHeight: 4.4 });
  });
  y += 2;

  // --- FEATURED PROJECTS ---
  addSectionTitle(isId ? 'Proyek Terpilih' : 'Featured Projects');
  PROJECTS.forEach((proj) => {
    ensureSpace(18);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.text(`${proj.title} (${proj.engine})`, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139);
    doc.text(proj.year, pageWidth - marginX, y, { align: 'right' });
    y += 4.3;

    addWrappedText(pickLang(proj.summary, lang), { fontSize: 9, color: [51, 65, 85], lineHeight: 4.2 });

    const links = [proj.repoUrl, proj.liveUrl].filter(Boolean).join('  |  ');
    if (links) {
      addWrappedText(links, { fontSize: 8.2, color: [37, 99, 235], lineHeight: 4 });
    }
    y += 2.2;
  });

  doc.save(isId ? 'CV_Farid_Arrasyid_ID.pdf' : 'CV_Farid_Arrasyid_EN.pdf');
}
