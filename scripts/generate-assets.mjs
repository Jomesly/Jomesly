import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = join(__dirname, "..");
const assetsDir = join(rootDir, "assets");

mkdirSync(assetsDir, { recursive: true });
for (const entry of readdirSync(assetsDir)) {
  if (entry.endsWith(".svg")) {
    rmSync(join(assetsDir, entry));
  }
}

const SANS =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO =
  "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace";

const LINKS = {
  portfolio: "https://nick-jamesly-portfolio.vercel.app",
  resume: "https://nick-jamesly-portfolio.vercel.app/resume.pdf",
  about: "https://nick-jamesly-portfolio.vercel.app/about",
  macroflowLive: "https://macro-flow-ecru.vercel.app/",
  macroflowRepo: "https://github.com/Jomesly/MacroFlow",
  macroflowCase: "https://nick-jamesly-portfolio.vercel.app/work/macroflow",
  resiqRepo: "https://github.com/Jomesly/Resiq",
  studybuddyRepo: "https://github.com/Jomesly/StudyBuddy",
  bantayRepo: "https://github.com/Jomesly/Bantay-Boses",
  linkedin: "https://www.linkedin.com/in/nick-jamesly-figuracion",
  email: "mailto:jameslyfiguracion@gmail.com",
  github: "https://github.com/Jomesly",
  certSap:
    "https://www.credly.com/badges/05fe8fe1-c4c2-47e0-b86e-3db034beac6d/public_url",
  certHrReact: "https://www.hackerrank.com/certificates/fa4f2579a293",
  certHrSwe: "https://www.hackerrank.com/certificates/9ad7debff728",
  certIbmData:
    "https://courses.cognitiveclass.ai/certificates/2727eefec0a34d4e8d18f854322e241a",
};

const themes = {
  light: {
    name: "light",
    bg: "#f4f5f7",
    surface: "#ffffff",
    surface2: "#eceef2",
    border: "#dcdee3",
    ink: "#111216",
    muted: "#565a64",
    accent: "#2747ff",
    onAccent: "#ffffff",
    accentSoft: "rgba(39,71,255,0.10)",
    accentBorder: "rgba(39,71,255,0.34)",
    accentPillBorder: "rgba(255,255,255,0.34)",
    invertedBg: "#111216",
    invertedText: "#f4f5f7",
    invertedMuted: "#b6bac4",
    invertedAccent: "#6276ff",
    invertedBorder: "rgba(244,245,247,0.26)",
    invertedRail: "rgba(244,245,247,0.18)",
    trackBg: "#dcdee3",
    dotInk: "#111216",
    dotAccent: "#2747ff",
  },
  dark: {
    name: "dark",
    bg: "#0e0f12",
    surface: "#16181d",
    surface2: "#1d2027",
    border: "#262931",
    ink: "#ecedef",
    muted: "#9a9ea8",
    accent: "#6276ff",
    onAccent: "#0e0f12",
    accentSoft: "rgba(98,118,255,0.14)",
    accentBorder: "rgba(98,118,255,0.40)",
    accentPillBorder: "rgba(14,15,18,0.28)",
    invertedBg: "#ecedef",
    invertedText: "#111216",
    invertedMuted: "#4b505c",
    invertedAccent: "#2747ff",
    invertedBorder: "rgba(17,18,22,0.24)",
    invertedRail: "rgba(17,18,22,0.16)",
    trackBg: "#262931",
    dotInk: "#ecedef",
    dotAccent: "#6276ff",
  },
};

const TOOLKIT_GROUPS = [
  {
    name: "Data & analysis",
    items: ["Python", "SQL", "PostgreSQL", "SQLite", "NumPy", "Recharts", "OpenCV"],
  },
  {
    name: "Frontend",
    items: ["TypeScript", "JavaScript", "HTML", "CSS", "React", "Next.js", "Tailwind CSS"],
  },
  {
    name: "Backend",
    items: ["FastAPI", "SQLAlchemy", "Supabase", "Redis"],
  },
  {
    name: "Testing & DevOps",
    items: ["Git", "GitHub Actions", "Docker", "Vercel", "Playwright", "pytest", "Vitest"],
  },
];

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function layoutPills(
  items,
  {
    x,
    y,
    maxWidth,
    height = 24,
    gapX = 6,
    gapY = 6,
    fontSize = 10.5,
    charWidth = 6.3,
    padX = 10,
  }
) {
  const placed = [];
  let cursorX = x;
  let cursorY = y;

  for (const label of items) {
    const width = Math.round(label.length * charWidth + padX * 2);
    if (cursorX > x && cursorX + width > x + maxWidth) {
      cursorX = x;
      cursorY += height + gapY;
    }
    placed.push({ label, x: cursorX, y: cursorY, width, height, fontSize });
    cursorX += width + gapX;
  }

  return placed;
}

function renderPillRow(pills, { fill, stroke, text }) {
  return pills
    .map(
      (p) =>
        `<rect x="${p.x}" y="${p.y}" width="${p.width}" height="${p.height}" rx="${p.height / 2}" fill="${fill}" stroke="${stroke}" />` +
        `<text class="mono" x="${p.x + p.width / 2}" y="${p.y + Math.round(p.height * 0.67)}" text-anchor="middle" fill="${text}" font-size="${p.fontSize}" font-weight="500">${escapeXml(p.label)}</text>`
    )
    .join("\n      ");
}

function svgShell({ width, height, title, defs = "", style = "", body }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(title)}">
  <title>${escapeXml(title)}</title>
  <defs>${defs}</defs>
  <style>
    .sans { font-family: ${SANS}; }
    .mono { font-family: ${MONO}; }
    ${style}
    @media (prefers-reduced-motion: reduce) {
      * { animation: none !important; }
    }
  </style>
  ${body}
