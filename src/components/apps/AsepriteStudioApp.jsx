import { useEffect, useMemo, useState } from 'react';
import {
  Download,
  Eraser,
  FlipHorizontal2,
  Grid,
  Image as ImageIcon,
  Layers,
  Paintbrush,
  Pause,
  Play,
  Sparkles,
  Trash2,
} from 'lucide-react';
import PixelSpriteCanvas from '../PixelSpriteCanvas';
import { PIXEL_PALETTE, PIXEL_SPRITES, WARISAN_RASA_ASSETS } from '../../data/portfolioData';
import { soundEngine } from '../../utils/soundEngine';

const WARISAN_CATEGORIES = ['Semua', 'Kuliner Nusantara', 'Karakter & Hewan', 'Dunia & Bangunan', 'UI & Branding'];

const EDITOR_COLORS = [
  '#1c1624',
  '#fff9eb',
  '#4ade80',
  '#22c55e',
  '#15803d',
  '#60a5fa',
  '#2563eb',
  '#a5f3fc',
  '#fde047',
  '#fb923c',
  '#ef4444',
  '#f472b6',
  '#a78bfa',
  '#6d28d9',
  '#fed7aa',
  '#92400e',
];

function matrixToGrid(frame) {
  return frame.map((row) =>
    row.split('').map((ch) => PIXEL_PALETTE[ch] || null)
  );
}

function createEmptyGrid() {
  return Array.from({ length: 16 }, () => Array.from({ length: 16 }, () => null));
}

