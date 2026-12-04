import { FileText, GraduationCap, MapPin, Sparkles, Star } from 'lucide-react';
import PixelSpriteCanvas from '../PixelSpriteCanvas';
import { pickLang } from '../../data/i18n';
import { PROFILE } from '../../data/portfolioData';

export default function ProfilePinboardApp({ lang = 'id', onOpenApp }) {
  const isId = lang === 'id';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {/* Top Character Sheet Banner */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '16px',
          padding: '16px',
          borderRadius: '14px',
          background: 'linear-gradient(135deg, rgba(61, 43, 82, 0.85), rgba(38, 28, 52, 0.95))',
          border: '2px solid #664e80',
        }}
      >
        <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
          <div
            style={{
              width: '88px',
              height: '88px',
              borderRadius: '14px',
              background: '#21182c',
              border: '3px solid #f5b95b',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow: '0 6px 0 rgba(12, 7, 18, 0.5)',
            }}
          >
            <PixelSpriteCanvas spriteKey="knight" size={70} fps={2.5} />
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <h2 style={{ margin: 0, fontFamily: 'var(--font-pixel)', fontSize: '16px', color: '#fff5df' }}>
                {PROFILE.name}
              </h2>
              <span
                style={{
                  fontFamily: 'var(--font-pixel)',
                  fontSize: '10px',
                  padding: '3px 8px',
                  borderRadius: '6px',
                  background: '#f5b95b',
                  color: '#201528',
                  fontWeight: 700,
                }}
              >
                LV.{PROFILE.level} DEV
              </span>
            </div>
            <div style={{ fontSize: '13.5px', fontWeight: 600, color: '#9cd0ff', marginTop: '4px' }}>
              {pickLang(PROFILE.role, lang)}
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                flexWrap: 'wrap',
                marginTop: '6px',
                fontSize: '12px',
                color: '#cbb8db',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <GraduationCap size={14} color="#58d68d" /> {pickLang(PROFILE.university, lang)}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <MapPin size={13} color="#f472b6" /> {PROFILE.location}
              </span>
            </div>
          </div>
        </div>

        {/* Quick 4-Card Summary Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
          {PROFILE.highlights.map((item, idx) => (
            <div
              key={idx}
              style={{
                padding: '9px 11px',
                borderRadius: '10px',
                background: 'rgba(22, 15, 31, 0.65)',
                border: '1.5px solid #4d3b62',
              }}
            >
              <div style={{ fontSize: '10.5px', color: '#b4a0c7' }}>{pickLang(item.label, lang)}</div>
              <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '11.5px', color: '#fde08d', marginTop: '3px' }}>
                {pickLang(item.value, lang)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bio + Core RPG Stats */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '16px',
        }}
      >
        <div
          style={{
            padding: '15px',
            borderRadius: '12px',
            background: '#281e36',
            border: '1.5px solid #4d3a63',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <div>
            <h3
              style={{
                margin: '0 0 8px 0',
                fontFamily: 'var(--font-pixel)',
                fontSize: '12px',
                color: '#f5b95b',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <Sparkles size={14} /> {isId ? 'TENTANG SAYA' : 'ABOUT ME'}
            </h3>
            <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.65, color: '#efe4d3' }}>
              {pickLang(PROFILE.bio, lang)}
            </p>
          </div>

          <div
            style={{
              padding: '10px 12px',
              borderRadius: '9px',
              background: 'rgba(245, 185, 91, 0.12)',
              borderLeft: '3px solid #f5b95b',
              fontSize: '12.5px',
              fontStyle: 'italic',
              color: '#ffe8bd',
            }}
          >
            {pickLang(PROFILE.motto, lang)}
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button type="button" className="pixel-btn" onClick={() => onOpenApp('projects')}>
              {isId ? 'Lihat Proyek & Mini-Game' : 'Projects & Mini-Game'}
            </button>
            <button type="button" className="pixel-btn secondary" onClick={() => onOpenApp('cv')}>
              <FileText size={14} /> {isId ? 'CV Ringkas / PDF' : 'Quick CV / PDF'}
            </button>
          </div>

          {/* Mini Real Asset Strip from Warisan Rasa */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
              flexWrap: 'wrap',
              padding: '9px 11px',
              borderRadius: '10px',
              background: '#1c1428',
              border: '1.5px solid #4d3b63',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
              <img
                src="assets/warisan-rasa/app_icon.png"
                alt="Warisan Rasa Icon"
                className="pixel-canvas"
                style={{ width: '36px', height: '36px', borderRadius: '6px' }}
              />
              <div>
                <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '10px', color: '#58d68d' }}>
                  {isId ? 'RILIS TERBARU: WARISAN RASA v1.1.0' : 'LATEST RELEASE: WARISAN RASA v1.1.0'}
                </div>
                <div style={{ fontSize: '11.5px', color: '#cbbad9' }}>
                  {isId ? '2D Pixel Art RPG Nusantara (Godot 4 & Aseprite)' : '2D Pixel Art Nusantara RPG (Godot 4 & Aseprite)'}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '4px' }}>
              {['dish_rendang.png', 'dish_nasi_goreng.png', 'dish_pempek.png', 'dish_gudeg.png'].map((file) => (
                <img
                  key={file}
                  src={`assets/warisan-rasa/${file}`}
                  alt={file}
                  className="pixel-canvas"
                  style={{ width: '28px', height: '28px', objectFit: 'contain' }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* RPG Stat Bars */}
        <div
          style={{
            padding: '15px',
            borderRadius: '12px',
            background: '#281e36',
            border: '1.5px solid #4d3a63',
          }}
        >
          <h3
            style={{
              margin: '0 0 12px 0',
              fontFamily: 'var(--font-pixel)',
              fontSize: '12px',
              color: '#58d68d',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Star size={14} /> {isId ? 'ATRIBUT KARAKTER DEV' : 'DEVELOPER ATTRIBUTES'}
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {PROFILE.stats.map((stat, idx) => (
              <div key={idx}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px', marginBottom: '4px' }}>
                  <span style={{ color: '#f4ead9', fontWeight: 600 }}>{pickLang(stat.label, lang)}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', color: stat.color, fontWeight: 700 }}>
                    {stat.value}/100
                  </span>
                </div>
                <div style={{ height: '9px', borderRadius: '99px', background: '#171020', border: '1px solid #3f2f52', overflow: 'hidden' }}>
                  <div style={{ width: `${stat.value}%`, height: '100%', background: stat.color, borderRadius: '99px' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Academic & Game Dev Quest Log Timeline */}
      <div
        style={{
          padding: '15px',
          borderRadius: '12px',
          background: '#281e36',
          border: '1.5px solid #4d3a63',
        }}
      >
        <h3 style={{ margin: '0 0 12px 0', fontFamily: 'var(--font-pixel)', fontSize: '12px', color: '#a78bfa' }}>
          📜 {isId ? 'PERJALANAN QUEST KULIAH & GAME DEV' : 'ACADEMIC & GAME DEV QUEST LOG'}
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '12px' }}>
          {PROFILE.journey.map((step, idx) => (
            <div
              key={idx}
              style={{
                padding: '13px',
                borderRadius: '10px',
                background: idx === 2 ? 'rgba(88, 166, 223, 0.14)' : 'rgba(22, 16, 32, 0.55)',
                border: `1.5px solid ${idx === 2 ? '#58a6df' : '#4a385e'}`,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontFamily: 'var(--font-pixel)', fontSize: '10px', color: '#f5b95b' }}>
                  {pickLang(step.period, lang)}
                </span>
                <span className="pixel-tag" style={{ fontSize: '10px', color: '#d7c7e8' }}>
                  {step.tag}
                </span>
              </div>
              <div style={{ fontWeight: 700, fontSize: '13.5px', color: '#fff5df', marginTop: '6px' }}>
                {pickLang(step.title, lang)}
              </div>
              <p style={{ margin: '6px 0 10px 0', fontSize: '12.5px', lineHeight: 1.5, color: '#cbbad9' }}>
                {pickLang(step.desc, lang)}
              </p>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {step.tools.map((tool) => (
                  <span key={tool} className="pixel-tag" style={{ color: '#9cd0ff' }}>
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