</svg>
`;
}

function renderHero(t) {
  const dots = [];
  const cols = 15;
  const rows = 11;
  const startX = 540;
  const startY = 21;
  const step = 19;

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const nx = col / (cols - 1);
      const ny = Math.abs((row - (rows - 1) / 2) / ((rows - 1) / 2));
      const curve = Math.pow(nx, 1.25) * (1 - ny * 0.25);
      const radius = Number((1.1 + curve * 3.1).toFixed(2));
      const cx = startX + col * step;
      const cy = startY + row * step;
      const delay = (col * 0.1 + row * 0.08).toFixed(2);
      const isAccent =
        col >= 9 && ((row + col) % 3 === 0 || (col >= 13 && row >= 2 && row <= 8));
      const fill = isAccent ? t.dotAccent : t.dotInk;
      const baseOpacity = isAccent
        ? (0.28 + curve * 0.44).toFixed(2)
        : (0.1 + curve * 0.28).toFixed(2);

      dots.push(
        `<circle class="hd" cx="${cx}" cy="${cy}" r="${radius}" fill="${fill}" style="opacity:${baseOpacity};animation-delay:${delay}s" />`
      );
    }
  }

  return svgShell({
    width: 840,
    height: 232,
    title: "Nick Jamesly M. Figuracion, Full-Stack Developer and Data Analyst",
    defs: `
      <linearGradient id="heroMask" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="${t.surface}" stop-opacity="1"/>
        <stop offset="68%" stop-color="${t.surface}" stop-opacity="0.96"/>
        <stop offset="100%" stop-color="${t.surface}" stop-opacity="0"/>
      </linearGradient>
      <clipPath id="heroClip">
        <rect x="0.5" y="0.5" width="839" height="231" rx="12" />
      </clipPath>
    `,
    style: `
      @keyframes dotReveal {
        0%, 100% { opacity: 0.16; transform: scale(0.9); }
        50% { opacity: 0.92; transform: scale(1.08); }
      }
      @keyframes edgeGlide {
        0% { transform: translateX(-200px); opacity: 0; }
        20% { opacity: 0.95; }
        80% { opacity: 0.95; }
        100% { transform: translateX(880px); opacity: 0; }
      }
      @keyframes arrowShift {
        0%, 100% { transform: translate(0, 0); }
        50% { transform: translate(2px, -2px); }
      }
      .hd {
        transform-box: fill-box;
        transform-origin: center;
        animation: dotReveal 3.4s cubic-bezier(0.16, 1, 0.3, 1) infinite;
      }
      .hero-edge { animation: edgeGlide 5.8s cubic-bezier(0.16, 1, 0.3, 1) infinite; }
      .hero-arrow { animation: arrowShift 2.8s ease-in-out infinite; }
    `,
    body: `
      <rect x="0.5" y="0.5" width="839" height="231" rx="12" fill="${t.surface}" stroke="${t.border}" />
      <g clip-path="url(#heroClip)">
        ${dots.join("\n        ")}
        <rect x="0" y="0" width="560" height="232" fill="url(#heroMask)" />
        <rect class="hero-edge" x="0" y="0" width="190" height="2.5" fill="${t.accent}" opacity="0" />
      </g>
      <text class="mono" x="36" y="46" fill="${t.accent}" font-size="11.5" font-weight="600">${escapeXml("Full-Stack Developer & Data Analyst")}</text>
      <text class="sans" x="36" y="92" fill="${t.ink}" font-size="34" font-weight="800" letter-spacing="-0.03em">${escapeXml("Nick Jamesly M. Figuracion")}</text>
      <text class="sans" x="36" y="122" fill="${t.muted}" font-size="14">${escapeXml("I build full-stack applications that make data useful and")}</text>
      <text class="sans" x="36" y="142" fill="${t.muted}" font-size="14">${escapeXml("everyday tasks simpler. UI, API, database, and data end to end.")}</text>

      <rect x="36" y="168" width="166" height="36" rx="18" fill="${t.accent}" />
      <text class="sans" x="110" y="191" text-anchor="middle" fill="${t.onAccent}" font-size="12.5" font-weight="600">View portfolio</text>
      <text class="sans hero-arrow" x="165" y="191" fill="${t.onAccent}" font-size="12.5" font-weight="700">&#x2197;</text>

      <rect x="212" y="168" width="218" height="36" rx="18" fill="none" stroke="${t.border}" />
      <text class="mono" x="321" y="190" text-anchor="middle" fill="${t.ink}" font-size="11" font-weight="500">${escapeXml("BSCS Data Science · TIP '27")}</text>
    `,
  });
}

function renderQuickLink(t, { id, title, subtitle, iconSvg }) {
  return svgShell({
    width: 272,
    height: 64,
    title: `${title}, ${subtitle}`,
    style: `
      @keyframes arrowNudge-${id} {
        0%, 100% { transform: translate(0, 0); opacity: 0.72; }
        50% { transform: translate(2px, -2px); opacity: 1; }
      }
      .arrow-${id} { animation: arrowNudge-${id} 3s ease-in-out infinite; }
    `,
    body: `
      <rect x="0.5" y="0.5" width="271" height="63" rx="12" fill="${t.surface}" stroke="${t.border}" />
      <rect x="12" y="14" width="36" height="36" rx="8" fill="${t.accentSoft}" />
      <g transform="translate(21,23)">${iconSvg}</g>
      <text class="sans" x="58" y="29" fill="${t.ink}" font-size="13" font-weight="700">${escapeXml(title)}</text>
      <text class="sans" x="58" y="45" fill="${t.muted}" font-size="10.2">${escapeXml(subtitle)}</text>
      <text class="sans arrow-${id}" x="249" y="24" fill="${t.accent}" font-size="13" font-weight="600">&#x2197;</text>
    `,
  });
}

function renderStatsStrip(t) {
  const items = [
    { value: "4", label: "Full-stack applications built", delay: "0s" },
    { value: "600+", label: "Automated tests across my projects", delay: "0.5s" },
    { value: "12", label: "Markets scored live in MacroFlow", delay: "1s" },
  ];

  const cols = items
    .map((item, i) => {
      const x = i * 280;
      const divider =
        i > 0
          ? `<line x1="${x}" y1="18" x2="${x}" y2="90" stroke="${t.border}" />`
          : "";
      return `
      ${divider}
      <text class="sans st-val" x="${x + 32}" y="58" fill="${t.ink}" font-size="38" font-weight="700" letter-spacing="-0.03em" style="animation-delay:${item.delay}">${escapeXml(item.value)}</text>
      <text class="sans" x="${x + 32}" y="82" fill="${t.muted}" font-size="12">${escapeXml(item.label)}</text>`;
    })
    .join("");

  return svgShell({
    width: 840,
    height: 108,
    title: "Portfolio highlights: 4 applications, 600+ automated tests, 12 live markets",
    defs: `
      <clipPath id="statsClip">
        <rect x="0.5" y="0.5" width="839" height="107" rx="12" />
      </clipPath>
    `,
    style: `
      @keyframes topRule {
        0% { transform: translateX(-220px); opacity: 0; }
        20% { opacity: 1; }
        80% { opacity: 1; }
        100% { transform: translateX(880px); opacity: 0; }
      }
      @keyframes valBreath {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.78; }
      }
      .st-rule { animation: topRule 6.4s cubic-bezier(0.16, 1, 0.3, 1) infinite; }
      .st-val { animation: valBreath 4.2s ease-in-out infinite; }
    `,
    body: `
      <rect x="0.5" y="0.5" width="839" height="107" rx="12" fill="${t.surface}" stroke="${t.border}" />
      <g clip-path="url(#statsClip)">
        <rect class="st-rule" x="0" y="0" width="160" height="2" fill="${t.accent}" opacity="0" />
      </g>
      ${cols}
    `,
  });
}

function renderMacroFlow(t) {
  const pills = layoutPills(
    ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Redis", "MQL5"],
    {
      x: 32,
      y: 204,
      maxWidth: 388,
      height: 22,
      gapX: 5,
      gapY: 6,
      fontSize: 9.8,
      charWidth: 5.75,
      padX: 8,
    }
  );

  const tiles = [
    { symbol: "XAUUSD", label: "+74%", color: t.accent, pct: 0.74, delay: "0.0s" },
    { symbol: "BTCUSD", label: "+61%", color: t.accent, pct: 0.61, delay: "0.35s" },
    { symbol: "USDJPY", label: "+66%", color: t.accent, pct: 0.66, delay: "0.7s" },
    { symbol: "EURUSD", label: "-52%", color: t.muted, pct: 0.52, delay: "1.05s" },
    { symbol: "SPX500", label: "+48%", color: t.accent, pct: 0.48, delay: "1.4s" },
    { symbol: "NAS100", label: "+54%", color: t.accent, pct: 0.54, delay: "1.75s" },
  ];

  const tilesSvg = tiles
    .map((tile, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = 458 + col * 176;
      const y = 72 + row * 60;
      const barMax = 142;
      const barW = Math.round(barMax * tile.pct);
      return `
        <g>
          <rect x="${x}" y="${y}" width="166" height="50" rx="8" fill="${t.surface}" stroke="${t.border}" />
          <text class="mono" x="${x + 12}" y="${y + 21}" fill="${t.ink}" font-size="11" font-weight="700">${escapeXml(tile.symbol)}</text>
          <text class="mono" x="${x + 154}" y="${y + 21}" text-anchor="end" fill="${tile.color}" font-size="11" font-weight="700">${escapeXml(tile.label)}</text>
          <rect x="${x + 12}" y="${y + 33}" width="${barMax}" height="5" rx="2.5" fill="${t.trackBg}" />
          <rect class="mf-bar" x="${x + 12}" y="${y + 33}" width="${barW}" height="5" rx="2.5" fill="${tile.color}" style="animation-delay:${tile.delay}" />
        </g>`;
    })
    .join("\n");

  return svgShell({
    width: 840,
    height: 326,
    title: "MacroFlow, Live macro dashboard and trading journal",
    defs: `
      <clipPath id="mfCardClip">
        <rect x="0.5" y="0.5" width="839" height="325" rx="12" />
      </clipPath>
      <clipPath id="mfBoardClip">
        <rect x="442" y="24" width="374" height="278" rx="8" />
      </clipPath>
    `,
    style: `
      @keyframes mfPulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.35; }
      }
      @keyframes mfBreath {
        0%, 100% { transform: scaleX(1); opacity: 0.96; }
        50% { transform: scaleX(0.74); opacity: 0.65; }
      }
      @keyframes mfSweep {
        0% { transform: translateX(-80px); opacity: 0; }
        20% { opacity: 0.14; }
        80% { opacity: 0.14; }
        100% { transform: translateX(420px); opacity: 0; }
      }
      .mf-dot { animation: mfPulse 2s ease-in-out infinite; }
      .mf-bar {
        transform-box: fill-box;
        transform-origin: left center;
        animation: mfBreath 3.6s cubic-bezier(0.16, 1, 0.3, 1) infinite;
      }
      .mf-sheen { animation: mfSweep 5.2s ease-in-out infinite; }
    `,
    body: `
      <rect x="0.5" y="0.5" width="839" height="325" rx="12" fill="${t.surface}" stroke="${t.border}" />
      <g clip-path="url(#mfCardClip)">
        <rect x="0" y="0" width="840" height="3" fill="${t.accent}" />
      </g>

      <text class="mono" x="32" y="42" fill="${t.accent}" font-size="10.5" font-weight="600">${escapeXml("Data analysis / Full-stack development")}</text>
      <text class="sans" x="32" y="74" fill="${t.ink}" font-size="27" font-weight="700" letter-spacing="-0.03em">MacroFlow</text>
      <text class="sans" x="32" y="98" fill="${t.muted}" font-size="12.5">${escapeXml("Live macro dashboard comparing directional bias across")}</text>
      <text class="sans" x="32" y="116" fill="${t.muted}" font-size="12.5">${escapeXml("12 markets, with a trading journal and MT5 sync.")}</text>

      <rect x="32" y="132" width="386" height="52" rx="8" fill="${t.accentSoft}" />
      <text class="sans" x="46" y="154" fill="${t.ink}" font-size="11.5" font-weight="500">${escapeXml("12 markets ranked by conviction on one live board.")}</text>
      <text class="sans" x="46" y="172" fill="${t.muted}" font-size="11.5">${escapeXml("500+ automated tests across scoring, API, and UI.")}</text>

      ${renderPillRow(pills, { fill: "none", stroke: t.border, text: t.muted })}

      <rect x="32" y="264" width="184" height="36" rx="18" fill="${t.accent}" />
      <text class="sans" x="124" y="287" text-anchor="middle" fill="${t.onAccent}" font-size="12.5" font-weight="600">${escapeXml("Visit live website  ↗")}</text>
      <text class="mono" x="230" y="286" fill="${t.muted}" font-size="10.5">${escapeXml("Live beta")}</text>

      <rect x="442" y="24" width="374" height="278" rx="8" fill="${t.surface2}" stroke="${t.border}" />
      <circle class="mf-dot" cx="464" cy="48" r="3.5" fill="${t.accent}" />
      <text class="mono" x="475" y="52" fill="${t.ink}" font-size="10" font-weight="700" letter-spacing="0.06em">${escapeXml("LIVE BIAS BOARD")}</text>
      <text class="mono" x="798" y="52" text-anchor="end" fill="${t.muted}" font-size="9.8">${escapeXml("12 MARKETS")}</text>

      ${tilesSvg}

      <g clip-path="url(#mfBoardClip)">
        <rect class="mf-sheen" x="442" y="24" width="54" height="278" fill="${t.accent}" opacity="0" />
      </g>

      <line x1="458" y1="262" x2="800" y2="262" stroke="${t.border}" />
      <text class="mono" x="629" y="284" text-anchor="middle" fill="${t.muted}" font-size="9.8">${escapeXml("CSV import · MT5 Expert Advisor · Vitest & Playwright")}</text>
    `,
  });
}

function renderResiq(t) {
  const pills = layoutPills(["Next.js", "FastAPI", "PostgreSQL", "OpenCV"], {
    x: 22,
    y: 270,
    maxWidth: 368,
    height: 22,
    gapX: 6,
    gapY: 6,
    fontSize: 10,
    charWidth: 6.1,
    padX: 10,
  });

  return svgShell({
    width: 412,
    height: 312,
    title: "Resiq, Philippine receipt OCR and expense journal",
    defs: `
      <clipPath id="rqScanClip">
        <rect x="32" y="118" width="166" height="124" rx="6" />
      </clipPath>
    `,
    style: `
      @keyframes rqBeam {
        0% { transform: translateY(122px); opacity: 0.9; }
        50% { transform: translateY(234px); opacity: 0.9; }
        100% { transform: translateY(122px); opacity: 0.9; }
      }
      @keyframes rqPulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.58; }
      }
      .rq-beam { animation: rqBeam 3.2s cubic-bezier(0.45, 0, 0.55, 1) infinite; }
      .rq-ready { animation: rqPulse 2.4s ease-in-out infinite; }
    `,
    body: `
      <rect x="0.5" y="0.5" width="411" height="311" rx="12" fill="${t.surface}" stroke="${t.border}" />
      <text class="mono" x="22" y="30" fill="${t.accent}" font-size="10.2" font-weight="600">${escapeXml("Full-stack development")}</text>
      <rect x="314" y="16" width="76" height="21" rx="10.5" fill="${t.accentSoft}" />
      <text class="mono" x="352" y="30" text-anchor="middle" fill="${t.accent}" font-size="10" font-weight="600">${escapeXml("85+ tests")}</text>

      <text class="sans" x="22" y="57" fill="${t.ink}" font-size="21" font-weight="700" letter-spacing="-0.02em">Resiq</text>
      <text class="sans" x="22" y="77" fill="${t.muted}" font-size="12">${escapeXml("Turns Philippine receipt photos into expense entries")}</text>
      <text class="sans" x="22" y="94" fill="${t.muted}" font-size="12">${escapeXml("and checks 12% VAT math before anything is saved.")}</text>

      <rect x="20" y="106" width="372" height="148" rx="8" fill="${t.surface2}" stroke="${t.border}" />
      <rect x="32" y="118" width="166" height="124" rx="6" fill="${t.surface}" stroke="${t.border}" />

      <text class="mono" x="42" y="137" fill="${t.ink}" font-size="9" font-weight="700">${escapeXml("OR #0482 · PH RECEIPT")}</text>
      <line x1="42" y1="145" x2="188" y2="145" stroke="${t.border}" stroke-dasharray="3,2" />
      <text class="mono" x="42" y="160" fill="${t.muted}" font-size="8.7">${escapeXml("TIN 009-421-880")}</text>
      <rect x="39" y="167" width="152" height="16" rx="3" fill="${t.accentSoft}" stroke="${t.accentBorder}" stroke-width="0.7" />
      <text class="mono" x="44" y="179" fill="${t.ink}" font-size="8.7">${escapeXml("VATable  P1,250.00")}</text>
      <rect x="39" y="188" width="152" height="16" rx="3" fill="${t.accentSoft}" stroke="${t.accentBorder}" stroke-width="0.7" />
      <text class="mono" x="44" y="200" fill="${t.ink}" font-size="8.7">${escapeXml("12% VAT    P150.00")}</text>
      <line x1="42" y1="212" x2="188" y2="212" stroke="${t.border}" />
      <rect x="39" y="218" width="152" height="17" rx="3" fill="${t.accent}" />
      <text class="mono" x="44" y="230" fill="${t.onAccent}" font-size="8.8" font-weight="700">${escapeXml("TOTAL    P1,400.00")}</text>

      <g clip-path="url(#rqScanClip)">
        <rect class="rq-beam" x="32" y="0" width="166" height="2.5" fill="${t.accent}" />
      </g>

      <rect x="210" y="118" width="170" height="124" rx="6" fill="${t.surface}" stroke="${t.border}" />
      <text class="mono" x="222" y="137" fill="${t.muted}" font-size="9" font-weight="700" letter-spacing="0.06em">CHECKS</text>
      <text class="sans" x="222" y="157" fill="${t.muted}" font-size="10.2">Engine</text>
      <text class="mono" x="368" y="157" text-anchor="end" fill="${t.ink}" font-size="10" font-weight="600">PaddleOCR</text>
      <text class="sans" x="222" y="176" fill="${t.muted}" font-size="10.2">${escapeXml("12% VAT")}</text>
      <text class="mono" x="368" y="176" text-anchor="end" fill="${t.accent}" font-size="10" font-weight="700">Exact</text>
      <text class="sans" x="222" y="195" fill="${t.muted}" font-size="10.2">Diff</text>
      <text class="mono" x="368" y="195" text-anchor="end" fill="${t.ink}" font-size="10" font-weight="600">${escapeXml("P 0.00")}</text>
      <rect class="rq-ready" x="222" y="209" width="146" height="24" rx="12" fill="${t.accentSoft}" stroke="${t.accentBorder}" />
      <text class="mono rq-ready" x="295" y="225" text-anchor="middle" fill="${t.accent}" font-size="10" font-weight="700">${escapeXml("Ready to save")}</text>

      ${renderPillRow(pills, { fill: "none", stroke: t.border, text: t.muted })}
    `,
  });
}

function renderStudyBuddy(t) {
  const pills = layoutPills(
    ["Vite", "FastAPI", "OpenCV", "MediaPipe", "YOLOv8"],
    {
      x: 22,
      y: 270,
      maxWidth: 368,
      height: 22,
      gapX: 6,
      gapY: 6,
      fontSize: 10,
      charWidth: 6.1,
      padX: 10,
    }
  );

  const barHeights = [
    12, 22, 32, 16, 40, 26, 14, 44, 28, 18, 36, 46, 22, 14, 38, 30, 16, 42, 24,
    14,
  ];
  const barsSvg = barHeights
    .map((h, i) => {
      const bx = 158 + i * 11;
      const by = Math.round(182 - h / 2);
      const delay = (i * 0.09).toFixed(2);
      const dur = (1.1 + (i % 5) * 0.18).toFixed(2);
      const fill = i % 3 === 0 ? t.accent : t.ink;
      return `<rect class="sb-bar" x="${bx}" y="${by}" width="5" height="${h}" rx="2.5" fill="${fill}" style="animation-delay:${delay}s;animation-duration:${dur}s" />`;
    })
    .join("\n      ");

  return svgShell({
    width: 412,
    height: 312,
    title: "StudyBuddy, Focus workspace with optional local computer vision",
    style: `
      @keyframes sbRing {
        0% { stroke-dashoffset: 36; }
        50% { stroke-dashoffset: 138; }
        100% { stroke-dashoffset: 36; }
      }
      @keyframes sbWave {
        0%, 100% { transform: scaleY(0.32); opacity: 0.45; }
        50% { transform: scaleY(1); opacity: 1; }
      }
      @keyframes sbPulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.35; }
      }
      .sb-ring { animation: sbRing 6s ease-in-out infinite; }
      .sb-bar {
        transform-box: fill-box;
        transform-origin: center;
        animation: sbWave 1.4s ease-in-out infinite;
      }
      .sb-dot { animation: sbPulse 2s ease-in-out infinite; }
    `,
    body: `
      <rect x="0.5" y="0.5" width="411" height="311" rx="12" fill="${t.surface}" stroke="${t.border}" />
      <text class="mono" x="22" y="30" fill="${t.accent}" font-size="10.2" font-weight="600">${escapeXml("Full-stack development")}</text>
      <rect x="268" y="16" width="122" height="21" rx="10.5" fill="${t.accentSoft}" />
      <text class="mono" x="329" y="30" text-anchor="middle" fill="${t.accent}" font-size="10" font-weight="600">${escapeXml("0 frames uploaded")}</text>

      <text class="sans" x="22" y="57" fill="${t.ink}" font-size="21" font-weight="700" letter-spacing="-0.02em">StudyBuddy</text>
      <text class="sans" x="22" y="77" fill="${t.muted}" font-size="12">${escapeXml("Focus workspace with optional local reminders.")}</text>
      <text class="sans" x="22" y="94" fill="${t.muted}" font-size="12">${escapeXml("Works with camera off or entirely in the browser.")}</text>

      <rect x="20" y="106" width="372" height="148" rx="8" fill="${t.surface2}" stroke="${t.border}" />

      <circle cx="88" cy="180" r="40" fill="${t.surface}" stroke="${t.border}" stroke-width="5" />
      <circle class="sb-ring" cx="88" cy="180" r="40" fill="none" stroke="${t.accent}" stroke-width="5" stroke-linecap="round" stroke-dasharray="251.3" stroke-dashoffset="36" transform="rotate(-90 88 180)" />
      <text class="mono" x="88" y="179" text-anchor="middle" fill="${t.ink}" font-size="15.5" font-weight="700">25:00</text>
      <text class="mono" x="88" y="195" text-anchor="middle" fill="${t.muted}" font-size="8.6" letter-spacing="0.1em">FOCUS</text>

      <circle class="sb-dot" cx="161" cy="134" r="3.4" fill="${t.accent}" />
      <text class="mono" x="171" y="138" fill="${t.ink}" font-size="9.4" font-weight="700" letter-spacing="0.06em">${escapeXml("LOCAL ENGINE · ACTIVE")}</text>
      ${barsSvg}
      <text class="mono" x="158" y="232" fill="${t.muted}" font-size="9.3">${escapeXml("2 engines · Python & browser · 45+ tests")}</text>

      ${renderPillRow(pills, { fill: "none", stroke: t.border, text: t.muted })}
    `,
  });
}

function renderBantayBoses(t) {
  const pills = layoutPills(["Next.js", "FastAPI", "SQLite", "Qwen2.5"], {
    x: 22,
    y: 270,
    maxWidth: 368,
    height: 22,
    gapX: 6,
    gapY: 6,
    fontSize: 10,
    charWidth: 6.1,
    padX: 10,
  });

  return svgShell({
    width: 412,
    height: 312,
    title: "Bantay-Boses, Offline scam checker for Filipino SMS and email",
    defs: `
      <clipPath id="bbScanClip">
        <rect x="32" y="118" width="348" height="76" rx="6" />
      </clipPath>
    `,
    style: `
      @keyframes bbSweep {
        0% { transform: translateX(-40px); opacity: 0; }
        20% { opacity: 0.16; }
        80% { opacity: 0.16; }
        100% { transform: translateX(380px); opacity: 0; }
      }
      @keyframes bbPulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.5; }
      }
      .bb-sweep { animation: bbSweep 3.4s ease-in-out infinite; }
      .bb-flag { animation: bbPulse 2.1s ease-in-out infinite; }
    `,
    body: `
      <rect x="0.5" y="0.5" width="411" height="311" rx="12" fill="${t.surface}" stroke="${t.border}" />
      <text class="mono" x="22" y="30" fill="${t.accent}" font-size="10.2" font-weight="600">${escapeXml("Full-stack development")}</text>
      <rect x="292" y="16" width="98" height="21" rx="10.5" fill="${t.accentSoft}" />
      <text class="mono" x="341" y="30" text-anchor="middle" fill="${t.accent}" font-size="10" font-weight="600">${escapeXml("20/20 caught")}</text>

      <text class="sans" x="22" y="57" fill="${t.ink}" font-size="21" font-weight="700" letter-spacing="-0.02em">Bantay-Boses</text>
      <text class="sans" x="22" y="77" fill="${t.muted}" font-size="12">${escapeXml("Offline scam checker for Filipino SMS and email")}</text>
      <text class="sans" x="22" y="94" fill="${t.muted}" font-size="12">${escapeXml("with Taglish warnings and optional local AI.")}</text>

      <rect x="20" y="106" width="372" height="148" rx="8" fill="${t.surface2}" stroke="${t.border}" />
      <rect x="32" y="118" width="348" height="76" rx="6" fill="${t.surface}" stroke="${t.border}" />
      <text class="mono" x="46" y="143" fill="${t.ink}" font-size="10.3">${escapeXml('SMS: "URGENT! Your bank account is locked."')}</text>
      <text class="mono" x="46" y="172" fill="${t.muted}" font-size="10.3">${escapeXml('"Reply')}</text>
      <rect class="bb-flag" x="92" y="157" width="38" height="21" rx="10.5" fill="${t.accentSoft}" stroke="${t.accentBorder}" />
      <text class="mono bb-flag" x="111" y="171" text-anchor="middle" fill="${t.accent}" font-size="9.6" font-weight="700">OTP</text>
      <text class="mono" x="136" y="172" fill="${t.muted}" font-size="10.3">at</text>
      <rect class="bb-flag" x="155" y="157" width="122" height="21" rx="10.5" fill="${t.ink}" />
      <text class="mono bb-flag" x="216" y="171" text-anchor="middle" fill="${t.surface}" font-size="9.6" font-weight="700">bit.ly/verify-ph</text>
      <text class="mono" x="281" y="172" fill="${t.muted}" font-size="10.3">${escapeXml('"')}</text>

      <g clip-path="url(#bbScanClip)">
        <rect class="bb-sweep" x="32" y="118" width="34" height="76" fill="${t.accent}" opacity="0" />
      </g>

      <rect x="32" y="204" width="348" height="38" rx="6" fill="${t.accentSoft}" stroke="${t.accentBorder}" />
      <circle class="bb-flag" cx="48" cy="223" r="3.8" fill="${t.accent}" />
      <text class="mono" x="60" y="227" fill="${t.ink}" font-size="9.8" font-weight="700">${escapeXml("Flagged: OTP + lookalike link")}</text>
      <text class="mono" x="368" y="227" text-anchor="end" fill="${t.muted}" font-size="9.4" font-weight="600">${escapeXml("Offline · <5s")}</text>

      ${renderPillRow(pills, { fill: "none", stroke: t.border, text: t.muted })}
    `,
  });
}

function renderApproach(t) {
  const steps = [
    {
      verb: "Ask",
      line1: "Review the workflow and define a",
      line2: "useful outcome before picking tech.",
      delay: "0s",
    },
    {
      verb: "Build",
      line1: "Connect UI, logic, and data with clear",
      line2: "controls and graceful error handling.",
      delay: "1.4s",
    },
    {
      verb: "Test",
      line1: "Check user flows, data rules, and state",
      line2: "limits honestly so results hold up.",
      delay: "2.8s",
    },
  ];

  const stepsSvg = steps
    .map((step, i) => {
      const y = 78 + i * 74;
      return `
      <circle cx="34" cy="${y + 10}" r="6" fill="${t.invertedBg}" stroke="${t.invertedAccent}" stroke-width="2.2" />
      <circle class="ap-dot" cx="34" cy="${y + 10}" r="2.6" fill="${t.invertedAccent}" style="animation-delay:${step.delay}" />
      <text class="sans" x="56" y="${y + 16}" fill="${t.invertedAccent}" font-size="21" font-weight="700" letter-spacing="-0.02em">${escapeXml(step.verb)}</text>
      <text class="sans" x="56" y="${y + 36}" fill="${t.invertedText}" font-size="11.8">${escapeXml(step.line1)}</text>
      <text class="sans" x="56" y="${y + 52}" fill="${t.invertedMuted}" font-size="11.8">${escapeXml(step.line2)}</text>`;
    })
    .join("");

  return svgShell({
    width: 412,
    height: 312,
    title: "How I work: Ask, Build, Test",
    style: `
      @keyframes apCycle {
        0%, 100% { opacity: 0.25; transform: scale(0.8); }
        30% { opacity: 1; transform: scale(1.25); }
      }
      .ap-dot {
        transform-box: fill-box;
        transform-origin: center;
        animation: apCycle 4.2s ease-in-out infinite;
      }
    `,
    body: `
      <rect x="0.5" y="0.5" width="411" height="311" rx="12" fill="${t.invertedBg}" stroke="${t.border}" />
      <text class="mono" x="26" y="34" fill="${t.invertedAccent}" font-size="10.5" font-weight="700" letter-spacing="0.08em">HOW I WORK</text>
      <text class="mono" x="386" y="34" text-anchor="end" fill="${t.invertedMuted}" font-size="10">${escapeXml("TIP '27")}</text>
      <line x1="26" y1="48" x2="386" y2="48" stroke="${t.invertedRail}" />
      <line x1="34" y1="88" x2="34" y2="236" stroke="${t.invertedRail}" stroke-width="2" />
      ${stepsSvg}
    `,
  });
}

function renderToolkit(t) {
  const allTools = TOOLKIT_GROUPS.flatMap((g) => g.items);
  const marqueeItems = [];
  let cursor = 0;
  for (const tool of allTools) {
    const estWidth = Math.round(tool.length * 11.4);
    marqueeItems.push({ tool, x: cursor });
    cursor += estWidth + 42;
  }
  const loopWidth = cursor;

  const marqueeText = [0, loopWidth]
    .map((offset) =>
      marqueeItems
        .map(
          (item) =>
            `<text class="sans" x="${item.x + offset}" y="39" fill="${t.muted}" font-size="20" font-weight="700" letter-spacing="-0.02em">${escapeXml(item.tool)}</text>`
        )
        .join("")
    )
    .join("");

  const cellConfigs = [
    {
      group: TOOLKIT_GROUPS[0],
      x: 18,
      y: 70,
      w: 526,
      h: 116,
      fill: t.accent,
      stroke: "none",
      titleColor: t.onAccent,
      pillFill: "none",
      pillStroke: t.accentPillBorder,
      pillText: t.onAccent,
      fontSize: 10.5,
      charWidth: 6.3,
      padX: 10,
      gapX: 6,
      gapY: 6,
      height: 23,
    },
    {
      group: TOOLKIT_GROUPS[1],
      x: 556,
      y: 70,
      w: 266,
      h: 116,
      fill: t.surface,
      stroke: t.border,
      titleColor: t.ink,
      pillFill: "none",
      pillStroke: t.border,
      pillText: t.muted,
      fontSize: 9.4,
      charWidth: 5.7,
      padX: 7,
      gapX: 5,
      gapY: 6,
      height: 21,
    },
    {
      group: TOOLKIT_GROUPS[2],
      x: 18,
      y: 198,
      w: 266,
      h: 114,
      fill: t.surface2,
      stroke: t.border,
      titleColor: t.ink,
      pillFill: "none",
      pillStroke: t.name === "dark" ? "rgba(236,237,239,0.22)" : "rgba(17,18,22,0.22)",
      pillText: t.ink,
      fontSize: 10,
      charWidth: 6.0,
      padX: 9,
      gapX: 6,
      gapY: 6,
      height: 22,
    },
    {
      group: TOOLKIT_GROUPS[3],
      x: 296,
      y: 198,
      w: 526,
      h: 114,
      fill: t.invertedBg,
      stroke: "none",
      titleColor: t.invertedText,
      pillFill: "none",
      pillStroke: t.invertedBorder,
      pillText: t.invertedText,
      fontSize: 10.5,
      charWidth: 6.3,
      padX: 10,
      gapX: 6,
      gapY: 6,
      height: 23,
    },
  ];

  const cellsSvg = cellConfigs
    .map((cfg) => {
      const pills = layoutPills(cfg.group.items, {
        x: cfg.x + 16,
        y: cfg.y + 46,
        maxWidth: cfg.w - 32,
        height: cfg.height,
        gapX: cfg.gapX,
        gapY: cfg.gapY,
        fontSize: cfg.fontSize,
        charWidth: cfg.charWidth,
        padX: cfg.padX,
      });
      const strokeAttr = cfg.stroke !== "none" ? ` stroke="${cfg.stroke}"` : "";
      return `
      <rect x="${cfg.x}" y="${cfg.y}" width="${cfg.w}" height="${cfg.h}" rx="12" fill="${cfg.fill}"${strokeAttr} />
      <text class="sans" x="${cfg.x + 16}" y="${cfg.y + 32}" fill="${cfg.titleColor}" font-size="16" font-weight="700" letter-spacing="-0.02em">${escapeXml(cfg.group.name)}</text>
      ${renderPillRow(pills, {
        fill: cfg.pillFill,
        stroke: cfg.pillStroke,
        text: cfg.pillText,
      })}`;
    })
    .join("\n");

  return svgShell({
    width: 840,
    height: 330,
    title: "Toolkit: Data and analysis, Frontend, Backend, Testing and DevOps",
    defs: `
      <clipPath id="tkMarqueeClip">
        <rect x="18" y="10" width="804" height="42" />
      </clipPath>
      <linearGradient id="tkFadeLeft" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="${t.surface}" stop-opacity="1"/>
        <stop offset="100%" stop-color="${t.surface}" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="tkFadeRight" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="${t.surface}" stop-opacity="0"/>
        <stop offset="100%" stop-color="${t.surface}" stop-opacity="1"/>
      </linearGradient>
    `,
    style: `
      @keyframes tkScroll {
        0% { transform: translateX(0); }
        100% { transform: translateX(-${loopWidth}px); }
      }
      .tk-marquee {
        animation: tkScroll 34s linear infinite;
      }
    `,
    body: `
      <rect x="0.5" y="0.5" width="839" height="329" rx="12" fill="${t.surface}" stroke="${t.border}" />
      <g clip-path="url(#tkMarqueeClip)">
        <g class="tk-marquee" opacity="0.55">
          ${marqueeText}
        </g>
        <rect x="18" y="10" width="44" height="42" fill="url(#tkFadeLeft)" />
        <rect x="778" y="10" width="44" height="42" fill="url(#tkFadeRight)" />
      </g>
      <line x1="18" y1="56" x2="822" y2="56" stroke="${t.border}" />
      ${cellsSvg}
    `,
  });
}

function renderCertCard(t, { eyebrow, title, badgeText, titleSize = 13 }) {
  return svgShell({
    width: 412,
    height: 96,
    title: `${title}, ${eyebrow}`,
    body: `
      <rect x="0.5" y="0.5" width="411" height="95" rx="12" fill="${t.surface}" stroke="${t.border}" />
      <rect x="16" y="24" width="44" height="48" rx="8" fill="${t.surface2}" stroke="${t.border}" />
      <text class="mono" x="38" y="53" text-anchor="middle" fill="${t.accent}" font-size="11.5" font-weight="700">${escapeXml(badgeText)}</text>
      <text class="mono" x="72" y="28" fill="${t.muted}" font-size="9.5" font-weight="600" letter-spacing="0.04em">${escapeXml(eyebrow)}</text>
      <text class="sans" x="72" y="51" fill="${t.ink}" font-size="${titleSize}" font-weight="700">${escapeXml(title)}</text>
      <text class="mono" x="72" y="74" fill="${t.accent}" font-size="10.2" font-weight="600">${escapeXml("Verify credential ↗")}</text>
    `,
  });
}

function generateAssets() {
  const iconPortfolio = (stroke) =>
    `<rect x="0" y="2" width="18" height="14" rx="2.5" fill="none" stroke="${stroke}" stroke-width="1.8"/><line x1="0" y1="6.5" x2="18" y2="6.5" stroke="${stroke}" stroke-width="1.6"/><circle cx="3.5" cy="4.2" r="0.8" fill="${stroke}"/><circle cx="6.2" cy="4.2" r="0.8" fill="${stroke}"/>`;
  const iconLinkedin = (stroke) =>
    `<text class="sans" x="9" y="13.5" text-anchor="middle" fill="${stroke}" font-size="13.5" font-weight="800">in</text>`;
  const iconEmail = (stroke) =>
    `<rect x="0.5" y="2.5" width="17" height="13" rx="2.2" fill="none" stroke="${stroke}" stroke-width="1.8"/><path d="M1.2 3.8L9 9.8L16.8 3.8" fill="none" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>`;

  const generators = [
    ["hero", (t) => renderHero(t)],
    [
      "link-portfolio",
      (t) =>
        renderQuickLink(t, {
          id: "pf",
          title: "Portfolio",
          subtitle: "nick-jamesly-portfolio.vercel.app",
          iconSvg: iconPortfolio(t.accent),
        }),
    ],
    [
      "link-linkedin",
      (t) =>
        renderQuickLink(t, {
          id: "li",
          title: "LinkedIn",
          subtitle: "nick-jamesly-figuracion",
          iconSvg: iconLinkedin(t.accent),
        }),
    ],
    [
      "link-email",
      (t) =>
        renderQuickLink(t, {
          id: "em",
          title: "Email",
          subtitle: "jameslyfiguracion@gmail.com",
          iconSvg: iconEmail(t.accent),
        }),
    ],
    ["stats-strip", (t) => renderStatsStrip(t)],
    ["project-macroflow", (t) => renderMacroFlow(t)],
    ["project-resiq", (t) => renderResiq(t)],
    ["project-studybuddy", (t) => renderStudyBuddy(t)],
    ["project-bantay-boses", (t) => renderBantayBoses(t)],
    ["approach", (t) => renderApproach(t)],
    ["toolkit", (t) => renderToolkit(t)],
    [
      "cert-sap",
      (t) =>
        renderCertCard(t, {
          eyebrow: "SAP · NOVEMBER 2026",
          title: "SAP Certified - SAP Generative AI Developer",
          badgeText: "SAP",
          titleSize: 12.6,
        }),
    ],
    [
      "cert-hr-react",
      (t) =>
        renderCertCard(t, {
          eyebrow: "HACKERRANK · NOVEMBER 2026",
          title: "Frontend Developer (React)",
          badgeText: "HR",
        }),
    ],
    [
      "cert-hr-swe",
      (t) =>
        renderCertCard(t, {
          eyebrow: "HACKERRANK · NOVEMBER 2026",
          title: "Software Engineer Certification",
          badgeText: "HR",
        }),
    ],
    [
      "cert-ibm-data",
      (t) =>
        renderCertCard(t, {
          eyebrow: "IBM · COGNITIVE CLASS · MARCH 2026",
          title: "Data Analysis with Python",
          badgeText: "IBM",
        }),
    ],
  ];

  const written = [];
  for (const [name, renderFn] of generators) {
    for (const mode of ["dark", "light"]) {
      const file = `${name}-${mode}.svg`;
      writeFileSync(join(assetsDir, file), renderFn(themes[mode]), "utf8");
      written.push(file);
    }
  }
  return written;
}

function pictureTag(name, alt, width) {
  const widthAttr = width ? ` width="${width}"` : "";
  return `<picture><source media="(prefers-color-scheme: dark)" srcset="./assets/${name}-dark.svg" /><source media="(prefers-color-scheme: light)" srcset="./assets/${name}-light.svg" /><img alt="${escapeXml(alt)}" src="./assets/${name}-dark.svg"${widthAttr} /></picture>`;
}

function generateReadme() {
  const content = `<p align="center">
  <a href="${LINKS.portfolio}">
    ${pictureTag("hero", "Nick Jamesly M. Figuracion, Full-Stack Developer and Data Analyst", "100%")}
  </a>
