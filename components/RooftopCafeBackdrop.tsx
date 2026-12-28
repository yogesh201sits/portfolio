'use client';

import { motion } from 'framer-motion';

// Far hazy skyscraper silhouettes — tall, slender towers framing the sunset
const FAR_SKYSCRAPERS = [
  { x: 0, y: 246, w: 68, h: 256, spire: 34, beacon: true },
  { x: 64, y: 298, w: 54, h: 204 },
  { x: 114, y: 218, w: 62, h: 284, step: true },
  { x: 172, y: 312, w: 58, h: 190 },
  { x: 226, y: 268, w: 48, h: 234, slant: 'right' as const },
  { x: 270, y: 326, w: 72, h: 176 },
  { x: 338, y: 282, w: 56, h: 220, spire: 28 },
  { x: 390, y: 318, w: 68, h: 184 },
  { x: 454, y: 256, w: 58, h: 246, step: true },
  { x: 508, y: 304, w: 64, h: 198 },
  { x: 568, y: 228, w: 52, h: 274, spire: 44 },
  { x: 616, y: 286, w: 66, h: 216, slant: 'left' as const },
  { x: 678, y: 318, w: 58, h: 184 },
  { x: 732, y: 264, w: 64, h: 238, step: true },
  { x: 792, y: 204, w: 58, h: 298, spire: 56, beacon: true },
  { x: 846, y: 272, w: 56, h: 230 },
  { x: 898, y: 296, w: 62, h: 206 },
  { x: 956, y: 248, w: 68, h: 254, slant: 'right' as const },
  { x: 1020, y: 180, w: 62, h: 322, spire: 60, step: true, beacon: true },
  { x: 1078, y: 258, w: 60, h: 244 },
  { x: 1134, y: 222, w: 58, h: 280, step: true },
  { x: 1188, y: 276, w: 56, h: 226, slant: 'left' as const },
  { x: 1240, y: 194, w: 66, h: 308, spire: 48, step: true, beacon: true },
  { x: 1302, y: 264, w: 58, h: 238 },
  { x: 1356, y: 214, w: 88, h: 288, spire: 40 },
] as const;

// Mid skyscraper layer — sharper architectural depth with subtle curtain-wall lines
const MID_SKYSCRAPERS = [
  { x: 18, y: 326, w: 60, h: 176, crown: 'step' as const, grid: true },
  { x: 92, y: 288, w: 54, h: 214, crown: 'flat' as const },
  { x: 158, y: 348, w: 68, h: 154, crown: 'flat' as const },
  { x: 244, y: 332, w: 58, h: 170, crown: 'slant' as const, grid: true },
  { x: 320, y: 356, w: 64, h: 146, crown: 'flat' as const },
  { x: 404, y: 314, w: 56, h: 188, crown: 'step' as const, grid: true },
  { x: 480, y: 344, w: 72, h: 158, crown: 'flat' as const },
  { x: 582, y: 292, w: 58, h: 210, crown: 'step' as const, grid: true },
  { x: 656, y: 334, w: 66, h: 168, crown: 'flat' as const },
  { x: 752, y: 316, w: 60, h: 186, crown: 'slant' as const, grid: true },
  { x: 828, y: 262, w: 64, h: 240, crown: 'step' as const, grid: true },
  { x: 912, y: 338, w: 58, h: 164, crown: 'flat' as const },
  { x: 984, y: 304, w: 62, h: 198, crown: 'step' as const, grid: true },
  { x: 1062, y: 274, w: 56, h: 228, crown: 'slant' as const, grid: true },
  { x: 1138, y: 312, w: 68, h: 190, crown: 'flat' as const },
  { x: 1218, y: 296, w: 58, h: 206, crown: 'step' as const, grid: true },
  { x: 1292, y: 328, w: 66, h: 174, crown: 'flat' as const },
] as const;

// Foreground cozy neighborhood rooftops immediately behind the café railing
const FRONT_SKYLINE = [
  { x: 0, y: 392, w: 76, h: 110 },
  { x: 118, y: 382, w: 64, h: 120 },
  { x: 208, y: 406, w: 86, h: 96 },
  { x: 356, y: 396, w: 72, h: 106 },
  { x: 462, y: 412, w: 94, h: 90 },
  { x: 618, y: 398, w: 82, h: 104 },
  { x: 726, y: 410, w: 74, h: 92 },
  { x: 846, y: 388, w: 78, h: 114 },
  { x: 954, y: 404, w: 84, h: 98 },
  { x: 1086, y: 378, w: 72, h: 124 },
  { x: 1188, y: 394, w: 86, h: 108 },
  { x: 1308, y: 402, w: 68, h: 100 },
] as const;

