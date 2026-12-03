import {KitStyle, PixelActor, SceneProp, SceneShot, VenueType, WeatherType} from '../types/chronicle';

export const NATIVE_W = 320;
export const NATIVE_H = 180;

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
}

const particles: Particle[] = Array.from({length: 72}, (_, i) => ({
  x: (i * 47) % NATIVE_W,
  y: (i * 29) % NATIVE_H,
  vx: ((i % 5) - 2) * 0.25,
  vy: 0.45 + (i % 4) * 0.3,
  color: i % 3 === 0 ? '#DC052D' : i % 3 === 1 ? '#F7E7CE' : '#D4A84B',
  size: i % 4 === 0 ? 2 : 1,
}));

function px(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function getKitColors(kit: KitStyle): {primary: string; secondary: string; shorts: string} {
  switch (kit) {
    case 'classic_red':
      return {primary: '#C91D2C', secondary: '#F2E7D8', shorts: '#C91D2C'};
    case 'red_blue_stripe':
      return {primary: '#C91D2C', secondary: '#1B3A75', shorts: '#1B3A75'};
    case 'white_red':
      return {primary: '#ECE3D3', secondary: '#C91D2C', shorts: '#C91D2C'};
    case 'gold_trim':
      return {primary: '#B81427', secondary: '#D4A84B', shorts: '#B81427'};
    case 'keeper_yellow':
      return {primary: '#D9A738', secondary: '#1E1A18', shorts: '#1E1A18'};
    case 'keeper_green':
      return {primary: '#2A7B56', secondary: '#E9DFCE', shorts: '#1A2420'};
    case 'suit':
      return {primary: '#2E2826', secondary: '#E7DDD0', shorts: '#241F1D'};
    case 'opponent_blue':
      return {primary: '#274C8C', secondary: '#E5ECF7', shorts: '#E5ECF7'};
    case 'opponent_yellow':
      return {primary: '#D4A62A', secondary: '#1D1B18', shorts: '#1D1B18'};
    case 'opponent_white':
      return {primary: '#DDD8CE', secondary: '#2E2B29', shorts: '#2E2B29'};
  }
}

function drawSkyAndLighting(ctx: CanvasRenderingContext2D, weather: WeatherType, t: number) {
  let top = '#231618';
  let mid = '#5C2C24';
  let horizon = '#C87842';

  if (weather === 'night_floodlight' || weather === 'confetti') {
    top = '#0D101B';
    mid = '#1B1F30';
    horizon = '#433336';
  } else if (weather === 'rain') {
    top = '#141720';
    mid = '#252B36';
    horizon = '#494E59';
  } else if (weather === 'snow') {
    top = '#272936';
    mid = '#454857';
    horizon = '#7E7A7C';
  } else if (weather === 'amber_nostalgia') {
    top = '#211510';
    mid = '#63351F';
    horizon = '#CC8646';
  } else if (weather === 'starry_memorial') {
    top = '#0A0B12';
    mid = '#151826';
    horizon = '#2B2427';
  }

  const grad = ctx.createLinearGradient(0, 0, 0, 108);
  grad.addColorStop(0, top);
  grad.addColorStop(0.55, mid);
  grad.addColorStop(1, horizon);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, NATIVE_W, 108);

  // Stars for night / memorial
  if (weather === 'night_floodlight' || weather === 'starry_memorial' || weather === 'confetti') {
    for (let i = 0; i < 24; i++) {
      const sx = (i * 37 + 13) % NATIVE_W;
      const sy = (i * 19 + 5) % 52;
      const blink = Math.sin(t * 2.2 + i) > 0.3 ? 0.8 : 0.35;
      ctx.fillStyle = `rgba(255, 240, 210, ${blink})`;
      ctx.fillRect(sx, sy, 1, 1);
    }
  }

  // Warm sun / sunset glow for golden dusk & nostalgia
  if (weather === 'golden_dusk' || weather === 'amber_nostalgia') {
    ctx.fillStyle = 'rgba(245, 178, 86, 0.25)';
    ctx.beginPath();
    ctx.arc(160, 72, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 224, 152, 0.5)';
    ctx.beginPath();
    ctx.arc(160, 72, 14, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawFloodlights(ctx: CanvasRenderingContext2D, positions: number[], t: number, warm = true) {
  positions.forEach((lx, idx) => {
    px(ctx, lx - 1, 16, 2, 54, '#2A2524');
    px(ctx, lx - 6, 12, 12, 6, '#3D3532');
    for (let b = -4; b <= 3; b += 3) {
      const glow = 0.75 + 0.25 * Math.sin(t * 3 + idx + b);
      ctx.fillStyle = warm
        ? `rgba(255, 232, 174, ${glow})`
        : `rgba(235, 244, 255, ${glow})`;
      ctx.fillRect(lx + b, 13, 2, 4);
    }

    // Diagonal light beam
    ctx.fillStyle = warm ? 'rgba(255, 216, 140, 0.06)' : 'rgba(220, 235, 255, 0.05)';
    ctx.beginPath();
    ctx.moveTo(lx - 4, 18);
    ctx.lineTo(lx + 4, 18);
    ctx.lineTo(lx + 38, 125);
    ctx.lineTo(lx - 38, 125);
    ctx.closePath();
    ctx.fill();
  });
}

function drawCrowdDots(ctx: CanvasRenderingContext2D, yStart: number, rows: number, t: number, sparse = false) {
  const stepX = sparse ? 7 : 4;
  for (let r = 0; r < rows; r++) {
    const y = yStart + r * 3;
    for (let x = 8; x < NATIVE_W - 8; x += stepX) {
      if (sparse && (x + r * 5) % 3 === 0) continue;
      const wave = Math.round(Math.sin(t * 4 + x * 0.12 + r) * 0.7);
      const isRed = (x * 7 + r * 11) % 5 < 3;
      const color = isRed ? '#A81C2A' : (x + r) % 4 === 0 ? '#E8DCC8' : '#3C3331';
      px(ctx, x, y + wave, 2, 2, color);
    }
  }
}

function drawVenueBackground(ctx: CanvasRenderingContext2D, venue: VenueType, t: number, isMemorial: boolean) {
  if (venue === 'locker_room') {
    // Mahogany wooden locker room interior
    px(ctx, 0, 0, NATIVE_W, NATIVE_H, '#1C1410');
    px(ctx, 0, 24, NATIVE_W, 92, '#2B1D15');
    // Lockers
    for (let x = 18; x < NATIVE_W - 24; x += 38) {
      px(ctx, x, 30, 32, 82, '#3B271B');
      px(ctx, x + 2, 32, 28, 78, '#2F1E14');
      px(ctx, x + 13, 35, 6, 3, '#D4A84B'); // brass plaque
      // Hanging red shirt silhouette inside
      px(ctx, x + 10, 46, 12, 20, '#A81C2A');
      px(ctx, x + 7, 46, 18, 6, '#A81C2A');
    }
    // Warm ceiling bulb cone
    ctx.fillStyle = 'rgba(255, 204, 120, 0.14)';
    ctx.beginPath();
    ctx.moveTo(156, 8);
    ctx.lineTo(164, 8);
    ctx.lineTo(255, 165);
    ctx.lineTo(65, 165);
    ctx.closePath();
    ctx.fill();
    px(ctx, 158, 6, 4, 4, '#FFE29A');
    // Wooden floor
    px(ctx, 0, 116, NATIVE_W, 64, '#362419');
    for (let y = 122; y < NATIVE_H; y += 8) {
      px(ctx, 0, y, NATIVE_W, 1, '#261810');
    }
    // Bench
    px(ctx, 64, 120, 192, 6, '#5A3B28');
    px(ctx, 74, 126, 6, 14, '#3D2618');
    px(ctx, 240, 126, 6, 14, '#3D2618');
    return;
  }

  if (venue === 'saebener_snow') {
    // Winter pine silhouette + clubhouse
    for (let x = 10; x < NATIVE_W; x += 26) {
      const h = 24 + (x % 15);
      px(ctx, x, 86 - h, 2, h, '#24302B');
      px(ctx, x - 6, 86 - h + 6, 14, 12, '#2B3A33');
      px(ctx, x - 8, 86 - h + 14, 18, 12, '#222F2A');
      px(ctx, x - 5, 86 - h + 6, 12, 2, '#D8DDE6'); // snow cap
    }
    // Warm clubhouse windows on right
    px(ctx, 242, 62, 66, 36, '#3D2E2A');
    px(ctx, 250, 70, 12, 10, '#F0B65B');
    px(ctx, 270, 70, 12, 10, '#F0B65B');
    px(ctx, 290, 70, 12, 10, '#F0B65B');
    // Snowy turf
    px(ctx, 0, 98, NATIVE_W, 82, '#4E6B53');
    px(ctx, 0, 98, NATIVE_W, 4, '#D9E0E8');
    for (let x = 0; x < NATIVE_W; x += 32) {
      ctx.fillStyle = 'rgba(225, 234, 244, 0.25)';
      ctx.fillRect(x, 106 + ((x * 3) % 24), 18, 3);
    }
    return;
  }

  if (venue === 'marienplatz') {
    // Neo-Gothic Rathaus facade
    px(ctx, 0, 26, NATIVE_W, 92, '#352822');
    px(ctx, 134, 6, 52, 112, '#4A382E'); // central tower
    px(ctx, 148, 2, 24, 10, '#2B4A3E'); // copper spire
    for (let x = 20; x < NATIVE_W - 20; x += 28) {
      px(ctx, x, 46, 12, 22, '#241A15');
      px(ctx, x + 2, 48, 8, 18, '#D9A24B'); // lit gothic windows
    }
    // Balcony
    px(ctx, 104, 108, 112, 16, '#624838');
    px(ctx, 104, 108, 112, 2, '#D4A84B');
    // Cheering square below
    px(ctx, 0, 124, NATIVE_W, 56, '#1E1513');
    drawCrowdDots(ctx, 128, 14, t, false);
    return;
  }

  // Stadium backgrounds
  if (venue === 'gruenwalder') {
    // Munich church spires on distant horizon
    px(ctx, 42, 48, 6, 36, '#332422');
    px(ctx, 50, 48, 6, 36, '#332422');
    px(ctx, 42, 45, 6, 4, '#4B5B4F'); // Frauenkirche domes
    px(ctx, 50, 45, 6, 4, '#4B5B4F');
    drawFloodlights(ctx, [28, 160, 292], t, true);
    // Wooden stands
    px(ctx, 12, 70, 296, 32, '#3C2A21');
    px(ctx, 12, 66, 296, 5, '#593F31');
    drawCrowdDots(ctx, 74, 8, t, isMemorial);
  } else if (venue === 'olympia') {
    drawFloodlights(ctx, [32, 288], t, true);
    // Iconic undulating translucent tent roof
    ctx.fillStyle = 'rgba(235, 198, 138, 0.24)';
    ctx.beginPath();
    ctx.moveTo(10, 62);
    ctx.quadraticCurveTo(60, 38, 110, 58);
    ctx.quadraticCurveTo(160, 36, 210, 58);
    ctx.quadraticCurveTo(260, 38, 310, 62);
    ctx.lineTo(310, 74);
    ctx.lineTo(10, 74);
    ctx.closePath();
    ctx.fill();
    // Masts
    [60, 160, 260].forEach((mx) => px(ctx, mx, 34, 2, 40, '#6B594B'));
    px(ctx, 12, 74, 296, 28, '#2D2522');
    drawCrowdDots(ctx, 77, 7, t, isMemorial);
  } else if (venue === 'allianz') {
    drawFloodlights(ctx, [40, 115, 205, 280], t, true);
    // Glowing diamond-quilted red facade bowl
    ctx.fillStyle = isMemorial ? '#3E1C22' : '#7E1426';
    ctx.beginPath();
    ctx.ellipse(160, 68, 142, 26, 0, Math.PI, 0);
    ctx.fill();
    for (let x = 32; x < 288; x += 14) {
      ctx.fillStyle = isMemorial ? 'rgba(212, 168, 75, 0.22)' : 'rgba(245, 110, 120, 0.28)';
      ctx.fillRect(x, 54 + ((x / 14) % 2) * 5, 8, 4);
    }
    px(ctx, 10, 70, 300, 32, '#221B1C');
    drawCrowdDots(ctx, 73, 8, t, isMemorial);
  } else {
    // European finals / Berlin Olympiastadion arches
    drawFloodlights(ctx, [36, 120, 200, 284], t, false);
    px(ctx, 10, 58, 300, 44, '#24222B');
    // Arch / upper ring
    ctx.strokeStyle = '#6B5A4C';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(20, 58);
    ctx.quadraticCurveTo(160, 32, 300, 58);
    ctx.stroke();
    drawCrowdDots(ctx, 68, 9, t, isMemorial);
  }

  // Ad boards
  px(ctx, 0, 99, NATIVE_W, 5, '#332122');
  for (let x = 4; x < NATIVE_W; x += 28) {
    px(ctx, x, 100, 20, 3, x % 56 === 4 ? '#B61A2B' : '#DFD2BC');
  }

  // Pitch turf stripes
  for (let i = 0; i < 16; i++) {
    const x = i * 20;
    const stripeColor = i % 2 === 0 ? '#2F5E38' : '#376C41';
    px(ctx, x, 104, 20, 76, stripeColor);
  }

  // Pitch markings
  px(ctx, 0, 106, NATIVE_W, 1, 'rgba(239, 230, 216, 0.45)');
  px(ctx, 160, 106, 1, 74, 'rgba(239, 230, 216, 0.3)');
  ctx.strokeStyle = 'rgba(239, 230, 216, 0.35)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.ellipse(160, 134, 24, 10, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Left & Right Goals
  drawGoal(ctx, 18, 105, 'left');
  drawGoal(ctx, 274, 105, 'right');
}

function drawGoal(ctx: CanvasRenderingContext2D, x: number, y: number, side: 'left' | 'right') {
  const w = 24;
  const h = 24;
  // Netting mesh
  ctx.fillStyle = 'rgba(238, 232, 220, 0.16)';
  ctx.fillRect(x, y, w, h);
  for (let nx = x + 3; nx < x + w; nx += 4) {
    px(ctx, nx, y, 1, h, 'rgba(238, 232, 220, 0.25)');
  }
  for (let ny = y + 3; ny < y + h; ny += 4) {
    px(ctx, x, ny, w, 1, 'rgba(238, 232, 220, 0.25)');
  }
  // Frame
  px(ctx, x, y, w, 2, '#EFE8DA');
  if (side === 'left') {
    px(ctx, x + w - 2, y, 2, h, '#EFE8DA');
    px(ctx, x, y, 1, h, '#BDB4A4');
  } else {
    px(ctx, x, y, 2, h, '#EFE8DA');
    px(ctx, x + w - 1, y, 1, h, '#BDB4A4');
  }
}

function drawProps(ctx: CanvasRenderingContext2D, props: SceneProp[] | undefined, t: number) {
  if (!props) return;
  props.forEach((prop) => {
    if (prop === 'spotlight_5') {
      ctx.fillStyle = 'rgba(246, 208, 128, 0.22)';
      ctx.beginPath();
      ctx.moveTo(142, 0);
      ctx.lineTo(178, 0);
      ctx.lineTo(192, 146);
      ctx.lineTo(128, 146);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(246, 208, 128, 0.35)';
      ctx.beginPath();
      ctx.ellipse(160, 140, 28, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      // Floating glowing #5
      ctx.fillStyle = '#FFE4A3';
      ctx.font = 'bold 18px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('5', 160, 128 + Math.round(Math.sin(t * 2) * 1.5));
    } else if (prop === 'scoreboard_40' || prop === 'scoreboard_41') {
      const num = prop === 'scoreboard_40' ? '40' : '41';
      px(ctx, 212, 52, 42, 20, '#1A1614');
      px(ctx, 213, 53, 40, 18, '#29211D');
      ctx.fillStyle = '#F5B841';
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(num, 233, 66);
    } else if (prop === 'scarf_bench') {
      px(ctx, 224, 134, 34, 6, '#5A3A27');
      // Red & white striped scarf resting on bench
      px(ctx, 228, 132, 22, 4, '#C91D2C');
      px(ctx, 232, 132, 3, 4, '#EFE6D8');
      px(ctx, 240, 132, 3, 4, '#EFE6D8');
      px(ctx, 246, 134, 3, 7, '#C91D2C');
    } else if (prop === 'locker_31') {
      px(ctx, 138, 34, 44, 72, '#4A3121');
      px(ctx, 146, 40, 28, 8, '#D4A84B');
      ctx.fillStyle = '#1E1510';
      ctx.font = 'bold 7px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('31', 160, 47);
    } else if (prop === 'locker_7_10') {
      // #7 and #10 side-by-side hanging jerseys
      px(ctx, 126, 48, 22, 32, '#C91D2C');
      px(ctx, 120, 48, 34, 9, '#C91D2C');
      px(ctx, 172, 48, 22, 32, '#C91D2C');
      px(ctx, 166, 48, 34, 9, '#C91D2C');
      ctx.fillStyle = '#F2E7D8';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('7', 137, 68);
      ctx.fillText('10', 183, 68);
    } else if (prop === 'corner_flag') {
      px(ctx, 250, 114, 2, 26, '#F2E7D8');
      px(ctx, 252, 114, 9, 6, '#DC052D');
    } else if (prop === 'trophy_meisterschale') {
      // Silver platter icon near center-top display or podium
      ctx.fillStyle = '#DDD6C7';
      ctx.beginPath();
      ctx.arc(160, 88, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#B89B54';
      ctx.beginPath();
      ctx.arc(160, 88, 3, 0, Math.PI * 2);
      ctx.fill();
    } else if (prop === 'trophy_ucl') {
      px(ctx, 155, 80, 10, 12, '#DFDBD2');
      px(ctx, 153, 82, 2, 7, '#DFDBD2');
      px(ctx, 165, 82, 2, 7, '#DFDBD2');
      px(ctx, 157, 92, 6, 4, '#B5ADA0');
    } else if (prop === 'trophy_pokal') {
      px(ctx, 172, 82, 8, 10, '#E0B24C');
      px(ctx, 174, 92, 4, 4, '#A87C2D');
    }
  });
}

function drawPixelActor(
  ctx: CanvasRenderingContext2D,
  actor: PixelActor,
  progress: number,
  t: number
) {
  const ease = Math.min(1, progress * 1.15);
  const cx =
    actor.targetX !== undefined
      ? actor.x + (actor.targetX - actor.x) * ease
      : actor.x;
  const cy =
    actor.targetY !== undefined
      ? actor.y + (actor.targetY - actor.y) * ease
      : actor.y;

  if (actor.role === 'duck') {
    const bob = Math.round(Math.sin(t * 14) * 1.5);
    px(ctx, cx - 3, cy + bob, 6, 4, '#F5EFE6');
    px(ctx, cx + 2, cy - 3 + bob, 3, 3, '#F5EFE6');
    px(ctx, cx + 5, cy - 2 + bob, 2, 1, '#E89B32');
    return;
  }

  const kit = getKitColors(actor.kitStyle);
  const skin = actor.skinTone ?? '#E6B996';
  const hair = actor.hairColor ?? '#3B2C24';
  const stride = Math.round(Math.sin(t * 11 + cx * 0.2) * 2);
  const wave = Math.round(Math.sin(t * 5) * 1.5);

  // Ground shadow
  ctx.fillStyle = 'rgba(12, 10, 9, 0.38)';
  ctx.beginPath();
  ctx.ellipse(cx, cy + 12, 6, 2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Special pose adjustments
  let yOffset = 0;
  if (actor.action === 'run' || actor.action === 'dribble' || actor.action === 'chase_duck') {
    yOffset = -Math.abs(Math.round(Math.sin(t * 11) * 1.5));
  } else if (actor.action === 'header' || actor.action === 'volley') {
    yOffset = -Math.round(Math.max(0, Math.sin(progress * Math.PI)) * 9);
  } else if (actor.action === 'dive_save') {
    // Horizontal dive pose
    px(ctx, cx - 10, cy + 2, 14, 6, kit.primary);
    px(ctx, cx - 15, cy + 3, 5, 4, kit.shorts);
    px(ctx, cx + 4, cy + 1, 5, 5, skin);
    px(ctx, cx + 6, cy - 1, 4, 2, '#F7F3EA'); // white glove
    return;
  } else if (actor.action === 'sit_quiet') {
    // Sitting on turf
    px(ctx, cx - 4, cy + 5, 8, 7, kit.primary);
    px(ctx, cx - 4, cy - 1, 8, 6, skin);
    px(ctx, cx - 4, cy - 2, 8, 3, hair);
    px(ctx, cx + (actor.facing === 'right' ? 3 : -8), cy + 9, 6, 3, kit.shorts);
    return;
  } else if (actor.action === 'tie_laces') {
    // Kneeling / leaning forward
    px(ctx, cx - 4, cy + 3, 8, 7, kit.primary);
    px(ctx, cx - 2, cy - 2, 7, 5, skin);
    px(ctx, cx - 2, cy - 3, 7, 2, hair);
    px(ctx, cx - 3, cy + 9, 7, 3, kit.shorts);
    return;
  } else if (actor.action === 'slide_knees') {
    yOffset = 3;
  }

  const py = cy + yOffset;

  // Legs
  if (actor.action === 'run' || actor.action === 'dribble' || actor.action === 'walk_tunnel' || actor.action === 'chase_duck') {
    px(ctx, cx - 3 + stride, py + 7, 2, 5, skin);
    px(ctx, cx + 1 - stride, py + 7, 2, 5, skin);
    px(ctx, cx - 3 + stride, py + 11, 3, 2, '#1A1615');
    px(ctx, cx + 1 - stride, py + 11, 3, 2, '#1A1615');
  } else {
    px(ctx, cx - 3, py + 7, 2, 5, skin);
    px(ctx, cx + 1, py + 7, 2, 5, skin);
    px(ctx, cx - 3, py + 11, 3, 2, '#1A1615');
    px(ctx, cx + 1, py + 11, 3, 2, '#1A1615');
  }

  // Shorts
  px(ctx, cx - 4, py + 4, 8, 4, kit.shorts);

  // Torso / Kit
  px(ctx, cx - 4, py - 3, 8, 8, kit.primary);
  if (actor.kitStyle === 'red_blue_stripe') {
    px(ctx, cx - 2, py - 3, 2, 8, kit.secondary);
    px(ctx, cx + 2, py - 3, 2, 8, kit.secondary);
  } else if (actor.kitStyle === 'gold_trim') {
    px(ctx, cx - 4, py - 3, 8, 1, kit.secondary);
  }

  // Tiny jersey number
  if (actor.number) {
    ctx.fillStyle = '#F5EDE0';
    ctx.font = 'bold 5px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(actor.number, cx, py + 3);
  }

  // Arms
  if (actor.action === 'lift_trophy') {
    px(ctx, cx - 6, py - 9, 2, 7, kit.primary);
    px(ctx, cx + 4, py - 9, 2, 7, kit.primary);
    // Trophy held high
    px(ctx, cx - 4, py - 16, 8, 7, '#E0B24C');
    px(ctx, cx - 6, py - 15, 2, 4, '#E0B24C');
    px(ctx, cx + 4, py - 15, 2, 4, '#E0B24C');
  } else if (actor.action === 'wave_hat') {
    px(ctx, cx - 6, py - 2, 2, 6, kit.primary);
    px(ctx, cx + 4, py - 7 + wave, 2, 6, kit.primary);
    // Bavarian hat raised
    px(ctx, cx + 3, py - 10 + wave, 5, 3, '#3B4F3B');
  } else {
    px(ctx, cx - 6, py - 2, 2, 6, kit.primary);
    px(ctx, cx + 4, py - 2, 2, 6, kit.primary);
    if (actor.role === 'keeper') {
      px(ctx, cx - 6, py + 3, 2, 2, '#F7F3EA');
      px(ctx, cx + 4, py + 3, 2, 2, '#F7F3EA');
    }
  }

  // Head & Hair
  px(ctx, cx - 3, py - 9, 6, 6, skin);
  px(ctx, cx - 3, py - 10, 6, 3, hair);
}

function drawBall(ctx: CanvasRenderingContext2D, shot: SceneShot, progress: number) {
  if (!shot.ball) return;
  const {x, y, targetX, targetY, arcHeight = 0} = shot.ball;
  const p = Math.min(1, progress * 1.1);
  const bx = x + (targetX - x) * p;
  const arc = Math.sin(p * Math.PI) * arcHeight;
  const by = y + (targetY - y) * p - arc;

  // Shadow on pitch
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.fillRect(Math.round(bx - 2), Math.round(y + (targetY - y) * p + 2), 4, 1);

  // Classic pixel ball
  px(ctx, bx - 2, by - 2, 4, 4, '#F5EFE6');
  px(ctx, bx - 1, by - 1, 2, 2, '#241F1C');
}

function drawWeatherParticles(ctx: CanvasRenderingContext2D, weather: WeatherType, t: number) {
  if (weather === 'rain') {
    ctx.strokeStyle = 'rgba(205, 222, 240, 0.35)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 45; i++) {
      const rx = ((i * 29 + t * 140) % (NATIVE_W + 40)) - 20;
      const ry = (i * 19 + t * 230) % NATIVE_H;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 4, ry + 8);
      ctx.stroke();
    }
  } else if (weather === 'snow') {
    particles.forEach((p, idx) => {
      const sy = (p.y + t * 22 * p.vy) % NATIVE_H;
      const sx = (p.x + Math.sin(t * 2 + idx) * 6 + NATIVE_W) % NATIVE_W;
      px(ctx, sx, sy, p.size, p.size, 'rgba(242, 246, 252, 0.78)');
    });
  } else if (weather === 'confetti') {
    particles.forEach((p, idx) => {
      const sy = (p.y + t * 34 * p.vy) % NATIVE_H;
      const sx = (p.x + Math.sin(t * 3.5 + idx) * 9 + NATIVE_W) % NATIVE_W;
      px(ctx, sx, sy, 2, 2, p.color);
    });
  } else if (weather === 'amber_nostalgia' || weather === 'starry_memorial') {
    // Floating warm cinema dust motes
    particles.slice(0, 26).forEach((p, idx) => {
      const sy = (p.y - t * 8 * p.vy + NATIVE_H * 10) % NATIVE_H;
      const sx = (p.x + Math.sin(t * 1.2 + idx) * 8 + NATIVE_W) % NATIVE_W;
      px(ctx, sx, sy, 1, 1, 'rgba(246, 206, 134, 0.45)');
    });
  }
}

export function renderPixelScene(
  ctx: CanvasRenderingContext2D,
  shot: SceneShot,
  progress: number,
  elapsedSec: number
): void {
  ctx.imageSmoothingEnabled = false;
  ctx.save();

  // Gentle camera motion inside overscanned transform
  let camX = 0;
  let camY = 0;
  let scale = 1;
  if (shot.camera === 'pan_right') {
    camX = -progress * 8;
  } else if (shot.camera === 'pan_left') {
    camX = progress * 8;
  } else if (shot.camera === 'zoom_in') {
    scale = 1 + progress * 0.05;
    camX = -(NATIVE_W * (scale - 1)) / 2;
    camY = -(NATIVE_H * (scale - 1)) / 2;
  } else if (shot.camera === 'slow_drift') {
    scale = 1.03;
    camX = -4 + Math.sin(elapsedSec * 0.5) * 3;
    camY = -2;
  }

  ctx.translate(camX, camY);
  ctx.scale(scale, scale);

  const isMemorial = shot.weather === 'starry_memorial' || shot.weather === 'amber_nostalgia';
  drawSkyAndLighting(ctx, shot.weather, elapsedSec);
  drawVenueBackground(ctx, shot.venue, elapsedSec, isMemorial);
  drawProps(ctx, shot.props, elapsedSec);

  // Draw actors sorted by y depth
  const sortedActors = [...shot.actors].sort((a, b) => a.y - b.y);
  sortedActors.forEach((actor) => drawPixelActor(ctx, actor, progress, elapsedSec));

  drawBall(ctx, shot, progress);
  drawWeatherParticles(ctx, shot.weather, elapsedSec);

  ctx.restore();

  // Warm cinema color grading & soft vignette
  if (shot.weather === 'amber_nostalgia' || shot.weather === 'golden_dusk') {
    ctx.fillStyle = 'rgba(218, 140, 56, 0.08)';
    ctx.fillRect(0, 0, NATIVE_W, NATIVE_H);
  }

  const vig = ctx.createRadialGradient(
    NATIVE_W / 2,
    NATIVE_H / 2,
    NATIVE_W * 0.28,
    NATIVE_W / 2,
    NATIVE_H / 2,
    NATIVE_W * 0.68
  );
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(12, 9, 8, 0.52)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, NATIVE_W, NATIVE_H);

  // In-canvas retro score/era stamp top-left if provided
  if (shot.scoreBanner) {
    ctx.fillStyle = 'rgba(19, 16, 15, 0.78)';
    ctx.fillRect(8, 8, Math.min(200, shot.scoreBanner.length * 7 + 16), 14);
    ctx.fillStyle = '#D4A84B';
    ctx.fillRect(8, 8, 2, 14);
    ctx.fillStyle = '#EFE6D8';
    ctx.font = 'bold 7px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(shot.scoreBanner, 14, 17);
  }
}
