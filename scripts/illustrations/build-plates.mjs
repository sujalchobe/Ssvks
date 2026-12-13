/**
 * Atelier Editions v3 — Full-bleed seamless hybrid miniatures (sharp + SVG).
 *
 * ZERO half-blank side strips. ZERO crude cutouts. ZERO masked-finger glitches.
 * Every painting fills 100% of the 1200×960 (5:4) frame edge-to-edge.
 * Where a painted figure already holds a real rectangular frame, letter, or document,
 * ONLY that exact inner surface is transformed into a finely lit Contra-Labs
 * black-and-ivory halftone dot-matrix display — keeping the original hands, bezels,
 * brushwork, and environment completely intact.
 *
 * Source reproductions: Cleveland Museum of Art Open Access (CC0).
 * Run: node scripts/illustrations/build-plates.mjs
 */
import sharp from "sharp";
import { writeFile, mkdir } from "node:fs/promises";

const SRC = process.env.SRC_CACHE || "/tmp/folio-v3";
const OUT = "public/art/folios";
const W = 1200;
const H = 960;

await mkdir(OUT, { recursive: true });

/* Pixel-accurate 1200×960 crops cleanly inside each painting's museum border. */
const CONFIG = {
  web: {
    file: "170835.jpg", // Nur Jahan holding a portrait, c. 1627 (2000×3400)
    crop: [0.21, 0.14, 0.795, 0.62], // trimmed inside the gold right border sliver
    grade: { saturation: 1.12, brightness: 1.03 },
    tintOverlay: "rgba(32, 82, 84, 0.14)",
  },
  apps: {
    file: "136472.jpg", // Raja Dilip Singh of Guler on a dais, c. 1707 (2534×3400)
    crop: [0.165, 0.30, 0.835, 0.855],
    grade: { saturation: 1.15, brightness: 1.02 },
    tintOverlay: "rgba(38, 90, 86, 0.16)",
  },
  ai: {
    file: "170866.jpg", // A Princess on a Terrace with Attendants at Night, c. 1760 (2622×3400)
    crop: [0.04, 0.22, 0.96, 0.95],
    grade: { saturation: 1.18, brightness: 1.06 },
    tintOverlay: "rgba(28, 72, 78, 0.18)",
  },
  automation: {
    file: "159533.jpg", // A Ruler Presents a Document to Visiting Nobles, Deccan c. 1700–20 (3400×2343)
    crop: [0.04, 0.06, 0.95, 0.94],
    grade: { saturation: 1.14, brightness: 1.03 },
    tintOverlay: "rgba(34, 86, 86, 0.14)",
  },
};

function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** Generate subtle Contra-Labs style pixel-cluster halftone patches in SVG. */
function pixelClusters(boxes, seed, color = "#f4ecdc") {
  const rand = seeded(seed);
  const parts = [];
  for (const [bx, by, cols, rows, step, maxOp] of boxes) {
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const dx = (c - (cols - 1) / 2) / (cols / 2);
        const dy = (r - (rows - 1) / 2) / (rows / 2);
        const falloff = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) * 0.88);
        if (rand() > falloff * 0.95) continue;
        const size = step * (0.38 + rand() * 0.24);
        const op = (falloff * maxOp * (0.45 + rand() * 0.55)).toFixed(3);
        const x = (bx + c * step).toFixed(1);
        const y = (by + r * step).toFixed(1);
        parts.push(`<rect x="${x}" y="${y}" width="${size.toFixed(1)}" height="${size.toFixed(1)}" fill="${color}" fill-opacity="${op}"/>`);
      }
    }
  }
  return parts.join("");
}

