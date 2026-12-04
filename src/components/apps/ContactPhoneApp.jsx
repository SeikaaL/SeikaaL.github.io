import { useState } from 'react';
import { Check, Copy, ExternalLink, Radio, Send } from 'lucide-react';
import { pickLang } from '../../data/i18n';
import { PROFILE } from '../../data/portfolioData';
import { soundEngine } from '../../utils/soundEngine';

const TOPICS_MAP = {
  id: ['Kolaborasi Game Jam', 'Diskusi Godot / Aseprite', 'Proyek Indie / Magang', 'Sekadar Menyapa!'],
  en: ['Game Jam Collab', 'Godot / Aseprite Chat', 'Indie Project / Internship', 'Just Saying Hi!'],
};

export default function ContactPhoneApp({ lang = 'id', onMessageSent }) {
  const isId = lang === 'id';
  const topics = TOPICS_MAP[lang] || TOPICS_MAP.id;

  const [copiedId, setCopiedId] = useState(null);
  const [senderName, setSenderName] = useState('');
  const [topicIdx, setTopicIdx] = useState(0);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const activeTopic = topics[topicIdx] || topics[0];

  const handleCopy = (item) => {
    soundEngine.click();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(item.value).catch(() => {});
    }
    setCopiedId(item.id);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!senderName.trim() || !message.trim()) return;
    soundEngine.questComplete();
    setSubmitted(true);
    onMessageSent(senderName.trim(), activeTopic);
  };

  const emailContact = PROFILE.contacts.find((c) => c.id === 'email');
  const mailtoHref = emailContact
    ? `mailto:${emailContact.value}?subject=${encodeURIComponent(`[${activeTopic}] from ${senderName}`)}&body=${encodeURIComponent(message)}`
    : '#';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '10px',
          padding: '12px 15px',
          borderRadius: '12px',
          background: 'rgba(88, 214, 141, 0.12)',
          border: '1.5px solid rgba(88, 214, 141, 0.5)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
          <Radio size={17} color="#58d68d" />
          <div>
            <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '10.5px', color: '#58d68d' }}>
              {isId ? 'STATUS SINYAL: ONLINE' : 'SIGNAL STATUS: ONLINE'}
            </div>
            <div style={{ fontSize: '13px', color: '#ecfff3', marginTop: '2px' }}>
              {pickLang(PROFILE.availability, lang)}
            </div>
          </div>
        </div>
        <span className="pixel-tag" style={{ color: '#fde08d', borderColor: '#f5b95b' }}>
          {PROFILE.handle}
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
          <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '11px', color: '#f5b95b', marginBottom: '2px' }}>
            📡 {isId ? 'KANAL KONTAK & PORTAL' : 'DIRECT CHANNELS & LINKS'}
          </div>
          {PROFILE.contacts.map((item) => (
            <div
              key={item.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '10px',
                padding: '10px 12px',
                borderRadius: '11px',
                background: '#281e36',
                border: '1.5px solid #4c3963',
              }}
            >
              <div style={{ minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                  <span style={{ fontWeight: 700, fontSize: '13.5px', color: item.color }}>{item.label}</span>
                  <span className="pixel-tag" style={{ fontSize: '9.5px', padding: '1px 6px' }}>
                    {pickLang(item.badge, lang)}
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11.5px',
                    color: '#d9cbe6',
                    marginTop: '3px',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {item.value}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }}>
                <button
                  type="button"
                  className="pixel-btn secondary"
                  style={{ padding: '6px 9px', fontSize: '11px' }}
                  onClick={() => handleCopy(item)}
                  title={isId ? 'Salin' : 'Copy'}
                >
                  {copiedId === item.id ? <Check size={13} color="#58d68d" /> : <Copy size={13} />}
                </button>
                {item.href !== '#' && (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="pixel-btn secondary"
                    style={{ padding: '6px 9px', fontSize: '11px' }}
                    title={item.label}
                  >
                    <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div style={{ padding: '16px', borderRadius: '14px', background: '#191224', border: '2px solid #f472b6' }}>
          <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '11px', color: '#f472b6', marginBottom: '10px' }}>
            ✉ {isId ? 'KIRIM PESAN / AJAK KOLABORASI' : 'SEND MESSAGE / COLLAB REQUEST'}
          </div>

          {submitted ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '10px 0' }}>
              <div style={{ padding: '14px', borderRadius: '11px', background: 'rgba(88, 214, 141, 0.14)', border: '1.5px solid #58d68d' }}>
                <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '11px', color: '#58d68d' }}>
                  ✓ {isId ? 'PESAN TEREKAM DI TERMINAL!' : 'SIGNAL LOGGED IN TERMINAL!'}
                </div>
                <p style={{ margin: '7px 0 0 0', fontSize: '13px', lineHeight: 1.55, color: '#eef7f1' }}>
                  {isId
                    ? `Terima kasih, ${senderName}! Topik “${activeTopic}” sudah siap dikirimkan ke email Farid.`
                    : `Thank you, ${senderName}! Your “${activeTopic}” message is ready to send via your email app.`}
                </p>
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <a href={mailtoHref} className="pixel-btn">
                  <Send size={14} /> {isId ? 'Buka di Aplikasi Email' : 'Open Email App'}
                </a>
                <button
                  type="button"
                  className="pixel-btn secondary"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                >
                  {isId ? 'Tulis Pesan Baru' : 'Write Another'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '11px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', color: '#cab8db', marginBottom: '5px' }}>
                  {isId ? 'Nama / Tim Kamu' : 'Your Name / Team'}
                </label>
                <input
                  type="text"
                  required
                  placeholder={isId ? 'Contoh: Bima — Tim Game Jam' : 'e.g. Alex — Indie Game Jam Team'}
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '9px 11px',
                    borderRadius: '8px',
                    border: '1.5px solid #55426e',
                    background: '#261d34',
                    color: '#fff5df',
                    fontSize: '13px',
                    outline: 'none',
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', color: '#cab8db', marginBottom: '5px' }}>
                  {isId ? 'Topik Quest' : 'Quest Topic'}
                </label>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {topics.map((t, idx) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        soundEngine.click();
                        setTopicIdx(idx);
                      }}
                      style={{
                        padding: '5px 9px',
                        borderRadius: '7px',
                        fontSize: '11.5px',
                        border: `1.5px solid ${topicIdx === idx ? '#f472b6' : '#4a3860'}`,
                        background: topicIdx === idx ? 'rgba(244, 114, 182, 0.2)' : '#261d34',
                        color: topicIdx === idx ? '#ffd6eb' : '#c6b4d6',
                      }}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', color: '#cab8db', marginBottom: '5px' }}>
                  {isId ? 'Pesan Singkat' : 'Short Message'}
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder={
                    isId
                      ? 'Halo Farid! Mau ajak kolaborasi bikin game 2D pakai Godot & Aseprite nih...'
                      : 'Hi Farid! Would love to collaborate on a Godot 4 & Aseprite project...'
                  }
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '9px 11px',
                    borderRadius: '8px',
                    border: '1.5px solid #55426e',
                    background: '#261d34',
                    color: '#fff5df',
                    fontSize: '13px',
                    fontFamily: 'inherit',
                    resize: 'vertical',
                    outline: 'none',
                  }}
                />
              </div>

              <button type="submit" className="pixel-btn">
                <Send size={14} /> {isId ? 'Kirim Sinyal Pesan' : 'Transmit Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