</p>

<p align="center">
  <a href="${LINKS.portfolio}">${pictureTag("link-portfolio", "Portfolio website", "32.4%")}</a>
  <a href="${LINKS.linkedin}">${pictureTag("link-linkedin", "LinkedIn profile", "32.4%")}</a>
  <a href="${LINKS.email}">${pictureTag("link-email", "Send an email", "32.4%")}</a>
</p>

<p align="center">
  ${pictureTag("stats-strip", "4 full-stack applications built, 600+ automated tests, 12 markets scored live in MacroFlow", "100%")}
</p>

### Selected work

<p align="center">
  <a href="${LINKS.macroflowLive}">
    ${pictureTag("project-macroflow", "MacroFlow, live macro dashboard and trading journal", "100%")}
  </a>
</p>

<p align="center">
  <a href="${LINKS.macroflowLive}"><strong>Live Beta &#x2197;</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="${LINKS.macroflowRepo}">Source Code</a>
  &nbsp;&middot;&nbsp;
  <a href="${LINKS.macroflowCase}">Case Study</a>
</p>

<p align="center">
  <a href="${LINKS.resiqRepo}">${pictureTag("project-resiq", "Resiq, Philippine receipt OCR to expense journal", "49%")}</a>
  <a href="${LINKS.studybuddyRepo}">${pictureTag("project-studybuddy", "StudyBuddy, focus workspace with optional local reminders", "49%")}</a>