// Warm glowing dusk windows & sunset reflections across the skyscrapers
const SKYLINE_WINDOWS = [
  { x: 30, y: 344, w: 4, h: 7, warm: true },
  { x: 42, y: 344, w: 4, h: 7, warm: false },
  { x: 54, y: 360, w: 4, h: 7, warm: true },
  { x: 30, y: 376, w: 4, h: 7, warm: false },
  { x: 106, y: 304, w: 4, h: 7, warm: true },
  { x: 120, y: 320, w: 4, h: 7, warm: true },
  { x: 106, y: 336, w: 4, h: 7, warm: false },
  { x: 120, y: 354, w: 4, h: 7, warm: true },
  { x: 174, y: 366, w: 4, h: 6, warm: true },
  { x: 190, y: 366, w: 4, h: 6, warm: false },
  { x: 258, y: 350, w: 4, h: 7, warm: true },
  { x: 274, y: 368, w: 4, h: 7, warm: true },
  { x: 258, y: 386, w: 4, h: 7, warm: false },
  { x: 418, y: 332, w: 4, h: 7, warm: true },
  { x: 432, y: 348, w: 4, h: 7, warm: false },
  { x: 418, y: 364, w: 4, h: 7, warm: true },
  { x: 498, y: 362, w: 4, h: 6, warm: true },
  { x: 514, y: 378, w: 4, h: 6, warm: false },
  { x: 596, y: 310, w: 4, h: 7, warm: true },
  { x: 610, y: 310, w: 4, h: 7, warm: true },
  { x: 596, y: 328, w: 4, h: 7, warm: false },
  { x: 610, y: 346, w: 4, h: 7, warm: true },
  { x: 624, y: 328, w: 4, h: 7, warm: true },
  { x: 672, y: 352, w: 4, h: 7, warm: true },
  { x: 688, y: 368, w: 4, h: 7, warm: false },
  { x: 768, y: 334, w: 4, h: 7, warm: true },
  { x: 784, y: 350, w: 4, h: 7, warm: true },
  { x: 842, y: 280, w: 4, h: 7, warm: true },
  { x: 856, y: 280, w: 4, h: 7, warm: false },
  { x: 870, y: 296, w: 4, h: 7, warm: true },
  { x: 842, y: 314, w: 4, h: 7, warm: true },
  { x: 856, y: 332, w: 4, h: 7, warm: true },
  { x: 870, y: 350, w: 4, h: 7, warm: false },
  { x: 928, y: 356, w: 4, h: 7, warm: true },
  { x: 998, y: 322, w: 4, h: 7, warm: true },
  { x: 1014, y: 338, w: 4, h: 7, warm: false },
  { x: 1028, y: 322, w: 4, h: 7, warm: true },
  { x: 1076, y: 292, w: 4, h: 7, warm: true },
  { x: 1090, y: 308, w: 4, h: 7, warm: true },
  { x: 1076, y: 326, w: 4, h: 7, warm: false },
  { x: 1090, y: 344, w: 4, h: 7, warm: true },
  { x: 1154, y: 330, w: 4, h: 7, warm: true },
  { x: 1170, y: 330, w: 4, h: 7, warm: false },
  { x: 1184, y: 348, w: 4, h: 7, warm: true },
  { x: 1232, y: 314, w: 4, h: 7, warm: true },
  { x: 1246, y: 314, w: 4, h: 7, warm: true },
  { x: 1232, y: 332, w: 4, h: 7, warm: false },
  { x: 1246, y: 350, w: 4, h: 7, warm: true },
  { x: 1308, y: 346, w: 4, h: 7, warm: true },
  { x: 1326, y: 362, w: 4, h: 7, warm: false },
] as const;

const BALUSTER_X = Array.from({ length: 45 }, (_, i) => 16 + i * 32);

const DECK_LINES_X = [120, 260, 400, 540, 680, 820, 960, 1100, 1240, 1380] as const;

