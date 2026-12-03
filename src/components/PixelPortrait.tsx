import {useEffect, useRef} from 'react';
import {KitStyle} from '../types/chronicle';

interface PixelPortraitProps {
  number: string;
  kitStyle: KitStyle;
  hairColor: string;
  size?: number;
}

export function PixelPortrait({number, kitStyle, hairColor, size = 56}: PixelPortraitProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#1E1714';
    ctx.fillRect(0, 0, 24, 24);

    // Subtle warm halo behind player
    ctx.fillStyle = '#2C211C';
    ctx.fillRect(2, 2, 20, 20);

    const primary =
      kitStyle === 'keeper_yellow'
        ? '#D9A738'
        : kitStyle === 'keeper_green'
          ? '#2A7B56'
          : '#C91D2C';
    const trim =
      kitStyle === 'red_blue_stripe'
        ? '#1B3A75'
        : kitStyle === 'gold_trim'
          ? '#D4A84B'
          : '#F2E7D8';

    // Shoulders / Jersey
    ctx.fillStyle = primary;
    ctx.fillRect(4, 15, 16, 9);
    ctx.fillRect(6, 14, 12, 2);
    // Collar or stripe
    ctx.fillStyle = trim;
    ctx.fillRect(9, 14, 6, 2);
    if (kitStyle === 'red_blue_stripe') {
      ctx.fillRect(6, 15, 3, 9);
      ctx.fillRect(15, 15, 3, 9);
    }

    // Neck & Face
    ctx.fillStyle = '#E6B996';
    ctx.fillRect(10, 12, 4, 3);
    ctx.fillRect(8, 5, 8, 7);

    // Hair
    ctx.fillStyle = hairColor;
    ctx.fillRect(8, 4, 8, 3);
    ctx.fillRect(7, 5, 1, 3);
    ctx.fillRect(16, 5, 1, 3);

    // Eyes
    ctx.fillStyle = '#1E1614';
    ctx.fillRect(9, 8, 2, 1);
    ctx.fillRect(13, 8, 2, 1);

    // Tiny jersey number
    ctx.fillStyle = '#EFE6D8';
    ctx.font = 'bold 6px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(number.split('/')[0].trim(), 12, 22);
  }, [number, kitStyle, hairColor]);

  return (
    <canvas
      ref={canvasRef}
      width={24}
      height={24}
      style={{width: size, height: size}}
      className="pixelated shrink-0 border border-[#EFE6D8]/15"
      aria-hidden="true"
    />
  );
}
