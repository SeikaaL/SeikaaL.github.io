import { useEffect, useRef, useState } from 'react';
import { PIXEL_PALETTE, PIXEL_SPRITES } from '../data/portfolioData';

/**
 * Renders crisp, authentic 16x16 pixel art sprites directly on HTML5 Canvas
 * with optional frame-by-frame animation (just like Aseprite preview!).
 */
export default function PixelSpriteCanvas({
  spriteKey = 'slime',
  customMatrix = null,
  size = 64,
  animate = true,
  fps = 3,
  frameIndex = null,
  className = '',
  style = {},
}) {
  const canvasRef = useRef(null);
  const [tick, setTick] = useState(0);

  const sprite = PIXEL_SPRITES[spriteKey] || PIXEL_SPRITES.slime;
  const frames = customMatrix ? [customMatrix] : sprite.frames;

  useEffect(() => {
    if (!animate || frames.length <= 1 || frameIndex !== null) return undefined;
    const interval = window.setInterval(() => {
      setTick((prev) => (prev + 1) % frames.length);
    }, Math.max(80, Math.round(1000 / fps)));
    return () => window.clearInterval(interval);
  }, [animate, frames.length, fps, frameIndex]);

  const activeFrame =
    frameIndex !== null ? frames[frameIndex % frames.length] : frames[tick % frames.length];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !activeFrame) return;
    const ctx = canvas.getContext('2d');
    const gridH = activeFrame.length;
    const gridW = activeFrame[0].length;

    canvas.width = gridW;
    canvas.height = gridH;
    ctx.clearRect(0, 0, gridW, gridH);

    for (let y = 0; y < gridH; y += 1) {
      const row = activeFrame[y];
      for (let x = 0; x < gridW; x += 1) {
        const token = row[x];
        const color =
          typeof token === 'string' && token.startsWith('#') ? token : PIXEL_PALETTE[token];
        if (color) {
          ctx.fillStyle = color;
          ctx.fillRect(x, y, 1, 1);
        }
      }
    }
  }, [activeFrame]);

  return (
    <canvas
      ref={canvasRef}
      className={`pixel-canvas ${className}`}
      style={{
        width: size,
        height: size,
        display: 'block',
        ...style,
      }}
      aria-label={sprite?.name || 'Pixel Sprite'}
    />
  );
}