const TWILIGHT_SPARKS = [
  { x: 210, y: 112, r: 1.4, delay: 0.2, dur: 4.2 },
  { x: 520, y: 96, r: 1.3, delay: 1.4, dur: 3.8 },
  { x: 865, y: 108, r: 1.5, delay: 0.7, dur: 4.6 },
  { x: 1045, y: 126, r: 1.4, delay: 1.9, dur: 4.0 },
  { x: 1168, y: 98, r: 1.4, delay: 0.5, dur: 3.6 },
] as const;

const SUNSET_BIRDS = [
  { x: 642, y: 184, s: 1.0 },
  { x: 666, y: 174, s: 0.78 },
  { x: 682, y: 192, s: 0.65 },
] as const;

export default function RooftopCafeBackdrop() {
  return (
    <svg
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 1440 700"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        {/* Layered warm golden-hour sunset sky */}
        <linearGradient id="cafe-sunset-sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f0ece6" stopOpacity="0" />
          <stop offset="22%" stopColor="#f5e2d9" stopOpacity="0.24" />
          <stop offset="50%" stopColor="#fad0bd" stopOpacity="0.46" />
          <stop offset="76%" stopColor="#fcb59c" stopOpacity="0.54" />
          <stop offset="94%" stopColor="#f6c1a2" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#ecc8b2" stopOpacity="0.44" />
        </linearGradient>

        {/* Wide atmospheric sunset glow radiating behind the skyscrapers */}
        <radialGradient id="cafe-sunset-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff8e3" stopOpacity="0.98" />
          <stop offset="24%" stopColor="#ffd79e" stopOpacity="0.62" />
          <stop offset="50%" stopColor="#fc9e84" stopOpacity="0.34" />
          <stop offset="78%" stopColor="#fc8a7d" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#fc8a7d" stopOpacity="0" />
        </radialGradient>

        {/* Warm sunset disk with smooth golden-coral fade */}
        <linearGradient id="cafe-sun-disk" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fffbec" stopOpacity="0.96" />
          <stop offset="48%" stopColor="#ffd18f" stopOpacity="0.86" />
          <stop offset="82%" stopColor="#fc9a80" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#f4846e" stopOpacity="0.46" />
        </linearGradient>

        {/* Far hazy towers blending into the sunset mist */}
        <linearGradient id="cafe-far-tower" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#d4bcb4" stopOpacity="0.4" />
          <stop offset="65%" stopColor="#ccb3a8" stopOpacity="0.56" />
          <stop offset="100%" stopColor="#c9b4a8" stopOpacity="0.64" />
        </linearGradient>

        {/* Mid towers */}
        <linearGradient id="cafe-mid-tower" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#dbc9bf" stopOpacity="0.66" />
          <stop offset="100%" stopColor="#cdbeb3" stopOpacity="0.8" />
        </linearGradient>

        {/* Rooftop terrace floor catching soft sunset light */}
        <linearGradient id="cafe-deck-fade" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e6d3c6" stopOpacity="0.54" />
          <stop offset="35%" stopColor="#dfd5ca" stopOpacity="0.46" />
          <stop offset="100%" stopColor="#d6ccc0" stopOpacity="0.22" />
        </linearGradient>

        <radialGradient id="cafe-deck-sun-pool" cx="50%" cy="0%" r="70%">
          <stop offset="0%" stopColor="#ffd9b3" stopOpacity="0.34" />
          <stop offset="55%" stopColor="#fc9e84" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#fc9e84" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="cafe-candle-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff7c2" stopOpacity="0.88" />
          <stop offset="45%" stopColor="#ffd84d" stopOpacity="0.36" />
          <stop offset="100%" stopColor="#ffb703" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="cafe-door-warmth" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe58f" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#ffb703" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Minimal warm sunset sky */}
      <rect x="0" y="0" width="1440" height="502" fill="url(#cafe-sunset-sky)" />

      {/* Low glowing sunset sun framed behind the tall skyscrapers */}
      <circle cx="720" cy="272" r="285" fill="url(#cafe-sunset-halo)" />
      {/* Subtle delicate outer atmospheric ring */}
      <circle
        cx="720"
        cy="272"
        r="138"
        stroke="#fff6e8"
        strokeOpacity="0.32"
        strokeWidth="1"
      />
      <circle cx="720" cy="272" r="106" fill="url(#cafe-sun-disk)" />
      {/* Atmospheric haze bands crossing the lower sun disk */}
      <g fill="#fad2be" fillOpacity="0.52">
        <rect x="606" y="294" width="228" height="5" rx="2.5" />
        <rect x="622" y="314" width="196" height="4.5" rx="2.25" />
        <rect x="646" y="334" width="148" height="4" rx="2" />
      </g>

      {/* Distant sunset cloud ribbons drifting slowly */}
      <motion.g
        animate={{ x: [0, 14, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        fill="#fff6ee"
        fillOpacity="0.52"
      >
        <rect x="382" y="168" width="152" height="10" rx="5" />
        <rect x="418" y="158" width="84" height="8" rx="4" />
      </motion.g>
      <motion.g
        animate={{ x: [0, -12, 0] }}
        transition={{ duration: 22, delay: 2, repeat: Infinity, ease: 'easeInOut' }}
        fill="#ffe8dc"
        fillOpacity="0.48"
      >
        <rect x="862" y="148" width="164" height="11" rx="5.5" />
        <rect x="902" y="138" width="90" height="8" rx="4" />
      </motion.g>
      <motion.g
        animate={{ x: [0, 10, 0] }}
        transition={{ duration: 26, delay: 1, repeat: Infinity, ease: 'easeInOut' }}
        fill="#ffefe4"
        fillOpacity="0.38"
      >
        <rect x="112" y="188" width="118" height="8" rx="4" />
        <rect x="136" y="180" width="66" height="6" rx="3" />
      </motion.g>

      {/* Minimal distant birds gliding near the sunset */}
      <motion.g
        animate={{ x: [0, 18, 0], y: [0, -4, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        stroke="#6b4f44"
        strokeOpacity="0.32"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {SUNSET_BIRDS.map((bird, i) => (
          <path
            key={`bird-${i}`}
            d={`M ${bird.x - 8 * bird.s} ${bird.y} Q ${bird.x - 3 * bird.s} ${bird.y - 5 * bird.s} ${bird.x} ${bird.y} Q ${bird.x + 3 * bird.s} ${bird.y - 5 * bird.s} ${bird.x + 8 * bird.s} ${bird.y}`}
          />
        ))}
      </motion.g>

      {/* Faint twilight sparkles under the string lights */}
      {TWILIGHT_SPARKS.map((s, i) => (
        <motion.circle
          key={`spark-${i}`}
          cx={s.x}
          cy={s.y}
          r={s.r}
          fill="#d9941e"
          animate={{ opacity: [0.14, 0.48, 0.14] }}
          transition={{ duration: s.dur, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* Layer 1: Far hazy skyscrapers with spires, setbacks, slanted roofs & beacons */}
      <g>
        {FAR_SKYSCRAPERS.map((b, i) => {
          const cx = b.x + b.w / 2;
          const spireBaseY = 'step' in b && b.step ? b.y - 16 : b.y;
          const spireTopY = 'spire' in b && b.spire ? spireBaseY - b.spire : spireBaseY;
          return (
            <g key={`far-${i}`}>
              {'slant' in b && b.slant === 'right' ? (
                <path
                  d={`M ${b.x} ${b.y + 18} L ${b.x + b.w} ${b.y} V ${b.y + b.h} H ${b.x} Z`}
                  fill="url(#cafe-far-tower)"
                />
              ) : 'slant' in b && b.slant === 'left' ? (
                <path
                  d={`M ${b.x} ${b.y} L ${b.x + b.w} ${b.y + 18} V ${b.y + b.h} H ${b.x} Z`}
                  fill="url(#cafe-far-tower)"
                />
              ) : (
                <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="url(#cafe-far-tower)" />
              )}
              {'step' in b && b.step && (
                <rect
                  x={b.x + b.w * 0.18}
                  y={b.y - 16}
                  width={b.w * 0.64}
                  height={16}
                  fill="#d5c0b6"
                  fillOpacity="0.48"
                />
              )}
              {'spire' in b && b.spire && (
                <line
                  x1={cx}
                  y1={spireBaseY}
                  x2={cx}
                  y2={spireTopY}
                  stroke="#7c6358"
                  strokeOpacity="0.22"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              )}
              {'beacon' in b && b.beacon && (
                <motion.circle
                  cx={cx}
                  cy={spireTopY}
                  r="1.9"
                  fill="#fc8a7d"
                  animate={{ opacity: [0.22, 0.9, 0.22] }}
                  transition={{
                    duration: 2.6 + (i % 3) * 0.5,
                    delay: (i % 4) * 0.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              )}
            </g>
          );
        })}
        {/* Distant water tower silhouette on right skyline */}
        <path d="M 1106 314 L 1110 294 L 1134 294 L 1138 314" fill="#cbb6ab" fillOpacity="0.46" />
        <rect x="1108" y="278" width="28" height="17" rx="1.5" fill="#cbb6ab" fillOpacity="0.5" />
        <path d="M 1105 278 L 1122 266 L 1139 278 Z" fill="#cbb6ab" fillOpacity="0.5" />
      </g>

      {/* Layer 2: Mid skyscrapers with subtle glass-facade stripes & sunset rim-light */}
      <g>
        {MID_SKYSCRAPERS.map((b, i) => (
          <g key={`mid-${i}`}>
            {b.crown === 'slant' ? (
              <path
                d={`M ${b.x} ${b.y + 14} L ${b.x + b.w} ${b.y} V ${b.y + b.h} H ${b.x} Z`}
                fill="url(#cafe-mid-tower)"
                stroke="#171717"
                strokeOpacity="0.08"
                strokeWidth="1"
              />
            ) : (
              <>
                <rect
                  x={b.x}
                  y={b.y}
                  width={b.w}
                  height={b.h}
                  fill="url(#cafe-mid-tower)"
                  stroke="#171717"
                  strokeOpacity="0.08"
                  strokeWidth="1"
                />
                {b.crown === 'step' && (
                  <rect
                    x={b.x + b.w * 0.22}
                    y={b.y - 12}
                    width={b.w * 0.56}
                    height={12}
                    fill="#dfd1c7"
                    fillOpacity="0.72"
                    stroke="#171717"
                    strokeOpacity="0.07"
                    strokeWidth="1"
                  />
                )}
              </>
            )}

            {/* Ultra-subtle architectural curtain-wall mullions */}
            {'grid' in b && b.grid && (
              <g stroke="#171717" strokeOpacity="0.04" strokeWidth="1">
                <line x1={b.x + b.w * 0.33} y1={b.y + 16} x2={b.x + b.w * 0.33} y2={b.y + b.h} />
                <line x1={b.x + b.w * 0.66} y1={b.y + 16} x2={b.x + b.w * 0.66} y2={b.y + b.h} />
              </g>
            )}

            {/* Warm sunset rim highlight on sun-facing edge */}
            <line
              x1={b.x < 720 ? b.x + b.w : b.x}
              y1={b.y + 2}
              x2={b.x < 720 ? b.x + b.w : b.x}
              y2={b.y + b.h}
              stroke="#ffd4a3"
              strokeOpacity="0.54"
              strokeWidth="1.25"
            />
          </g>
        ))}
      </g>

      {/* Layer 3: Foreground low-rise rooftops immediately behind the café railing */}
      <g>
        {FRONT_SKYLINE.map((b, i) => (
          <rect
            key={`front-${i}`}
            x={b.x}
            y={b.y}
            width={b.w}
            height={b.h}
            fill="#e9dfd5"
            fillOpacity="0.76"
            stroke="#171717"
            strokeOpacity="0.085"
            strokeWidth="1"
          />
        ))}
      </g>

      {/* Sparse warm lit skyscraper windows */}
      <g>
        {SKYLINE_WINDOWS.map((win, i) => (
          <rect
            key={`win-${i}`}
            x={win.x}
            y={win.y}
            width={win.w}
            height={win.h}
            rx="0.8"
            fill={win.warm ? '#f5b942' : '#171717'}
            fillOpacity={win.warm ? 0.46 : 0.065}
          />
        ))}
      </g>

      {/* Minimal striped rooftop café awning & glowing doorway peeking on far right edge */}
      <g opacity="0.84">
        <rect
          x="1364"
          y="276"
          width="82"
          height="226"
          fill="#e7dfd4"
          fillOpacity="0.52"
          stroke="#171717"
          strokeOpacity="0.09"
          strokeWidth="1"
        />
        {/* Warm glow spilling softly out of cafe doorway */}
        <circle cx="1405" cy="356" r="66" fill="url(#cafe-door-warmth)" />
        {/* Awning body */}
        <path
          d="M 1352 278 L 1446 254 L 1446 288 L 1344 288 Z"
          fill="#f8f3ec"
          fillOpacity="0.92"
          stroke="#6b4f32"
          strokeOpacity="0.24"
          strokeWidth="1"
        />
        {/* Coral awning stripes */}
        <path d="M 1368 274 L 1384 270 L 1378 288 L 1361 288 Z" fill="#fc8a7d" fillOpacity="0.34" />
        <path d="M 1400 266 L 1416 262 L 1412 288 L 1395 288 Z" fill="#fc8a7d" fillOpacity="0.34" />
        <path d="M 1432 258 L 1446 254 L 1446 288 L 1429 288 Z" fill="#fc8a7d" fillOpacity="0.34" />
        {/* Warm doorway window */}
        <rect x="1378" y="308" width="54" height="86" rx="2" fill="#ffe28a" fillOpacity="0.28" />
        <line
          x1="1405"
          y1="308"
          x2="1405"
          y2="394"
          stroke="#6b4f32"
          strokeOpacity="0.18"
          strokeWidth="1"
        />
      </g>

      {/* Outer pergola timber posts visually anchoring the top string lights */}
      <g>
        <rect
          x="0"
          y="0"
          width="11"
          height="502"
          fill="#6b4f32"
          fillOpacity="0.22"
          stroke="#5c4428"
          strokeOpacity="0.24"
          strokeWidth="1"
        />
        <line x1="11" y1="68" x2="54" y2="0" stroke="#5c4428" strokeOpacity="0.2" strokeWidth="1.2" />

        <rect
          x="1429"
          y="0"
          width="11"
          height="502"
          fill="#6b4f32"
          fillOpacity="0.22"
          stroke="#5c4428"
          strokeOpacity="0.24"
          strokeWidth="1"
        />
        <line x1="1429" y1="68" x2="1386" y2="0" stroke="#5c4428" strokeOpacity="0.2" strokeWidth="1.2" />
      </g>

      {/* Minimal rooftop terrace railing */}
      <g stroke="#171717" strokeOpacity="0.11" strokeWidth="1.1">
        <line x1="0" y1="446" x2="1440" y2="446" strokeWidth="2.2" strokeOpacity="0.16" />
        <line x1="0" y1="452" x2="1440" y2="452" strokeOpacity="0.08" />
        <line x1="0" y1="502" x2="1440" y2="502" />
        {BALUSTER_X.map((x) => (
          <line key={`bal-${x}`} x1={x} y1="447" x2={x} y2="502" />
        ))}
      </g>

      {/* Rooftop concrete parapet ledge & subtle deck floor */}
      <rect
        x="0"
        y="502"
        width="1440"
        height="11"
        fill="#dfd5cb"
        fillOpacity="0.68"
        stroke="#171717"
        strokeOpacity="0.1"
        strokeWidth="1"
      />
      <rect x="0" y="513" width="1440" height="187" fill="url(#cafe-deck-fade)" />
      {/* Warm sunset light pool reflecting softly onto the rooftop terrace floor */}
      <rect x="0" y="513" width="1440" height="145" fill="url(#cafe-deck-sun-pool)" />
      {/* Subtle terrace perspective floor seams */}
      <g stroke="#171717" strokeOpacity="0.055" strokeWidth="1">
        {DECK_LINES_X.map((x) => {
          const offset = (x - 720) * 0.28;
          return <line key={`deck-${x}`} x1={x} y1="513" x2={x + offset} y2="700" />;
        })}
      </g>

      {/* Potted terrace plants on the parapet ledge */}
      <g transform="translate(388 474)">
        <path
          d="M 10 28 L 4 12 L 26 12 L 20 28 Z"
          fill="#fc8a7d"
          fillOpacity="0.28"
          stroke="#171717"
          strokeOpacity="0.16"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <line x1="3" y1="12" x2="27" y2="12" stroke="#171717" strokeOpacity="0.18" strokeWidth="1.2" />
        <g stroke="#4b5a4b" strokeOpacity="0.34" strokeWidth="1.2" strokeLinecap="round">
          <path d="M 15 12 C 14 4, 8 -2, 3 -4" />
          <path d="M 15 12 C 15 1, 20 -5, 25 -8" />
          <path d="M 15 12 C 12 3, 13 -6, 15 -11" />
        </g>
        <g fill="#6d7e6c" fillOpacity="0.24">
          <ellipse cx="5" cy="-4" rx="5" ry="2.2" transform="rotate(24 5 -4)" />
          <ellipse cx="23" cy="-7" rx="5.5" ry="2.3" transform="rotate(-22 23 -7)" />
          <ellipse cx="15" cy="-10" rx="2.4" ry="5.5" />
        </g>
      </g>

      <g transform="translate(1118 460)">
        <path
          d="M 12 42 L 4 18 L 36 18 L 28 42 Z"
          fill="#fc8a7d"
          fillOpacity="0.26"
          stroke="#171717"
          strokeOpacity="0.16"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <line x1="2" y1="18" x2="38" y2="18" stroke="#171717" strokeOpacity="0.18" strokeWidth="1.3" />
        <g stroke="#4b5a4b" strokeOpacity="0.34" strokeWidth="1.3" strokeLinecap="round">
          <path d="M 20 18 C 19 6, 12 -4, 4 -10" />
          <path d="M 20 18 C 20 2, 27 -8, 36 -14" />
          <path d="M 20 18 C 19 4, 19 -12, 20 -20" />
        </g>
        <g fill="#6d7e6c" fillOpacity="0.26">
          <ellipse cx="6" cy="-8" rx="6.5" ry="2.8" transform="rotate(26 6 -8)" />
          <ellipse cx="33" cy="-12" rx="7" ry="2.8" transform="rotate(-24 33 -12)" />
          <ellipse cx="20" cy="-19" rx="3" ry="7" />
          <ellipse cx="12" cy="1" rx="5.5" ry="2.4" transform="rotate(32 12 1)" />
          <ellipse cx="28" cy="-1" rx="5.5" ry="2.4" transform="rotate(-30 28 -1)" />
        </g>
      </g>

      {/* Quiet minimal bistro table & chairs silhouette — bottom left */}
      <g
        transform="translate(216 486)"
        stroke="#171717"
        strokeOpacity="0.18"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M 0 18 L 2 48" />
        <path d="M 0 46 L 26 46" />
        <path d="M 4 46 L 2 76" />
        <path d="M 24 46 L 26 76" />
        <path d="M 110 18 L 108 48" />
        <path d="M 84 46 L 110 46" />
        <path d="M 86 46 L 84 76" />
        <path d="M 106 46 L 108 76" />
        <line x1="28" y1="30" x2="82" y2="30" strokeWidth="2.2" strokeOpacity="0.22" />
        <line x1="55" y1="31" x2="55" y2="76" />
        <path d="M 38 76 L 72 76" />
        <circle cx="55" cy="24" r="16" fill="url(#cafe-candle-glow)" stroke="none" />
        <rect
          x="52"
          y="24"
          width="6"
          height="6"
          rx="1"
          fill="#fffaf0"
          fillOpacity="0.88"
          stroke="#171717"
          strokeOpacity="0.18"
          strokeWidth="0.9"
        />
        <circle cx="55" cy="21" r="1.9" fill="#ffd84d" stroke="none" />
      </g>

      {/* Right café bistro table directly supporting the existing steaming pixel coffee mug */}
      <g
        stroke="#171717"
        strokeOpacity="0.2"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect
          x="1192"
          y="489"
          width="136"
          height="6"
          rx="3"
          fill="#dfd5c7"
          fillOpacity="0.74"
          stroke="#5c4428"
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />
        <line x1="1260" y1="495" x2="1260" y2="570" stroke="#5c4428" strokeOpacity="0.27" strokeWidth="2.2" />
        <path d="M 1234 572 Q 1260 564 1286 572" stroke="#5c4428" strokeOpacity="0.26" strokeWidth="2" fill="none" />
        <ellipse cx="1260" cy="575" rx="34" ry="3.5" fill="#171717" fillOpacity="0.06" stroke="none" />

        <g stroke="#5c4428" strokeOpacity="0.24" strokeWidth="1.4">
          <path d="M 1344 458 C 1364 458, 1368 476, 1366 508" fill="none" />
          <path d="M 1330 510 L 1368 510" strokeWidth="2" />
          <path d="M 1334 511 L 1330 566" />
          <path d="M 1364 511 L 1368 566" />
          <line x1="1332" y1="540" x2="1366" y2="540" strokeOpacity="0.16" />
        </g>
      </g>
    </svg>
  );
}