/** Build the bespoke, seamlessly integrated hybrid overlay for each plate. */
function hybridOverlay(id) {
  if (id === "web") {
    // 170835: Inner glass of the ebony-and-gold rectangular frame Nur Jahan ALREADY holds.
    // Outer frame stays 100% painted; hands at top (y~492) & bottom (y~934) stay 100% painted!
    // Inner frame corners calibrated on 1200×960 grid (trimmed right edge shifted x slightly right by ~1.5%):
    // Let's target exact inner glass: (117,521) (355,523) (348,904) (110,900)
    const poly = "115,519 357,521 350,908 108,905";
    // Loose digital dust drifting off the screen to the right into the deep emerald wall
    const rand = seeded(101);
    let dust = "";
    for (let i = 0; i < 65; i++) {
      const t = Math.pow(rand(), 0.78);
      const x = 358 + t * 560 + (rand() - 0.5) * 40;
      const y = 525 + rand() * 330 - t * 140;
      const sz = (1.8 + (1 - t * 0.6) * rand() * 3.8).toFixed(1);
      const op = ((1 - t * 0.78) * (0.25 + rand() * 0.65)).toFixed(3);
      dust += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${sz}" height="${sz}" fill="#f4ecdc" fill-opacity="${op}"/>`;
    }
    const clusters = pixelClusters(
      [
        [720, 110, 12, 8, 9, 0.22],
        [920, 260, 10, 10, 9, 0.2],
        [680, 420, 9, 7, 9, 0.16],
        [960, 620, 11, 8, 9, 0.18],
      ],
      11,
    );
    return `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <clipPath id="web-scr"><polygon points="${poly}"/></clipPath>
        <pattern id="web-dots" width="9" height="9" patternUnits="userSpaceOnUse">
          <rect width="9" height="9" fill="#141816"/>
          <circle cx="4.5" cy="4.5" r="2.2" fill="#f1ead8"/>
        </pattern>
        <linearGradient id="web-sheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#f4ecdc" stop-opacity="0.16"/>
          <stop offset="0.45" stop-color="#f4ecdc" stop-opacity="0"/>
          <stop offset="1" stop-color="#0a0e0c" stop-opacity="0.32"/>
        </linearGradient>
        <linearGradient id="web-vignette" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#132b2d" stop-opacity="0.28"/>
          <stop offset="0.35" stop-color="#132b2d" stop-opacity="0"/>
          <stop offset="0.7" stop-color="#132b2d" stop-opacity="0"/>
          <stop offset="1" stop-color="#0f2325" stop-opacity="0.5"/>
        </linearGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="${CONFIG.web.tintOverlay}"/>
      ${clusters}
      <g clip-path="url(#web-scr)">
        <rect x="104" y="515" width="258" height="398" fill="url(#web-dots)"/>
        <!-- subtle carved SS emblem in the center of the halftone tablet, echoing Contra Labs' laptop star -->
        <g transform="translate(232 710)">
          <circle r="24" fill="#141816" fill-opacity="0.92" stroke="#f1ead8" stroke-opacity="0.55" stroke-width="1.2"/>
          <path d="M-2 -9H-12v9h10v9H-12M12 -9H2v9h10v9H2" fill="none" stroke="#f1ead8" stroke-width="2.2" stroke-linecap="square"/>
        </g>
        <rect x="104" y="515" width="258" height="398" fill="url(#web-sheen)"/>
      </g>
      <!-- fine recessed inner bezel shadow so screen sits INSIDE her painted frame -->
      <polygon points="${poly}" fill="none" stroke="#0c0f0d" stroke-width="4" stroke-opacity="0.7"/>
      <polygon points="${poly}" fill="none" stroke="#d5c294" stroke-width="1" stroke-opacity="0.55"/>
      ${dust}
      <rect width="${W}" height="${H}" fill="url(#web-vignette)"/>
    </svg>`;
  }

  if (id === "apps") {
    // 136472: The exact tilted white vertical letter held in Raja Dilip Singh's left hand!
    // Calibrated from grid-136472.jpg (crop 0.165..0.835, 0.30..0.855):
    // Letter quad: top-left (725,535), top-right (782,537), bottom-right (829,634), bottom-left (771,634)
    const phone = "722,533 784,535 832,641 769,642";
    const rand = seeded(202);
    let dust = "";
    for (let i = 0; i < 60; i++) {
      const t = Math.pow(rand(), 0.8);
      const x = 768 + t * 220 + (rand() - 0.5) * 90;
      const y = 532 - t * 340 + (rand() - 0.5) * 40;
      const sz = (1.8 + (1 - t * 0.5) * rand() * 3.4).toFixed(1);
      const op = ((1 - t * 0.72) * (0.25 + rand() * 0.6)).toFixed(3);
      dust += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${sz}" height="${sz}" fill="#f4ecdc" fill-opacity="${op}"/>`;
    }
    const clusters = pixelClusters(
      [
        [420, 80, 12, 8, 9, 0.22],
        [820, 160, 11, 9, 9, 0.24],
        [540, 240, 9, 7, 9, 0.16],
        [980, 90, 9, 8, 9, 0.18],
      ],
      22,
    );
    return `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <clipPath id="app-scr"><polygon points="${phone}"/></clipPath>
        <pattern id="app-dots" width="6.5" height="6.5" patternUnits="userSpaceOnUse" patternTransform="rotate(24)">
          <rect width="6.5" height="6.5" fill="#141816"/>
          <circle cx="3.25" cy="3.25" r="1.65" fill="#f4ecdc"/>
        </pattern>
        <linearGradient id="app-vignette" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#173330" stop-opacity="0.28"/>
          <stop offset="0.35" stop-color="#173330" stop-opacity="0"/>
          <stop offset="0.68" stop-color="#173330" stop-opacity="0"/>
          <stop offset="1" stop-color="#122624" stop-opacity="0.52"/>
        </linearGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="${CONFIG.apps.tintOverlay}"/>
      ${clusters}
      <!-- subtle contact shadow behind the phone -->
      <polygon points="${phone}" transform="translate(3,4)" fill="#0c1512" fill-opacity="0.38"/>
      <g clip-path="url(#app-scr)">
        <rect x="716" y="528" width="124" height="120" fill="url(#app-dots)"/>
      </g>
      <polygon points="${phone}" fill="none" stroke="#181d1a" stroke-width="2.4"/>
      <polygon points="${phone}" fill="none" stroke="#e5dcc6" stroke-width="0.9" stroke-opacity="0.65"/>
      ${dust}
      <rect width="${W}" height="${H}" fill="url(#app-vignette)"/>
    </svg>`;
  }

  if (id === "ai") {
    // 170866: Night terrace with velvety dark palace window recesses & open dark archway on right!
    // We illuminate the dark architectural recesses with luminous halftone neural constellations.
    const clusters = pixelClusters(
      [
        [312, 232, 14, 18, 9, 0.34], // left central doorway recess
        [478, 194, 11, 16, 9, 0.32], // upper arched bay
        [475, 362, 10, 15, 9, 0.28], // lower recessed niche
        [990, 140, 20, 26, 10, 0.32], // right night sky archway
        [604, 214, 7, 13, 9, 0.26],  // side alcove
      ],
      33,
    );
    // Fine geometric neural constellation floating in the dark right night-sky archway
    const nodes = [
      [1028, 220], [1110, 186], [1152, 268], [1072, 294],
      [1018, 356], [1124, 368], [1062, 434], [1148, 458],
    ];
    const edges = [[0,1],[1,2],[0,3],[1,3],[2,3],[3,4],[3,5],[2,5],[4,6],[5,6],[5,7],[6,7]];
    const graph = [
      ...edges.map(([a, b]) => `<line x1="${nodes[a][0]}" y1="${nodes[a][1]}" x2="${nodes[b][0]}" y2="${nodes[b][1]}" stroke="#f4ecdc" stroke-opacity="0.42" stroke-width="1.1"/>`),
      ...nodes.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i === 3 ? 4.5 : 2.8}" fill="${i === 3 ? "#c8553d" : "#f4ecdc"}" fill-opacity="0.92"/>`),
    ].join("");
    return `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ai-vignette" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0f2427" stop-opacity="0.32"/>
          <stop offset="0.35" stop-color="#0f2427" stop-opacity="0"/>
          <stop offset="0.65" stop-color="#0f2427" stop-opacity="0"/>
          <stop offset="1" stop-color="#0d1e21" stop-opacity="0.58"/>
        </linearGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="${CONFIG.ai.tintOverlay}"/>
      ${clusters}
      ${graph}
      <rect width="${W}" height="${H}" fill="url(#ai-vignette)"/>
    </svg>`;
  }

  // automation — 159533: A Ruler Presents a Document to Visiting Nobles (Deccan, deep emerald-teal sky!)
  // Ruler's held document quad calibrated on grid-159533.jpg: (442,434) (461,440) (448,484) (429,478)
  const doc = "442,434 461,440 448,484 429,478";
  const rand = seeded(404);
  // Flowing halftone dispatch stream arching across the emerald-teal sky from the ruler's hand to the visiting nobles
  let stream = "";
  for (let i = 0; i < 85; i++) {
    const t = i / 84;
    const x = 456 + t * 440 + (rand() - 0.5) * 18;
    const arc = Math.sin(t * Math.PI) * 140;
    const y = 436 - arc - t * 35 + (rand() - 0.5) * (16 + Math.sin(t * Math.PI) * 34);
    const sz = (1.8 + Math.sin(t * Math.PI) * 2.6 + rand() * 1.4).toFixed(1);
    const op = (0.22 + Math.sin(t * Math.PI) * 0.62).toFixed(3);
    const fill = i % 19 === 0 ? "#c8553d" : "#f4ecdc";
    stream += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${sz}" height="${sz}" fill="${fill}" fill-opacity="${op}"/>`;
  }
  const clusters = pixelClusters(
    [
      [140, 120, 12, 7, 9, 0.22],
      [480, 150, 14, 8, 9, 0.22],
      [840, 110, 12, 8, 9, 0.24],
    ],
    44,
  );
  return `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <clipPath id="auto-scr"><polygon points="${doc}"/></clipPath>
      <pattern id="auto-dots" width="4.5" height="4.5" patternUnits="userSpaceOnUse" patternTransform="rotate(18)">
        <rect width="4.5" height="4.5" fill="#141916"/>
        <circle cx="2.25" cy="2.25" r="1.2" fill="#f4ecdc"/>
      </pattern>
      <linearGradient id="auto-vignette" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#142d2f" stop-opacity="0.34"/>
        <stop offset="0.36" stop-color="#142d2f" stop-opacity="0"/>
        <stop offset="0.65" stop-color="#142d2f" stop-opacity="0"/>
        <stop offset="1" stop-color="#122728" stop-opacity="0.54"/>
      </linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="${CONFIG.automation.tintOverlay}"/>
    ${clusters}
    ${stream}
    <g clip-path="url(#auto-scr)">
      <rect x="424" y="430" width="44" height="58" fill="url(#auto-dots)"/>
    </g>
    <polygon points="${doc}" fill="none" stroke="#161b18" stroke-width="1.8"/>
    <polygon points="${doc}" fill="none" stroke="#ede4cd" stroke-width="0.7" stroke-opacity="0.7"/>
    <rect width="${W}" height="${H}" fill="url(#auto-vignette)"/>
  </svg>`;
}