export default function AsepriteStudioApp({ onFirstPixelDrawn }) {
  const spriteList = useMemo(() => Object.values(PIXEL_SPRITES), []);
  const [mode, setMode] = useState('warisan'); // warisan | gallery | editor

  // Warisan Rasa Real Assets Inspector State
  const [wrCategory, setWrCategory] = useState('Semua');
  const [selectedWrId, setSelectedWrId] = useState(WARISAN_RASA_ASSETS[0].id);
  const [wrZoom, setWrZoom] = useState(100);
  const [sheetFrameMode, setSheetFrameMode] = useState(true);
  const [sheetFrameIdx, setSheetFrameIdx] = useState(0);
  const [sheetAutoPlay, setSheetAutoPlay] = useState(false);

  // 16x16 Animated Sprite Showcase state
  const [selectedKey, setSelectedKey] = useState('slime');
  const [playing, setPlaying] = useState(true);
  const [fps, setFps] = useState(3);
  const [zoom, setZoom] = useState(176);
  const [manualFrame, setManualFrame] = useState(0);

  // Interactive 16x16 Aseprite Editor state
  const [grid, setGrid] = useState(() => matrixToGrid(PIXEL_SPRITES.slime.frames[0]));
  const [activeColor, setActiveColor] = useState('#4ade80');
  const [tool, setTool] = useState('pencil');
  const [mirrorX, setMirrorX] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasNotifiedDraw, setHasNotifiedDraw] = useState(false);

  const filteredWrAssets = useMemo(
    () =>
      wrCategory === 'Semua'
        ? WARISAN_RASA_ASSETS
        : WARISAN_RASA_ASSETS.filter((a) => a.category === wrCategory),
    [wrCategory]
  );

  const selectedWrAsset =
    filteredWrAssets.find((a) => a.id === selectedWrId) || filteredWrAssets[0] || WARISAN_RASA_ASSETS[0];

  useEffect(() => {
    if (!sheetAutoPlay || !selectedWrAsset?.frameCount) return undefined;
    const timer = window.setInterval(() => {
      setSheetFrameIdx((prev) => (prev + 1) % selectedWrAsset.frameCount);
    }, 650);
    return () => window.clearInterval(timer);
  }, [sheetAutoPlay, selectedWrAsset]);

  const selectedSprite = PIXEL_SPRITES[selectedKey] || spriteList[0];

  const extractedColors = useMemo(() => {
    const colorSet = new Set();
    selectedSprite.frames[0].forEach((row) => {
      for (let i = 0; i < row.length; i += 1) {
        const hex = PIXEL_PALETTE[row[i]];
        if (hex) colorSet.add(hex);
      }
    });
    return Array.from(colorSet);
  }, [selectedSprite]);

  const paintCell = (r, c) => {
    setGrid((prev) => {
      const next = prev.map((row) => [...row]);
      const val = tool === 'eraser' ? null : activeColor;
      next[r][c] = val;
      if (mirrorX) {
        next[r][15 - c] = val;
      }
      return next;
    });
    soundEngine.pixelPaint();
    if (!hasNotifiedDraw) {
      setHasNotifiedDraw(true);
      onFirstPixelDrawn();
    }
  };

  const loadPreset = (key) => {
    soundEngine.click();
    setGrid(matrixToGrid(PIXEL_SPRITES[key].frames[0]));
  };

  const exportPng = () => {
    soundEngine.questComplete();
    const outCanvas = document.createElement('canvas');
    const scale = 16;
    outCanvas.width = 16 * scale;
    outCanvas.height = 16 * scale;
    const ctx = outCanvas.getContext('2d');
    for (let y = 0; y < 16; y += 1) {
      for (let x = 0; x < 16; x += 1) {
        const col = grid[y][x];
        if (col) {
          ctx.fillStyle = col;
          ctx.fillRect(x * scale, y * scale, scale, scale);
        }
      }
    }
    const link = document.createElement('a');
    link.download = 'aseprite-cozy-sprite.png';
    link.href = outCanvas.toDataURL('image/png');
    link.click();
  };

  const isMultiFramePortrait = Boolean(selectedWrAsset?.frameCount);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
      {/* Top Mode Switcher */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ display: 'flex', gap: '7px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`pixel-btn ${mode === 'warisan' ? '' : 'secondary'}`}
            onClick={() => {
              soundEngine.click();
              setMode('warisan');
            }}
          >
            <ImageIcon size={14} /> Aset Warisan Rasa ({WARISAN_RASA_ASSETS.length})
          </button>
          <button
            type="button"
            className={`pixel-btn ${mode === 'gallery' ? '' : 'secondary'}`}
            onClick={() => {
              soundEngine.click();
              setMode('gallery');
            }}
          >
            <Sparkles size={14} /> Sprite 16×16
          </button>
          <button
            type="button"
            className={`pixel-btn ${mode === 'editor' ? '' : 'secondary'}`}
            onClick={() => {
              soundEngine.click();
              setMode('editor');
            }}
          >
            <Paintbrush size={14} /> Kanvas Gambar 16×16
          </button>
        </div>

        <span className="pixel-tag" style={{ color: '#c4b5fd', borderColor: '#7c3aed' }}>
          Aseprite-Style Inspector • Pixel Perfect
        </span>
      </div>

      {/* ================================================================
          TAB 1: KOLEKSI ASET ASLI GAME WARISAN RASA (24 PNG PIXEL ART)
         ================================================================ */}
      {mode === 'warisan' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {/* Category Filter Chips */}
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {WARISAN_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  soundEngine.click();
                  setWrCategory(cat);
                  setSheetFrameIdx(0);
                  setSheetAutoPlay(false);
                }}
                style={{
                  padding: '5px 10px',
                  borderRadius: '7px',
                  fontSize: '12px',
                  fontWeight: 600,
                  border: `1.5px solid ${wrCategory === cat ? '#f5b95b' : '#4d3b63'}`,
                  background: wrCategory === cat ? 'rgba(245, 185, 91, 0.22)' : '#281e36',
                  color: wrCategory === cat ? '#ffe4ad' : '#c4b3d4',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '16px',
              alignItems: 'start',
            }}
          >
            {/* Left Thumbnail Asset Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(112px, 1fr))',
                gap: '8px',
                maxHeight: '420px',
                overflowY: 'auto',
                paddingRight: '4px',
              }}
            >
              {filteredWrAssets.map((asset) => {
                const active = asset.id === selectedWrAsset.id;
                return (
                  <button
                    key={asset.id}
                    type="button"
                    onClick={() => {
                      soundEngine.click();
                      setSelectedWrId(asset.id);
                      setSheetFrameIdx(0);
                      setSheetAutoPlay(false);
                    }}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '8px 7px',
                      borderRadius: '10px',
                      background: active ? 'rgba(245, 185, 91, 0.18)' : '#281e36',
                      border: `2px solid ${active ? '#f5b95b' : '#4a385e'}`,
                      color: 'inherit',
                      textAlign: 'center',
                    }}
                  >
                    <div
                      style={{
                        width: '100%',
                        height: '58px',
                        borderRadius: '7px',
                        background: '#191324',
                        border: '1px solid #47365e',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        overflow: 'hidden',
                        padding: '4px',
                      }}
                    >
                      {asset.frameCount ? (
                        <div
                          style={{
                            width: '50px',
                            height: '50px',
                            backgroundImage: `url(${asset.src})`,
                            backgroundSize: `${asset.frameCount * 100}% 100%`,
                            backgroundPosition: '0% 0%',
                            imageRendering: 'pixelated',
                          }}
                        />
                      ) : (
                        <img
                          src={asset.src}
                          alt={asset.name}
                          className="pixel-canvas"
                          style={{
                            maxWidth: '100%',
                            maxHeight: '100%',
                            objectFit: 'contain',
                          }}
                        />
                      )}
                    </div>
                    <div
                      style={{
                        fontSize: '11px',
                        fontWeight: 600,
                        color: active ? '#ffe8b8' : '#e8ddf2',
                        lineHeight: 1.25,
                      }}
                    >
                      {asset.name}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Aseprite Inspector Stage */}
            <div
              style={{
                padding: '15px',
                borderRadius: '14px',
                background: '#191224',
                border: '2px solid #f5b95b',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              {/* Checkered Pixel Canvas Preview */}
              <div
                style={{
                  minHeight: '235px',
                  maxHeight: '275px',
                  borderRadius: '10px',
                  border: '2px solid #47365e',
                  backgroundImage:
                    'linear-gradient(45deg, #2d243b 25%, transparent 25%), linear-gradient(-45deg, #2d243b 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #2d243b 75%), linear-gradient(-45deg, transparent 75%, #2d243b 75%)',
                  backgroundSize: '20px 20px',
                  backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
                  backgroundColor: '#221a2e',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'auto',
                  padding: '14px',
                }}
              >
                {isMultiFramePortrait && sheetFrameMode ? (
                  <div
                    role="img"
                    aria-label={`${selectedWrAsset.name} — ${selectedWrAsset.frameLabels?.[sheetFrameIdx] || ''}`}
                    style={{
                      width: `${Math.round(160 * (wrZoom / 100))}px`,
                      height: `${Math.round(160 * (wrZoom / 100))}px`,
                      backgroundImage: `url(${selectedWrAsset.src})`,
                      backgroundSize: `${selectedWrAsset.frameCount * 100}% 100%`,
                      backgroundPosition: `${(sheetFrameIdx / (selectedWrAsset.frameCount - 1)) * 100}% 0%`,
                      imageRendering: 'pixelated',
                      flexShrink: 0,
                    }}
                  />
                ) : (
                  <img
                    src={selectedWrAsset.src}
                    alt={selectedWrAsset.name}
                    className="pixel-canvas"
                    style={{
                      maxWidth: '100%',
                      maxHeight: '230px',
                      transform: `scale(${wrZoom / 100})`,
                      transformOrigin: 'center',
                      objectFit: 'contain',
                    }}
                  />
                )}
              </div>

              {/* Expression Frame Controls (when inspecting Raka / Mbah Wati 7-frame sheets) */}
              {isMultiFramePortrait && (
                <div
                  style={{
                    padding: '9px 11px',
                    borderRadius: '9px',
                    background: '#261d34',
                    border: '1px solid #493860',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px' }}>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <button
                        type="button"
                        className={`pixel-btn ${sheetFrameMode ? '' : 'secondary'}`}
                        style={{ padding: '4px 9px', fontSize: '11px' }}
                        onClick={() => setSheetFrameMode(true)}
                      >
                        Per Ekspresi
                      </button>
                      <button
                        type="button"
                        className={`pixel-btn ${!sheetFrameMode ? '' : 'secondary'}`}
                        style={{ padding: '4px 9px', fontSize: '11px' }}
                        onClick={() => {
                          setSheetAutoPlay(false);
                          setSheetFrameMode(false);
                        }}
                      >
                        <Layers size={12} /> Full Sheet
                      </button>
                    </div>
                    {sheetFrameMode && (
                      <button
                        type="button"
                        className="pixel-btn secondary"
                        style={{ padding: '4px 9px', fontSize: '11px' }}
                        onClick={() => setSheetAutoPlay((p) => !p)}
                      >
                        {sheetAutoPlay ? <Pause size={12} /> : <Play size={12} />}
                        {sheetAutoPlay ? 'Pause' : 'Animasi'}
                      </button>
                    )}
                  </div>

                  {sheetFrameMode && (
                    <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                      {selectedWrAsset.frameLabels.map((lbl, idx) => (
                        <button
                          key={lbl}
                          type="button"
                          onClick={() => {
                            soundEngine.click();
                            setSheetAutoPlay(false);
                            setSheetFrameIdx(idx);
                          }}
                          style={{
                            padding: '4px 8px',
                            borderRadius: '6px',
                            fontSize: '11px',
                            fontWeight: 600,
                            background: sheetFrameIdx === idx ? '#f5b95b' : '#1a1324',
                            color: sheetFrameIdx === idx ? '#1d1324' : '#d5c6e3',
                            border: '1px solid #594572',
                          }}
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Zoom + Metadata Bar */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '8px',
                  padding: '8px 11px',
                  borderRadius: '9px',
                  background: '#261d34',
                  border: '1px solid #493860',
                  fontSize: '11.5px',
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', color: '#58d68d', fontWeight: 700 }}>
                  {selectedWrAsset.dimensions}
                </span>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#cab8db' }}>
                  Zoom: {wrZoom}%
                  <input
                    type="range"
                    min="75"
                    max="160"
                    value={wrZoom}
                    onChange={(e) => setWrZoom(Number(e.target.value))}
                    style={{ width: '78px', accentColor: '#f5b95b' }}
                  />
                </label>
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                  <div style={{ fontWeight: 700, fontSize: '14.5px', color: '#fff5df' }}>
                    {selectedWrAsset.name}
                  </div>
                  <span className="pixel-tag" style={{ color: '#f5b95b', borderColor: '#f5b95b66' }}>
                    {selectedWrAsset.category}
                  </span>
                </div>
                <p style={{ margin: '6px 0 0 0', fontSize: '12.5px', lineHeight: 1.55, color: '#cfc0de' }}>
                  {selectedWrAsset.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================
          TAB 2: SPRITE 16x16 ANIMATED SHOWCASE
         ================================================================ */}
      {mode === 'gallery' && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
            gap: '16px',
            alignItems: 'start',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {spriteList.map((spr) => {
              const active = spr.id === selectedSprite.id;
              return (
                <button
                  key={spr.id}
                  type="button"
                  onClick={() => {
                    soundEngine.click();
                    setSelectedKey(spr.id);
                    setManualFrame(0);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '10px 12px',
                    borderRadius: '11px',
                    textAlign: 'left',
                    background: active ? 'rgba(167, 139, 250, 0.2)' : '#281e36',
                    border: `2px solid ${active ? '#a78bfa' : '#4a385e'}`,
                    color: 'inherit',
                  }}
                >
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '8px',
                      background: '#191324',
                      border: '1.5px solid #594570',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <PixelSpriteCanvas spriteKey={spr.id} size={38} fps={2.5} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '13.5px', color: '#fff5df' }}>{spr.name}</div>
                    <div style={{ fontSize: '11.5px', color: '#bdaad1' }}>
                      {spr.category} • {spr.size}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div
            style={{
              padding: '16px',
              borderRadius: '14px',
              background: '#191224',
              border: '2px solid #a78bfa',
              display: 'flex',
              flexDirection: 'column',
              gap: '13px',
            }}
          >
            <div
              style={{
                height: '236px',
                borderRadius: '10px',
                border: '2px solid #47365e',
                backgroundImage:
                  'linear-gradient(45deg, #2d243b 25%, transparent 25%), linear-gradient(-45deg, #2d243b 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #2d243b 75%), linear-gradient(-45deg, transparent 75%, #2d243b 75%)',
                backgroundSize: '20px 20px',
                backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
                backgroundColor: '#221a2e',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <PixelSpriteCanvas
                spriteKey={selectedSprite.id}
                size={zoom}
                animate={playing}
                fps={fps}
                frameIndex={playing ? null : manualFrame}
              />
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '8px',
                padding: '9px 11px',
                borderRadius: '9px',
                background: '#261d34',
                border: '1px solid #493860',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <button
                  type="button"
                  className="pixel-btn secondary"
                  style={{ padding: '5px 9px', fontSize: '11.5px' }}
                  onClick={() => {
                    soundEngine.click();
                    setPlaying((p) => !p);
                  }}
                >
                  {playing ? <Pause size={13} /> : <Play size={13} />}
                  {playing ? 'Pause' : 'Play'}
                </button>
                {selectedSprite.frames.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      soundEngine.click();
                      setPlaying(false);
                      setManualFrame(idx);
                    }}
                    style={{
                      padding: '5px 9px',
                      borderRadius: '6px',
                      fontSize: '11px',
                      fontFamily: 'var(--font-mono)',
                      background: !playing && manualFrame === idx ? '#a78bfa' : '#1a1324',
                      color: !playing && manualFrame === idx ? '#1a1222' : '#d5c6e3',
                      border: '1px solid #5a4673',
                      fontWeight: 700,
                    }}
                  >
                    F{idx + 1}
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '11.5px', color: '#cab8db' }}>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  FPS: {fps}
                  <input
                    type="range"
                    min="1"
                    max="8"
                    value={fps}
                    onChange={(e) => setFps(Number(e.target.value))}
                    style={{ width: '64px', accentColor: '#a78bfa' }}
                  />
                </label>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  Zoom
                  <input
                    type="range"
                    min="96"
                    max="210"
                    value={zoom}
                    onChange={(e) => setZoom(Number(e.target.value))}
                    style={{ width: '64px', accentColor: '#f5b95b' }}
                  />
                </label>
              </div>
            </div>

            <div>
              <div style={{ fontWeight: 700, fontSize: '14.5px', color: '#fff5df' }}>
                {selectedSprite.name}{' '}
                <span style={{ fontSize: '11.5px', color: '#a78bfa', fontWeight: 500 }}>({selectedSprite.tool})</span>
              </div>
              <p style={{ margin: '5px 0 10px 0', fontSize: '12.5px', lineHeight: 1.55, color: '#cfc0de' }}>
                {selectedSprite.description}
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '11px', color: '#a693ba', marginRight: '4px' }}>Palet Warna:</span>
                {extractedColors.map((hex) => (
                  <span
                    key={hex}
                    title={hex}
                    style={{
                      width: '18px',
                      height: '18px',
                      borderRadius: '4px',
                      background: hex,
                      border: '1.5px solid #fff5df66',
                      display: 'inline-block',
                    }}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              className="pixel-btn"
              onClick={() => {
                loadPreset(selectedSprite.id);
                setMode('editor');
              }}
            >
              <Paintbrush size={14} /> Edit Sprite Ini di Kanvas 16×16
            </button>
          </div>
        </div>
      )}

      {/* ================================================================
          TAB 3: INTERACTIVE 16x16 MINI ASEPRITE PIXEL CANVAS
         ================================================================ */}
      {mode === 'editor' && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '16px',
            alignItems: 'start',
          }}
          onMouseUp={() => setIsDrawing(false)}
          onMouseLeave={() => setIsDrawing(false)}
        >
          <div
            style={{
              padding: '14px',
              borderRadius: '14px',
              background: '#191224',
              border: '2px solid #a78bfa',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(16, 1fr)',
                width: 'min(340px, 100%)',
                aspectRatio: '1 / 1',
                border: '2px solid #634d80',
                backgroundImage:
                  'linear-gradient(45deg, #2b2338 25%, transparent 25%), linear-gradient(-45deg, #2b2338 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #2b2338 75%), linear-gradient(-45deg, transparent 75%, #2b2338 75%)',
                backgroundSize: '16px 16px',
                backgroundPosition: '0 0, 0 8px, 8px -8px, -8px 0px',
                backgroundColor: '#21192c',
                touchAction: 'none',
              }}
            >
              {grid.map((row, rIdx) =>
                row.map((cellColor, cIdx) => (
                  <div
                    key={`${rIdx}-${cIdx}`}
                    onMouseDown={() => {
                      setIsDrawing(true);
                      paintCell(rIdx, cIdx);
                    }}
                    onMouseEnter={() => {
                      if (isDrawing) paintCell(rIdx, cIdx);
                    }}
                    style={{
                      backgroundColor: cellColor || 'transparent',
                      borderRight: showGrid ? '1px solid rgba(255,255,255,0.06)' : 'none',
                      borderBottom: showGrid ? '1px solid rgba(255,255,255,0.06)' : 'none',
                      cursor: 'crosshair',
                    }}
                  />
                ))
              )}
            </div>
            <div style={{ fontSize: '11.5px', color: '#bdaad1' }}>
              Klik atau seret di kanvas 16×16 untuk menggambar pixel art-mu sendiri!
            </div>
          </div>

          <div
            style={{
              padding: '15px',
              borderRadius: '14px',
              background: '#261d34',
              border: '1.5px solid #4c3a63',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            <div>
              <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '10.5px', color: '#f5b95b', marginBottom: '8px' }}>
                TOOLS
              </div>
              <div style={{ display: 'flex', gap: '7px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`pixel-btn ${tool === 'pencil' ? '' : 'secondary'}`}
                  style={{ padding: '6px 11px', fontSize: '12px' }}
                  onClick={() => setTool('pencil')}
                >
                  <Paintbrush size={13} /> Pensil
                </button>
                <button
                  type="button"
                  className={`pixel-btn ${tool === 'eraser' ? '' : 'secondary'}`}
                  style={{ padding: '6px 11px', fontSize: '12px' }}
                  onClick={() => setTool('eraser')}
                >
                  <Eraser size={13} /> Hapus
                </button>
                <button
                  type="button"
                  className={`pixel-btn ${mirrorX ? '' : 'secondary'}`}
                  style={{ padding: '6px 11px', fontSize: '12px' }}
                  onClick={() => setMirrorX((m) => !m)}
                >
                  <FlipHorizontal2 size={13} /> Mirror X
                </button>
                <button
                  type="button"
                  className={`pixel-btn ${showGrid ? '' : 'secondary'}`}
                  style={{ padding: '6px 11px', fontSize: '12px' }}
                  onClick={() => setShowGrid((g) => !g)}
                >
                  <Grid size={13} /> Grid
                </button>
              </div>
            </div>

            <div>
              <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '10.5px', color: '#c4b5fd', marginBottom: '8px' }}>
                PALET COZY (16 WARNA)
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: '6px' }}>
                {EDITOR_COLORS.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    aria-label={`Pilih warna ${hex}`}
                    onClick={() => {
                      soundEngine.click();
                      setTool('pencil');
                      setActiveColor(hex);
                    }}
                    style={{
                      aspectRatio: '1 / 1',
                      borderRadius: '6px',
                      background: hex,
                      border:
                        activeColor === hex && tool === 'pencil'
                          ? '3px solid #fff5df'
                          : '2px solid rgba(0,0,0,0.45)',
                      transform: activeColor === hex && tool === 'pencil' ? 'scale(1.1)' : 'scale(1)',
                    }}
                  />
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '10.5px', color: '#58d68d', marginBottom: '8px' }}>
                MUAT PRESET SPRITE
              </div>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {Object.values(PIXEL_SPRITES).map((spr) => (
                  <button
                    key={spr.id}
                    type="button"
                    className="pixel-btn secondary"
                    style={{ padding: '5px 9px', fontSize: '11.5px' }}
                    onClick={() => loadPreset(spr.id)}
                  >
                    {spr.name.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', paddingTop: '4px' }}>
              <button type="button" className="pixel-btn" onClick={exportPng}>
                <Download size={14} /> Download PNG
              </button>
              <button
                type="button"
                className="pixel-btn secondary"
                onClick={() => {
                  soundEngine.click();
                  setGrid(createEmptyGrid());
                }}
              >
                <Trash2 size={14} /> Bersihkan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