</p>

<p align="center">
  <a href="${LINKS.bantayRepo}">${pictureTag("project-bantay-boses", "Bantay-Boses, offline scam checker for Filipino SMS and email", "49%")}</a>
  <a href="${LINKS.about}">${pictureTag("approach", "How I work: Ask, Build, Test", "49%")}</a>
</p>

### Toolkit

<p align="center">
  ${pictureTag("toolkit", "Toolkit: Data & analysis, Frontend, Backend, Testing & DevOps", "100%")}
</p>

### Certifications

<p align="center">
  <a href="${LINKS.certSap}">${pictureTag("cert-sap", "SAP Certified - SAP Generative AI Developer", "49%")}</a>
  <a href="${LINKS.certHrReact}">${pictureTag("cert-hr-react", "HackerRank Frontend Developer (React) Certification", "49%")}</a>
</p>

<p align="center">
  <a href="${LINKS.certHrSwe}">${pictureTag("cert-hr-swe", "HackerRank Software Engineer Certification", "49%")}</a>
  <a href="${LINKS.certIbmData}">${pictureTag("cert-ibm-data", "IBM Data Analysis with Python Certification", "49%")}</a>
</p>

<br />

<p align="center">
  <sub>
    <a href="${LINKS.portfolio}">Portfolio</a>
    &nbsp;&middot;&nbsp;
    <a href="${LINKS.resume}">Resume</a>
    &nbsp;&middot;&nbsp;
    <a href="${LINKS.linkedin}">LinkedIn</a>
    &nbsp;&middot;&nbsp;
    <a href="${LINKS.email}">Email</a>
  </sub>