const previews = {};
for (const [id, cfg] of Object.entries(CONFIG)) {
  const srcPath = `${SRC}/${cfg.file}`;
  const m = await sharp(srcPath).metadata();
  const [l, t, r, b] = cfg.crop;
  const ex = {
    left: Math.round(l * m.width),
    top: Math.round(t * m.height),
    width: Math.round((r - l) * m.width),
    height: Math.round((b - t) * m.height),
  };

  // Base full-bleed painting (registered identically for both source and edition!)
  const baseBuf = await sharp(srcPath)
    .extract(ex)
    .resize(W, H, { fit: "cover", position: "centre" })
    .modulate(cfg.grade)
    .png()
    .toBuffer();

  // Save pixel-registered source study
  await sharp(baseBuf).webp({ quality: 86, effort: 6 }).toFile(`${OUT}/${id}-source.webp`);

  // Save full-bleed seamless studio edition
  await sharp(baseBuf)
    .composite([{ input: Buffer.from(hybridOverlay(id)), left: 0, top: 0 }])
    .webp({ quality: 88, effort: 6 })
    .toFile(`${OUT}/${id}-edition.webp`);

  // Also refresh story collage fragments cleanly from the new seamless editions
  if (id === "web") {
    await sharp(`${OUT}/web-edition.webp`).extract({ left: 60, top: 440, width: 420, height: 500 }).webp({ quality: 86 }).toFile(`${OUT}/messenger-detail.webp`);
  }
  if (id === "apps") {
    await sharp(`${OUT}/apps-edition.webp`).extract({ left: 480, top: 340, width: 440, height: 480 }).webp({ quality: 86 }).toFile(`${OUT}/listener-detail.webp`);
  }

  previews[id] = {};
  for (const kind of ["edition", "source"]) {
    const thumb = await sharp(`${OUT}/${id}-${kind}.webp`).resize(48, 38, { fit: "cover" }).webp({ quality: 55 }).toBuffer();
    previews[id][kind] = `data:image/webp;base64,${thumb.toString("base64")}`;
  }
  console.log(`Built full-bleed ${id}-edition.webp & ${id}-source.webp`);
}

await writeFile(
  "src/lib/folio-previews.ts",
  `/* Low-resolution colour-matched previews generated from the delivered prints. */\nexport const folioPreviews = ${JSON.stringify(previews, null, 2)} as const;\n`,
);
console.log("Updated src/lib/folio-previews.ts");
