import { Code2, ExternalLink, FileDown, GraduationCap, Mail, MapPin, Printer, Sparkles } from 'lucide-react';
import { pickLang } from '../../data/i18n';
import { PROFILE, PROJECTS, SKILL_BRANCHES } from '../../data/portfolioData';
import { downloadCvPdf } from '../../utils/cvPdfGenerator';
import { soundEngine } from '../../utils/soundEngine';

export default function CvQuickViewApp({ lang = 'id', onOpenApp }) {
  const isId = lang === 'id';

  const handleDownloadPdf = () => {
    soundEngine.questComplete();
    downloadCvPdf(lang);
  };

  const handlePrintPdf = () => {
    soundEngine.openApp();
    window.print();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      {/* Action Bar (hidden when printing PDF) */}
      <div
        className="no-print"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '10px',
          padding: '10px 14px',
          borderRadius: '11px',
          background: 'rgba(88, 214, 141, 0.12)',
          border: '1.5px solid rgba(88, 214, 141, 0.45)',
        }}
      >
        <div style={{ fontSize: '12.5px', color: '#e8faef', flex: '1 1 240px' }}>
          {isId
            ? 'Tampilan ringkas 1 halaman untuk rekruter/dosen. Klik Download PDF untuk mengunduh langsung file .pdf!'
            : 'Concise 1-page view for recruiters & lecturers. Click Download PDF to save a clean .pdf file directly!'}
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button type="button" className="pixel-btn" onClick={handleDownloadPdf}>
            <FileDown size={15} /> {isId ? 'Download PDF' : 'Download PDF'}
          </button>
          <button type="button" className="pixel-btn secondary" onClick={handlePrintPdf}>
            <Printer size={15} /> {isId ? 'Cetak' : 'Print'}
          </button>
        </div>
      </div>

      {/* Printable 1-Page CV Document */}
      <article
        className="cv-sheet"
        style={{
          padding: '22px',
          borderRadius: '14px',
          background: '#181222',
          border: '1.5px solid #4f3c66',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
        }}
      >
        {/* Header */}
        <header
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: '14px',
            paddingBottom: '14px',
            borderBottom: '2px solid #4e3b64',
          }}
        >
          <div>
            <h1 style={{ margin: 0, fontSize: '24px', color: '#fff5df', letterSpacing: '0.3px' }}>
              {PROFILE.name}
            </h1>
            <div style={{ fontSize: '14.5px', fontWeight: 600, color: '#f5b95b', marginTop: '3px' }}>
              {pickLang(PROFILE.role, lang)} — {pickLang(PROFILE.status, lang)}
            </div>
            <div
              style={{
                display: 'flex',
                gap: '14px',
                flexWrap: 'wrap',
                marginTop: '8px',
                fontSize: '12.5px',
                color: '#d4c4e3',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <Mail size={13} color="#f5b95b" /> faridarrasyd20@gmail.com
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <Code2 size={13} color="#9cd0ff" /> github.com/SeikaaL
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <MapPin size={13} color="#f472b6" /> {PROFILE.location}
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              gap: '4px',
              fontSize: '12px',
              color: '#b8a6ca',
            }}
          >
            <a
              href="https://seikaal.github.io/"
              target="_blank"
              rel="noreferrer"
              style={{ color: '#58d68d', fontWeight: 700, textDecoration: 'none' }}
            >
              seikaal.github.io
            </a>
            <a
              href="https://seikaal.github.io/WarisanRasa/"
              target="_blank"
              rel="noreferrer"
              style={{ color: '#9cd0ff', textDecoration: 'none' }}
            >
              seikaal.github.io/WarisanRasa
            </a>
          </div>
        </header>

        {/* Summary */}
        <section>
          <h2
            style={{
              margin: '0 0 6px 0',
              fontFamily: 'var(--font-pixel)',
              fontSize: '11px',
              color: '#f5b95b',
            }}
          >
            {isId ? 'RINGKASAN PROFIL' : 'PROFILE SUMMARY'}
          </h2>
          <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.6, color: '#efe5d6' }}>
            {pickLang(PROFILE.bio, lang)}
          </p>
        </section>

        {/* Education & Core Stack Two-Column */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '16px',
          }}
        >
          <section
            style={{
              padding: '13px',
              borderRadius: '10px',
              background: '#231a30',
              border: '1px solid #47365d',
            }}
          >
            <h2
              style={{
                margin: '0 0 8px 0',
                fontFamily: 'var(--font-pixel)',
                fontSize: '10.5px',
                color: '#58d68d',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <GraduationCap size={14} /> {isId ? 'PENDIDIKAN' : 'EDUCATION'}
            </h2>
            <div style={{ fontWeight: 700, fontSize: '14px', color: '#fff5df' }}>
              {pickLang(PROFILE.university, lang)}
            </div>
            <div style={{ fontSize: '12px', color: '#cbbad9', marginTop: '4px', lineHeight: 1.5 }}>
              {isId
                ? 'Fokus minat: Pengembangan Game 2D/2.5D, Algoritma & Struktur Data, Pemrograman Berorientasi Objek (Java & Python), serta Pipeline Aset Pixel Art.'
                : 'Focus areas: 2D/2.5D Game Development, Algorithms & Data Structures, Object-Oriented Programming (Java & Python), and Pixel Art Asset Pipelines.'}
            </div>
          </section>

          <section
            style={{
              padding: '13px',
              borderRadius: '10px',
              background: '#231a30',
              border: '1px solid #47365d',
            }}
          >
            <h2
              style={{
                margin: '0 0 8px 0',
                fontFamily: 'var(--font-pixel)',
                fontSize: '10.5px',
                color: '#9cd0ff',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <Sparkles size={14} /> {isId ? 'KEAHLIAN UTAMA' : 'CORE TECH STACK'}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '12.5px', color: '#e6dbf0' }}>
              {SKILL_BRANCHES.map((b) => (
                <div key={b.id}>
                  <strong style={{ color: b.color }}>{b.title}:</strong>{' '}
                  {b.nodes.map((n) => pickLang(n.name, lang)).join(' • ')}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Featured Projects List */}
        <section>
          <h2
            style={{
              margin: '0 0 10px 0',
              fontFamily: 'var(--font-pixel)',
              fontSize: '11px',
              color: '#a78bfa',
            }}
          >
            {isId ? 'PROYEK TERPILIH' : 'FEATURED PROJECTS'}
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {PROJECTS.map((proj) => (
              <div
                key={proj.id}
                style={{
                  padding: '12px 14px',
                  borderRadius: '10px',
                  background: '#231a30',
                  border: '1px solid #46355c',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px' }}>
                  <div style={{ fontWeight: 700, fontSize: '14px', color: '#fff5df' }}>
                    {proj.title}{' '}
                    <span style={{ fontSize: '12px', fontWeight: 500, color: proj.accent }}>
                      ({proj.engine})
                    </span>
                  </div>
                  <span style={{ fontSize: '11.5px', fontFamily: 'var(--font-mono)', color: '#b7a5ca' }}>
                    {proj.year}
                  </span>
                </div>
                <p style={{ margin: '5px 0 6px 0', fontSize: '12.5px', lineHeight: 1.5, color: '#dfd2ea' }}>
                  {pickLang(proj.summary, lang)}
                </p>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', fontSize: '11.5px' }}>
                  <a
                    href={proj.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: '#9cd0ff', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                  >
                    <ExternalLink size={12} /> {proj.repoUrl.replace('https://', '')}
                  </a>
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: '#58d68d', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                    >
                      <ExternalLink size={12} /> {proj.liveUrl.replace('https://', '')}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Footer Links (hidden in print) */}
        <div className="no-print" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button type="button" className="pixel-btn secondary" onClick={() => onOpenApp('projects')}>
            {isId ? 'Lihat Detail Proyek & Mini-Game' : 'Inspect Projects & Mini-Game'}
          </button>
          <button type="button" className="pixel-btn secondary" onClick={() => onOpenApp('contact')}>
            {isId ? 'Hubungi Farid' : 'Contact Farid'}
          </button>
        </div>
      </article>
    </div>
  );
}