</p>
`;
  writeFileSync(join(rootDir, "README.md"), content, "utf8");
}

function generatePreview() {
  const html = `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>GitHub Profile README Preview: Jomesly (Paper Ink)</title>
  <style>
    :root {
      --gh-bg: #0e0f12;
      --gh-header: #16181d;
      --gh-border: #262931;
      --gh-text: #ecedef;
      --gh-muted: #9a9ea8;
      --gh-accent: #6276ff;
      --gh-btn-bg: #1d2027;
      --gh-btn-border: #262931;
    }
    html[data-theme="light"] {
      --gh-bg: #f4f5f7;
      --gh-header: #ffffff;
      --gh-border: #dcdee3;
      --gh-text: #111216;
      --gh-muted: #565a64;
      --gh-accent: #2747ff;
      --gh-btn-bg: #eceef2;
      --gh-btn-border: #dcdee3;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
      background: var(--gh-bg);
      color: var(--gh-text);
      transition: background 0.2s ease, color 0.2s ease;
    }
    .topbar {
      position: sticky;
      top: 0;
      z-index: 20;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 24px;
      background: var(--gh-header);
      border-bottom: 1px solid var(--gh-border);
      font-size: 14px;
    }
    .topbar-left {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 600;
    }
    .badge {
      font-size: 11px;
      font-family: ui-monospace, SFMono-Regular, monospace;
      padding: 2px 10px;
      border-radius: 999px;
      border: 1px solid var(--gh-border);
      color: var(--gh-muted);
    }
    .toggle-btn {
      cursor: pointer;
      background: var(--gh-btn-bg);
      color: var(--gh-text);
      border: 1px solid var(--gh-btn-border);
      border-radius: 999px;
      padding: 6px 14px;
      font-size: 13px;
      font-weight: 600;
    }
    .container {
      max-width: 1220px;
      margin: 32px auto;
      padding: 0 24px 64px;
      display: grid;
      grid-template-columns: 280px minmax(0, 840px);
      gap: 32px;
      align-items: start;
      justify-content: center;
    }
    @media (max-width: 980px) {
      .container { grid-template-columns: 1fr; }
    }
    .sidebar {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .avatar-ring {
      width: 240px;
      height: 240px;
      border-radius: 999px;
      border: 1px solid var(--gh-border);
      background: var(--gh-accent);
      display: grid;
      place-items: center;
      color: #ffffff;
      font-size: 62px;
      font-weight: 800;
      letter-spacing: -0.04em;
    }
    .name { font-size: 24px; font-weight: 700; margin: 0; line-height: 1.25; }
    .handle { font-size: 20px; font-weight: 300; color: var(--gh-muted); margin: 0; }
    .bio { font-size: 14.5px; line-height: 1.5; margin: 4px 0 0; }
    .follow-btn {
      width: 100%;
      padding: 7px 12px;
      border-radius: 999px;
      border: 1px solid var(--gh-btn-border);
      background: var(--gh-btn-bg);
      color: var(--gh-text);
      font-size: 13px;
      font-weight: 600;
      text-align: center;
    }
    .meta {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 8px;
      font-size: 13.5px;
      color: var(--gh-muted);
    }
    .meta a { color: var(--gh-text); text-decoration: none; }
    .meta a:hover { color: var(--gh-accent); text-decoration: underline; }
    .readme-box {
      border: 1px solid var(--gh-border);
      border-radius: 12px;
      background: var(--gh-bg);
      padding: 24px;
    }
    .readme-header {
      font-family: ui-monospace, SFMono-Regular, monospace;
      font-size: 12px;
      color: var(--gh-muted);
      margin-bottom: 18px;
    }
    .readme-header strong { color: var(--gh-text); }
    .section-title {
      font-size: 19px;
      font-weight: 700;
      letter-spacing: -0.02em;
      margin: 26px 0 12px;
      padding-bottom: 6px;
      border-bottom: 1px solid var(--gh-border);
    }
    .row {
      display: flex;
      gap: 12px;
      margin-top: 12px;
    }
    .row a {
      display: block;
      flex: 1;
      min-width: 0;
    }
    .row img, .full-link img {
      display: block;
      width: 100%;
      height: auto;
    }
    .full-link {
      display: block;
      margin-top: 12px;
    }
    .full-link.first { margin-top: 0; }
    .inline-links {
      text-align: center;
      margin: 10px 0 14px;
      font-size: 13.5px;
      color: var(--gh-muted);
    }
    .inline-links a { color: var(--gh-accent); text-decoration: none; }
    .inline-links a:hover { text-decoration: underline; }
    .footer-links {
      text-align: center;
      margin-top: 28px;
      font-size: 12.5px;
      color: var(--gh-muted);
    }
    .footer-links a { color: var(--gh-accent); text-decoration: none; }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-left">
      <span>github.com / Jomesly</span>
      <span class="badge">PAPER INK SIGNATURE</span>
    </div>
    <button class="toggle-btn" id="themeToggle" type="button">Switch to Light Mode</button>
  </header>

  <main class="container">
    <aside class="sidebar">
      <div class="avatar-ring" aria-label="NJMF">NJMF</div>
      <div>
        <h1 class="name">Nick Jamesly Figuracion</h1>
        <p class="handle">Jomesly</p>
      </div>
      <div class="follow-btn">Follow</div>
      <p class="bio">Full-Stack Developer &amp; Data Analyst · BSCS Data Science @ TIP '27. Building MacroFlow, Resiq, StudyBuddy &amp; Bantay-Boses.</p>
      <ul class="meta">
        <li>Taytay, Rizal, Philippines</li>
        <li><a href="${LINKS.portfolio}" target="_blank" rel="noreferrer">nick-jamesly-portfolio.vercel.app</a></li>
        <li><a href="${LINKS.linkedin}" target="_blank" rel="noreferrer">in/nick-jamesly-figuracion</a></li>
        <li><a href="${LINKS.email}">jameslyfiguracion@gmail.com</a></li>
      </ul>
    </aside>

    <section class="readme-box">
      <div class="readme-header"><strong>Jomesly</strong> / README.md</div>

      <a class="full-link first" href="${LINKS.portfolio}" target="_blank" rel="noreferrer">
        <img data-svg="hero" src="./assets/hero-dark.svg" alt="Nick Jamesly M. Figuracion" />
      </a>

      <div class="row">
        <a href="${LINKS.portfolio}" target="_blank" rel="noreferrer">
          <img data-svg="link-portfolio" src="./assets/link-portfolio-dark.svg" alt="Portfolio" />
        </a>
        <a href="${LINKS.linkedin}" target="_blank" rel="noreferrer">
          <img data-svg="link-linkedin" src="./assets/link-linkedin-dark.svg" alt="LinkedIn" />
        </a>
        <a href="${LINKS.email}">
          <img data-svg="link-email" src="./assets/link-email-dark.svg" alt="Email" />
        </a>
      </div>

      <div class="full-link">
        <img data-svg="stats-strip" src="./assets/stats-strip-dark.svg" alt="Portfolio highlights" />
      </div>

      <h2 class="section-title">Selected work</h2>

      <a class="full-link" href="${LINKS.macroflowLive}" target="_blank" rel="noreferrer">
        <img data-svg="project-macroflow" src="./assets/project-macroflow-dark.svg" alt="MacroFlow" />
      </a>

      <p class="inline-links">
        <a href="${LINKS.macroflowLive}" target="_blank" rel="noreferrer"><strong>Live Beta &#x2197;</strong></a>
        &nbsp;&middot;&nbsp;
        <a href="${LINKS.macroflowRepo}" target="_blank" rel="noreferrer">Source Code</a>
        &nbsp;&middot;&nbsp;
        <a href="${LINKS.macroflowCase}" target="_blank" rel="noreferrer">Case Study</a>
      </p>

      <div class="row">
        <a href="${LINKS.resiqRepo}" target="_blank" rel="noreferrer">
          <img data-svg="project-resiq" src="./assets/project-resiq-dark.svg" alt="Resiq" />
        </a>
        <a href="${LINKS.studybuddyRepo}" target="_blank" rel="noreferrer">
          <img data-svg="project-studybuddy" src="./assets/project-studybuddy-dark.svg" alt="StudyBuddy" />
        </a>
      </div>

      <div class="row">
        <a href="${LINKS.bantayRepo}" target="_blank" rel="noreferrer">
          <img data-svg="project-bantay-boses" src="./assets/project-bantay-boses-dark.svg" alt="Bantay-Boses" />
        </a>
        <a href="${LINKS.about}" target="_blank" rel="noreferrer">
          <img data-svg="approach" src="./assets/approach-dark.svg" alt="How I work" />
        </a>
      </div>

      <h2 class="section-title">Toolkit</h2>

      <div class="full-link first">
        <img data-svg="toolkit" src="./assets/toolkit-dark.svg" alt="Toolkit" />
      </div>

      <h2 class="section-title">Certifications</h2>

      <div class="row">
        <a href="${LINKS.certSap}" target="_blank" rel="noreferrer">
          <img data-svg="cert-sap" src="./assets/cert-sap-dark.svg" alt="SAP Certified - SAP Generative AI Developer" />
        </a>
        <a href="${LINKS.certHrReact}" target="_blank" rel="noreferrer">
          <img data-svg="cert-hr-react" src="./assets/cert-hr-react-dark.svg" alt="HackerRank Frontend Developer (React)" />
        </a>
      </div>

      <div class="row">
        <a href="${LINKS.certHrSwe}" target="_blank" rel="noreferrer">
          <img data-svg="cert-hr-swe" src="./assets/cert-hr-swe-dark.svg" alt="HackerRank Software Engineer Certification" />
        </a>
        <a href="${LINKS.certIbmData}" target="_blank" rel="noreferrer">
          <img data-svg="cert-ibm-data" src="./assets/cert-ibm-data-dark.svg" alt="IBM Data Analysis with Python" />
        </a>
      </div>

      <p class="footer-links">
        <a href="${LINKS.portfolio}" target="_blank" rel="noreferrer">Portfolio</a>
        &nbsp;&middot;&nbsp;
        <a href="${LINKS.resume}" target="_blank" rel="noreferrer">Resume</a>
        &nbsp;&middot;&nbsp;
        <a href="${LINKS.linkedin}" target="_blank" rel="noreferrer">LinkedIn</a>
        &nbsp;&middot;&nbsp;
        <a href="${LINKS.email}">Email</a>
      </p>
    </section>
  </main>

  <script>
    const btn = document.getElementById("themeToggle");
    const root = document.documentElement;
    function applyTheme(theme) {
      root.setAttribute("data-theme", theme);
      btn.textContent = theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode";
      document.querySelectorAll("img[data-svg]").forEach((img) => {
        const name = img.getAttribute("data-svg");
        img.src = "./assets/" + name + "-" + theme + ".svg";
      });
    }
    btn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  </script>
</body>
</html>
`;
  writeFileSync(join(rootDir, "preview.html"), html, "utf8");
}

const files = generateAssets();
generateReadme();
generatePreview();

console.log(`Generated ${files.length} SVGs in github-profile/assets/`);
console.log("Generated github-profile/README.md");
console.log("Generated github-profile/preview.html");
