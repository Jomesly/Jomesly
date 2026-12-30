import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = join(__dirname, "..");
const assetsDir = join(rootDir, "assets");

mkdirSync(assetsDir, { recursive: true });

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
  dark: {
    name: "dark",
    bg: "#0e0f12",
    cardBg: "#16181d",
    cardBgAlt: "#1d2027",
    innerCard: "#111318",
    innerSoft: "#191c23",
    border: "#262931",
    borderSoft: "#2d313c",
    ink: "#ecedef",
    muted: "#9a9ea8",
    subtle: "#727785",
    accent: "#6276ff",
    accentSoft: "rgba(98,118,255,0.16)",
    pillBg: "#1d2027",
    pillBorder: "#2e323e",
    pillText: "#d8dbe3",
    ctaBg: "#ecedef",
    ctaText: "#111216",
    dotColor: "#ecedef",
    dotAccent: "#6276ff",
    trackBg: "#252934",
    emerald: "#34d399",
    emeraldSoft: "rgba(52,211,153,0.14)",
    rose: "#fb7185",
    roseSoft: "rgba(251,113,133,0.15)",
    amber: "#fbbf24",
    amberSoft: "rgba(251,191,36,0.15)",
    macroGradA: "#1e3a8a",
    macroGradB: "#3b57ff",
    resiqGradA: "#c2410c",
    resiqGradB: "#ea580c",
    studyGradA: "#3730a3",
    studyGradB: "#4f46e5",
    bantayGradA: "#115e59",
    bantayGradB: "#0d9488",
    statsGradA: "#b45309",
    statsGradB: "#d97706",
    receiptPaper: "#191c24",
    receiptBorder: "#2d3240",
    receiptInk: "#e6e8ee",
    receiptMuted: "#8f96a8",
    smsBubbleBg: "#1a1e28",
    smsBubbleBorder: "#2e3445",
  },
  light: {
    name: "light",
    bg: "#f4f5f7",
    cardBg: "#ffffff",
    cardBgAlt: "#f4f5f7",
    innerCard: "#ffffff",
    innerSoft: "#f4f5f7",
    border: "#dcdee3",
    borderSoft: "#e5e7ec",
    ink: "#111216",
    muted: "#565a64",
    subtle: "#6e7380",
    accent: "#2747ff",
    accentSoft: "rgba(39,71,255,0.10)",
    pillBg: "#f4f5f7",
    pillBorder: "#dcdee3",
    pillText: "#262931",
    ctaBg: "#111216",
    ctaText: "#ffffff",
    dotColor: "#111216",
    dotAccent: "#2747ff",
    trackBg: "#e3e6ee",
    emerald: "#059669",
    emeraldSoft: "rgba(5,150,105,0.11)",
    rose: "#e11d48",
    roseSoft: "rgba(225,29,72,0.10)",
    amber: "#d97706",
    amberSoft: "rgba(217,119,6,0.12)",
    macroGradA: "#2747ff",
    macroGradB: "#4b66ff",
    resiqGradA: "#ea580c",
    resiqGradB: "#f97316",
    studyGradA: "#4f46e5",
    studyGradB: "#6366f1",
    bantayGradA: "#0f766e",
    bantayGradB: "#14b8a6",
    statsGradA: "#d97706",
    statsGradB: "#f59e0b",
    receiptPaper: "#f8f9fc",
    receiptBorder: "#dcdee3",
    receiptInk: "#111216",
    receiptMuted: "#5d6370",
    smsBubbleBg: "#f6f7fb",
    smsBubbleBorder: "#dde1ec",
  },
};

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
    fontSize = 11,
    charWidth = 6.5,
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
  const cols = 16;
  const rows = 10;
  const startX = 548;
  const startY = 29;
  const stepX = 17;
  const stepY = 17;

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const nx = col / (cols - 1);
      const ny = Math.abs((row - (rows - 1) / 2) / ((rows - 1) / 2));
      const curve = Math.pow(nx, 1.35) * (1 - ny * 0.28);
      const radius = Number((1.1 + curve * 3.5).toFixed(2));
      const cx = startX + col * stepX;
      const cy = startY + row * stepY;
      const delay = (col * 0.11 + row * 0.08).toFixed(2);
      const isAccent =
        col >= 11 && ((row + col) % 4 === 0 || (col === 14 && row >= 2 && row <= 7));
      const fill = isAccent ? t.dotAccent : t.dotColor;
      const baseOpacity = (0.14 + curve * 0.42).toFixed(2);

      dots.push(
        `<circle class="hd" cx="${cx}" cy="${cy}" r="${radius}" fill="${fill}" style="opacity:${baseOpacity};animation-delay:${delay}s" />`
      );
    }
  }

  return svgShell({
    width: 840,
    height: 212,
    title: "Nick Jamesly Figuracion - Full-Stack Developer and Data Analyst",
    defs: `
      <linearGradient id="heroFade" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="${t.cardBg}" stop-opacity="0.96"/>
        <stop offset="56%" stop-color="${t.cardBg}" stop-opacity="0.92"/>
        <stop offset="100%" stop-color="${t.cardBg}" stop-opacity="0"/>
      </linearGradient>
    `,
    style: `
      @keyframes dotWave {
        0%, 100% { opacity: 0.20; transform: scale(0.92); }
        50% { opacity: 0.95; transform: scale(1.06); }
      }
      @keyframes livePulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.35; }
      }
      @keyframes subtleScan {
        0% { transform: translateX(-80px); opacity: 0; }
        25% { opacity: 0.16; }
        75% { opacity: 0.16; }
        100% { transform: translateX(880px); opacity: 0; }
      }
      .hd {
        transform-box: fill-box;
        transform-origin: center;
        animation: dotWave 3.2s ease-in-out infinite;
      }
      .live-dot { animation: livePulse 2s ease-in-out infinite; }
      .hero-sheen { animation: subtleScan 7.5s ease-in-out infinite; }
    `,
    body: `
      <rect x="0.5" y="0.5" width="839" height="211" rx="16" fill="${t.cardBg}" stroke="${t.border}" />
      <g clip-path="none">
        ${dots.join("\n        ")}
      </g>
      <rect x="1" y="1" width="560" height="210" rx="15" fill="url(#heroFade)" />
      <line x1="36" y1="158" x2="500" y2="158" stroke="${t.border}" stroke-opacity="0.7" />
      <circle class="live-dot" cx="41" cy="40" r="3.8" fill="#22c55e" />
      <text class="mono" x="53" y="44" fill="${t.accent}" font-size="10.5" font-weight="600" letter-spacing="0.06em">${escapeXml("FULL-STACK DEVELOPER & DATA ANALYST · RIZAL, PH")}</text>
      <text class="sans" x="36" y="92" fill="${t.ink}" font-size="34" font-weight="800" letter-spacing="-0.03em">${escapeXml("Nick Jamesly Figuracion")}</text>
      <text class="sans" x="36" y="122" fill="${t.muted}" font-size="14">${escapeXml("Building full-stack applications that turn complex data into")}</text>
      <text class="sans" x="36" y="142" fill="${t.muted}" font-size="14">${escapeXml("clear, explainable tools — from live markets to local OCR & AI.")}</text>
      <text class="mono" x="36" y="182" fill="${t.subtle}" font-size="11" letter-spacing="0.01em">${escapeXml("BSCS Data Science · TIP '27   •   4 Full-Stack Apps   •   600+ Tests")}</text>
      <rect class="hero-sheen" x="0" y="0" width="60" height="212" fill="${t.accent}" opacity="0" />
    `,
  });
}

function renderQuickLink(t, { id, title, subtitle, iconSvg }) {
  return svgShell({
    width: 272,
    height: 68,
    title: `${title} - ${subtitle}`,
    style: `
      @keyframes arrowNudge {
        0%, 100% { transform: translate(0, 0); opacity: 0.72; }
        50% { transform: translate(2px, -2px); opacity: 1; }
      }
      .arrow-${id} { animation: arrowNudge 3s ease-in-out infinite; }
    `,
    body: `
      <rect x="0.5" y="0.5" width="271" height="67" rx="12" fill="${t.cardBg}" stroke="${t.border}" />
      <rect x="12" y="16" width="36" height="36" rx="9" fill="${t.accentSoft}" />
      <g transform="translate(21,25)">${iconSvg}</g>
      <text class="sans" x="58" y="31" fill="${t.ink}" font-size="13" font-weight="700">${escapeXml(title)}</text>
      <text class="sans" x="58" y="47" fill="${t.muted}" font-size="10.2">${escapeXml(subtitle)}</text>
      <text class="sans arrow-${id}" x="249" y="25" fill="${t.accent}" font-size="13" font-weight="600">&#x2197;</text>
    `,
  });
}

function renderMacroFlow(t) {
  const tiles = [
    { symbol: "XAUUSD", label: "BULL +74%", color: t.emerald, pct: 0.74, delay: "0.0s" },
    { symbol: "BTCUSD", label: "BULL +61%", color: t.emerald, pct: 0.61, delay: "0.35s" },
    { symbol: "USDJPY", label: "BULL +66%", color: t.accent, pct: 0.66, delay: "0.7s" },
    { symbol: "EURUSD", label: "BEAR -52%", color: t.rose, pct: 0.52, delay: "1.05s" },
    { symbol: "SPX500", label: "BULL +48%", color: t.emerald, pct: 0.48, delay: "1.4s" },
    { symbol: "NAS100", label: "BULL +54%", color: t.accent, pct: 0.54, delay: "1.75s" },
  ];

  const tileMarkup = tiles
    .map((tile, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = 38 + col * 230;
      const y = 138 + row * 48;
      const barMax = 188;
      const barW = Math.round(barMax * tile.pct);
      return `
        <g>
          <rect x="${x}" y="${y}" width="212" height="40" rx="8" fill="${t.cardBgAlt}" stroke="${t.borderSoft}" />
          <text class="mono" x="${x + 12}" y="${y + 18}" fill="${t.ink}" font-size="11" font-weight="700">${escapeXml(tile.symbol)}</text>
          <text class="mono" x="${x + 200}" y="${y + 18}" text-anchor="end" fill="${tile.color}" font-size="10.2" font-weight="700">${escapeXml(tile.label)}</text>
          <rect x="${x + 12}" y="${y + 26}" width="${barMax}" height="5" rx="2.5" fill="${t.trackBg}" />
          <rect class="mf-bar" x="${x + 12}" y="${y + 26}" width="${barW}" height="5" rx="2.5" fill="${tile.color}" style="animation-delay:${tile.delay}" />
        </g>`;
    })
    .join("\n");

  const stackItems = [
    { label: "Next.js", dot: t.ink },
    { label: "TypeScript", dot: "#3178c6" },
    { label: "Supabase", dot: "#3ecf8e" },
    { label: "PostgreSQL", dot: "#4169e1" },
    { label: "Upstash Redis", dot: "#ef4444" },
    { label: "MQL5", dot: "#f59e0b" },
  ];

  const stackMarkup = stackItems
    .map((item, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = 522 + col * 142;
      const y = 88 + row * 38;
      return `
        <g>
          <rect x="${x}" y="${y}" width="132" height="28" rx="7" fill="${t.pillBg}" stroke="${t.pillBorder}" />
          <circle cx="${x + 13}" cy="${y + 14}" r="3.4" fill="${item.dot}" />
          <text class="mono" x="${x + 23}" y="${y + 18}" fill="${t.pillText}" font-size="10.5" font-weight="600">${escapeXml(item.label)}</text>
        </g>`;
    })
    .join("\n");

  const cornerDots = [];
  for (let r = 0; r < 3; r += 1) {
    for (let c = 0; c < 6; c += 1) {
      cornerDots.push(
        `<circle cx="${746 + c * 14}" cy="${12 + r * 6}" r="1.4" fill="#ffffff" opacity="${(0.18 + c * 0.05).toFixed(2)}" />`
      );
    }
  }

  return svgShell({
    width: 840,
    height: 322,
    title: "MacroFlow - Live Macro Dashboard and Trading Journal",
    defs: `
      <linearGradient id="mfGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${t.macroGradA}"/>
        <stop offset="100%" stop-color="${t.macroGradB}"/>
      </linearGradient>
      <clipPath id="mfBoardClip">
        <rect x="34" y="134" width="450" height="148" rx="10" />
      </clipPath>
    `,
    style: `
      @keyframes mfPulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.35; }
      }
      @keyframes barBreath {
        0%, 100% { transform: scaleX(1); opacity: 0.96; }
        50% { transform: scaleX(0.76); opacity: 0.68; }
      }
      @keyframes boardShimmer {
        0% { transform: translateX(-120px); opacity: 0; }
        20% { opacity: 0.14; }
        80% { opacity: 0.14; }
        100% { transform: translateX(520px); opacity: 0; }
      }
      .mf-live { animation: mfPulse 1.8s ease-in-out infinite; }
      .mf-bar {
        transform-box: fill-box;
        transform-origin: left center;
        animation: barBreath 3.6s ease-in-out infinite;
      }
      .mf-shimmer { animation: boardShimmer 5.2s ease-in-out infinite; }
    `,
    body: `
      <rect width="840" height="322" rx="16" fill="url(#mfGrad)" />
      ${cornerDots.join("")}
      <rect x="18" y="18" width="804" height="286" rx="12" fill="${t.innerCard}" stroke="${t.border}" />
      <circle class="mf-live" cx="44" cy="41" r="3.8" fill="#22c55e" />
      <text class="mono" x="55" y="45" fill="${t.accent}" font-size="10.2" font-weight="700" letter-spacing="0.06em">${escapeXml("FLAGSHIP · LIVE BETA")}</text>
      <text class="mono" x="800" y="45" text-anchor="end" fill="${t.subtle}" font-size="10.2">${escapeXml("12 Markets · 500+ Tests")}</text>

      <text class="sans" x="38" y="78" fill="${t.ink}" font-size="22" font-weight="800" letter-spacing="-0.02em">MacroFlow</text>
      <text class="sans" x="38" y="100" fill="${t.muted}" font-size="12.5">${escapeXml("Live macro dashboard comparing directional bias across 12 markets,")}</text>
      <text class="sans" x="38" y="118" fill="${t.muted}" font-size="12.5">${escapeXml("paired with a multi-account trading journal & MT5 sync.")}</text>

      ${tileMarkup}
      <g clip-path="url(#mfBoardClip)">
        <rect class="mf-shimmer" x="34" y="134" width="66" height="148" fill="${t.accent}" opacity="0" />
      </g>

      <line x1="500" y1="62" x2="500" y2="282" stroke="${t.border}" />
      <text class="mono" x="522" y="74" fill="${t.muted}" font-size="11" font-weight="600">${escapeXml("Built with")}</text>
      ${stackMarkup}

      <rect x="522" y="214" width="274" height="38" rx="10" fill="${t.ctaBg}" />
      <text class="sans" x="659" y="238" text-anchor="middle" fill="${t.ctaText}" font-size="13" font-weight="700">${escapeXml("Visit live website   ↗")}</text>
      <text class="mono" x="659" y="274" text-anchor="middle" fill="${t.subtle}" font-size="10.2">${escapeXml("CSV import · MT5 EA · Vitest & Playwright")}</text>
    `,
  });
}

function renderResiq(t) {
  return svgShell({
    width: 412,
    height: 300,
    title: "Resiq - Philippine Receipt OCR and Expense Journal",
    defs: `
      <linearGradient id="rqGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${t.resiqGradA}"/>
        <stop offset="100%" stop-color="${t.resiqGradB}"/>
      </linearGradient>
      <clipPath id="rqClip">
        <rect x="30" y="108" width="168" height="132" rx="7" />
      </clipPath>
    `,
    style: `
      @keyframes scanSweep {
        0% { transform: translateY(112px); opacity: 0.9; }
        50% { transform: translateY(230px); opacity: 0.9; }
        100% { transform: translateY(112px); opacity: 0.9; }
      }
      @keyframes badgeGlow {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.65; }
      }
      .rq-scan { animation: scanSweep 3.2s ease-in-out infinite; }
      .rq-ready { animation: badgeGlow 2.4s ease-in-out infinite; }
    `,
    body: `
      <rect width="412" height="300" rx="16" fill="url(#rqGrad)" />
      <text class="sans" x="22" y="38" fill="#ffffff" font-size="19" font-weight="800" letter-spacing="-0.02em">Resiq</text>
      <rect x="312" y="21" width="78" height="22" rx="11" fill="rgba(255,255,255,0.22)" />
      <text class="mono" x="351" y="36" text-anchor="middle" fill="#ffffff" font-size="10.2" font-weight="700">${escapeXml("85+ tests")}</text>
      <text class="sans" x="22" y="61" fill="rgba(255,255,255,0.93)" font-size="12.5">${escapeXml("Philippine receipt OCR to expense journal")}</text>
      <text class="sans" x="22" y="79" fill="rgba(255,255,255,0.93)" font-size="12.5">${escapeXml("with exact 12% VAT math verification.")}</text>

      <rect x="18" y="96" width="376" height="156" rx="11" fill="${t.innerCard}" stroke="${t.border}" />
      <rect x="30" y="108" width="168" height="132" rx="7" fill="${t.receiptPaper}" stroke="${t.receiptBorder}" />

      <text class="mono" x="40" y="128" fill="${t.receiptInk}" font-size="9" font-weight="700">${escapeXml("OR #0482 · PH RECEIPT")}</text>
      <line x1="40" y1="136" x2="188" y2="136" stroke="${t.receiptBorder}" stroke-dasharray="3,2" />
      <text class="mono" x="40" y="152" fill="${t.receiptMuted}" font-size="8.8">${escapeXml("TIN 009-421-880")}</text>
      <rect x="37" y="160" width="154" height="16" rx="3" fill="${t.amberSoft}" stroke="${t.amber}" stroke-opacity="0.45" stroke-width="0.7" />
      <text class="mono" x="42" y="172" fill="${t.receiptInk}" font-size="8.8">${escapeXml("VATable  P1,250.00")}</text>
      <rect x="37" y="182" width="154" height="16" rx="3" fill="${t.amberSoft}" stroke="${t.amber}" stroke-opacity="0.45" stroke-width="0.7" />
      <text class="mono" x="42" y="194" fill="${t.receiptInk}" font-size="8.8">${escapeXml("12% VAT    P150.00")}</text>
      <line x1="40" y1="207" x2="188" y2="207" stroke="${t.receiptBorder}" />
      <rect x="37" y="213" width="154" height="18" rx="3" fill="${t.emeraldSoft}" stroke="${t.emerald}" stroke-opacity="0.55" stroke-width="0.8" />
      <text class="mono" x="42" y="225" fill="${t.receiptInk}" font-size="9" font-weight="700">${escapeXml("TOTAL    P1,400.00")}</text>

      <g clip-path="url(#rqClip)">
        <rect class="rq-scan" x="30" y="0" width="168" height="3" fill="#f97316" />
      </g>

      <rect x="210" y="108" width="172" height="132" rx="7" fill="${t.cardBgAlt}" stroke="${t.borderSoft}" />
      <text class="mono" x="222" y="128" fill="${t.subtle}" font-size="9.2" font-weight="700" letter-spacing="0.05em">${escapeXml("CHECKS")}</text>
      <text class="sans" x="222" y="148" fill="${t.muted}" font-size="10.2">${escapeXml("Engine")}</text>
      <text class="mono" x="370" y="148" text-anchor="end" fill="${t.ink}" font-size="10.2" font-weight="600">PaddleOCR</text>
      <text class="sans" x="222" y="168" fill="${t.muted}" font-size="10.2">${escapeXml("12% VAT")}</text>
      <text class="mono" x="370" y="168" text-anchor="end" fill="${t.emerald}" font-size="10.2" font-weight="700">${escapeXml("Exact Match")}</text>
      <text class="sans" x="222" y="188" fill="${t.muted}" font-size="10.2">${escapeXml("Variance")}</text>
      <text class="mono" x="370" y="188" text-anchor="end" fill="${t.ink}" font-size="10.2" font-weight="600">${escapeXml("P 0.00")}</text>
      <rect class="rq-ready" x="222" y="204" width="148" height="26" rx="13" fill="${t.emeraldSoft}" stroke="${t.emerald}" stroke-opacity="0.45" />
      <text class="mono rq-ready" x="296" y="221" text-anchor="middle" fill="${t.emerald}" font-size="10.2" font-weight="700">${escapeXml("✓ Ready to save")}</text>

      <text class="mono" x="22" y="278" fill="rgba(255,255,255,0.92)" font-size="11">${escapeXml("Next.js · FastAPI · PostgreSQL · OpenCV")}</text>
    `,
  });
}

function renderStudyBuddy(t) {
  const barHeights = [
    12, 22, 34, 18, 42, 28, 16, 46, 30, 20, 38, 48, 24, 14, 40, 32, 18, 44, 26,
    16, 30, 14,
  ];
  const barsMarkup = barHeights
    .map((h, i) => {
      const bx = 158 + i * 10;
      const by = Math.round(176 - h / 2);
      const delay = (i * 0.09).toFixed(2);
      const dur = (1.1 + (i % 5) * 0.18).toFixed(2);
      return `<rect class="sb-bar" x="${bx}" y="${by}" width="5" height="${h}" rx="2.5" fill="rgba(255,255,255,0.88)" style="animation-delay:${delay}s;animation-duration:${dur}s" />`;
    })
    .join("\n      ");

  return svgShell({
    width: 412,
    height: 300,
    title: "StudyBuddy - Focus Workspace with Optional Local Computer Vision",
    defs: `
      <linearGradient id="sbGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${t.studyGradA}"/>
        <stop offset="100%" stop-color="${t.studyGradB}"/>
      </linearGradient>
    `,
    style: `
      @keyframes ringSweep {
        0% { stroke-dashoffset: 38; }
        50% { stroke-dashoffset: 145; }
        100% { stroke-dashoffset: 38; }
      }
      @keyframes waveBar {
        0%, 100% { transform: scaleY(0.35); opacity: 0.55; }
        50% { transform: scaleY(1); opacity: 1; }
      }
      @keyframes sbPulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.35; }
      }
      .sb-ring { animation: ringSweep 6s ease-in-out infinite; }
      .sb-bar {
        transform-box: fill-box;
        transform-origin: center;
        animation: waveBar 1.4s ease-in-out infinite;
      }
      .sb-dot { animation: sbPulse 2s ease-in-out infinite; }
    `,
    body: `
      <rect width="412" height="300" rx="16" fill="url(#sbGrad)" />
      <text class="sans" x="22" y="38" fill="#ffffff" font-size="19" font-weight="800" letter-spacing="-0.02em">StudyBuddy</text>
      <rect x="266" y="21" width="124" height="22" rx="11" fill="rgba(255,255,255,0.22)" />
      <text class="mono" x="328" y="36" text-anchor="middle" fill="#ffffff" font-size="10.2" font-weight="700">${escapeXml("0 frames uploaded")}</text>
      <text class="sans" x="22" y="61" fill="rgba(255,255,255,0.93)" font-size="12.5">${escapeXml("Focus workspace with optional local CV")}</text>
      <text class="sans" x="22" y="79" fill="rgba(255,255,255,0.93)" font-size="12.5">${escapeXml("reminders — camera-off & browser modes.")}</text>

      <rect x="18" y="96" width="376" height="156" rx="11" fill="rgba(12,14,34,0.36)" stroke="rgba(255,255,255,0.20)" />

      <circle cx="88" cy="174" r="42" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="6" />
      <circle class="sb-ring" cx="88" cy="174" r="42" fill="none" stroke="#6ee7b7" stroke-width="6" stroke-linecap="round" stroke-dasharray="263.9" stroke-dashoffset="38" transform="rotate(-90 88 174)" />
      <text class="mono" x="88" y="173" text-anchor="middle" fill="#ffffff" font-size="16" font-weight="700">25:00</text>
      <text class="mono" x="88" y="190" text-anchor="middle" fill="rgba(255,255,255,0.75)" font-size="9" letter-spacing="0.1em">FOCUS</text>

      <circle class="sb-dot" cx="161" cy="126" r="3.5" fill="#6ee7b7" />
      <text class="mono" x="171" y="130" fill="#ffffff" font-size="9.6" font-weight="700" letter-spacing="0.06em">${escapeXml("LOCAL ENGINE · ACTIVE")}</text>
      ${barsMarkup}
      <text class="mono" x="158" y="226" fill="rgba(255,255,255,0.78)" font-size="9.6">${escapeXml("2 Engines · Python & Browser · 45+ Tests")}</text>

      <text class="mono" x="22" y="278" fill="rgba(255,255,255,0.92)" font-size="11">${escapeXml("Vite · FastAPI · OpenCV · MediaPipe · YOLOv8")}</text>
    `,
  });
}

function renderBantayBoses(t) {
  return svgShell({
    width: 412,
    height: 300,
    title: "Bantay-Boses - Offline Filipino SMS and Email Scam Checker",
    defs: `
      <linearGradient id="bbGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${t.bantayGradA}"/>
        <stop offset="100%" stop-color="${t.bantayGradB}"/>
      </linearGradient>
      <clipPath id="bbClip">
        <rect x="30" y="108" width="352" height="80" rx="8" />
      </clipPath>
    `,
    style: `
      @keyframes bbScan {
        0% { transform: translateX(-40px); opacity: 0; }
        20% { opacity: 0.25; }
        80% { opacity: 0.25; }
        100% { transform: translateX(390px); opacity: 0; }
      }
      @keyframes bbPulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.48; }
      }
      .bb-sweep { animation: bbScan 3.4s ease-in-out infinite; }
      .bb-alert { animation: bbPulse 2s ease-in-out infinite; }
    `,
    body: `
      <rect width="412" height="300" rx="16" fill="url(#bbGrad)" />
      <text class="sans" x="22" y="38" fill="#ffffff" font-size="19" font-weight="800" letter-spacing="-0.02em">Bantay-Boses</text>
      <rect x="292" y="21" width="98" height="22" rx="11" fill="rgba(255,255,255,0.22)" />
      <text class="mono" x="341" y="36" text-anchor="middle" fill="#ffffff" font-size="10.2" font-weight="700">${escapeXml("20/20 caught")}</text>
      <text class="sans" x="22" y="61" fill="rgba(255,255,255,0.93)" font-size="12.5">${escapeXml("Offline Filipino SMS & email scam checker")}</text>
      <text class="sans" x="22" y="79" fill="rgba(255,255,255,0.93)" font-size="12.5">${escapeXml("with Taglish warnings & optional local AI.")}</text>

      <rect x="18" y="96" width="376" height="156" rx="11" fill="${t.innerCard}" stroke="${t.border}" />
      <rect x="30" y="108" width="352" height="80" rx="8" fill="${t.smsBubbleBg}" stroke="${t.smsBubbleBorder}" />
      <text class="mono" x="44" y="135" fill="${t.ink}" font-size="10.6">${escapeXml('SMS: "URGENT! Your bank account is locked."')}</text>
      <text class="mono" x="44" y="164" fill="${t.muted}" font-size="10.6">${escapeXml('"Reply')}</text>
      <rect class="bb-alert" x="90" y="149" width="38" height="22" rx="5" fill="${t.roseSoft}" stroke="${t.rose}" stroke-width="0.9" />
      <text class="mono bb-alert" x="109" y="164" text-anchor="middle" fill="${t.rose}" font-size="10" font-weight="700">OTP</text>
      <text class="mono" x="135" y="164" fill="${t.muted}" font-size="10.6">at</text>
      <rect class="bb-alert" x="155" y="149" width="122" height="22" rx="5" fill="${t.amberSoft}" stroke="${t.amber}" stroke-width="0.9" />
      <text class="mono bb-alert" x="216" y="164" text-anchor="middle" fill="${t.amber}" font-size="10" font-weight="700">bit.ly/verify-ph</text>
      <text class="mono" x="281" y="164" fill="${t.muted}" font-size="10.6">${escapeXml('"')}</text>

      <g clip-path="url(#bbClip)">
        <rect class="bb-sweep" x="30" y="108" width="32" height="80" fill="#14b8a6" opacity="0" />
      </g>

      <rect x="30" y="198" width="352" height="40" rx="8" fill="${t.roseSoft}" stroke="${t.rose}" stroke-opacity="0.45" />
      <circle class="bb-alert" cx="46" cy="218" r="4" fill="${t.rose}" />
      <text class="mono" x="58" y="222" fill="${t.rose}" font-size="9.9" font-weight="700">${escapeXml("SCAM ALERT · OTP + Lookalike Link")}</text>
      <text class="mono" x="370" y="222" text-anchor="end" fill="${t.muted}" font-size="9.4" font-weight="600">${escapeXml("OFFLINE · <5s")}</text>

      <text class="mono" x="22" y="278" fill="rgba(255,255,255,0.92)" font-size="11">${escapeXml("Next.js · FastAPI · SQLite · Qwen2.5 · Tesseract")}</text>
    `,
  });
}

function renderStatsSnapshot(t) {
  const rows = [
    {
      badge: "04",
      badgeBg: t.accentSoft,
      badgeColor: t.accent,
      title: "4 Full-Stack Applications",
      sub: "MacroFlow, Resiq, StudyBuddy & Bantay-Boses",
      delay: "0s",
    },
    {
      badge: "600+",
      badgeBg: t.emeraldSoft,
      badgeColor: t.emerald,
      title: "600+ Automated Tests",
      sub: "Unit, API, regression & Playwright E2E suites",
      delay: "0.4s",
    },
    {
      badge: "12",
      badgeBg: "rgba(99,102,241,0.16)",
      badgeColor: t.name === "dark" ? "#a5b4fc" : "#4f46e5",
      title: "12 Live Markets Scored",
      sub: "Explainable macro bias engine in MacroFlow",
      delay: "0.8s",
    },
    {
      badge: "'27",
      badgeBg: t.amberSoft,
      badgeColor: t.amber,
      title: "BSCS · Data Science",
      sub: "Technological Institute of the Philippines",
      delay: "1.2s",
    },
  ];

  const rowsMarkup = rows
    .map((row, idx) => {
      const y = 48 + idx * 60;
      return `
        <g>
          <rect x="18" y="${y}" width="376" height="50" rx="10" fill="${t.innerCard}" stroke="${t.border}" />
          <rect class="st-badge" x="28" y="${y + 9}" width="54" height="32" rx="7" fill="${row.badgeBg}" style="animation-delay:${row.delay}" />
          <text class="mono" x="55" y="${y + 30}" text-anchor="middle" fill="${row.badgeColor}" font-size="12" font-weight="800">${escapeXml(row.badge)}</text>
          <text class="sans" x="94" y="${y + 23}" fill="${t.ink}" font-size="13" font-weight="700">${escapeXml(row.title)}</text>
          <text class="sans" x="94" y="${y + 39}" fill="${t.muted}" font-size="10.6">${escapeXml(row.sub)}</text>
        </g>`;
    })
    .join("\n");

  return svgShell({
    width: 412,
    height: 300,
    title: "At a Glance - Verified Portfolio Metrics",
    defs: `
      <linearGradient id="stGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${t.statsGradA}"/>
        <stop offset="100%" stop-color="${t.statsGradB}"/>
      </linearGradient>
    `,
    style: `
      @keyframes stPulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.72; }
      }
      .st-badge { animation: stPulse 3.6s ease-in-out infinite; }
    `,
    body: `
      <rect width="412" height="300" rx="16" fill="url(#stGrad)" />
      <text class="mono" x="22" y="31" fill="#ffffff" font-size="11" font-weight="800" letter-spacing="0.08em">${escapeXml("AT A GLANCE")}</text>
      <text class="sans" x="390" y="31" text-anchor="end" fill="rgba(255,255,255,0.90)" font-size="11">${escapeXml("Verified portfolio metrics")}</text>
      ${rowsMarkup}
    `,
  });
}

function renderToolkit(t) {
  const groups = [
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

  const cardMarkup = groups
    .map((group, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 20 + col * 412;
      const y = 50 + row * 100;
      const pills = layoutPills(group.items, {
        x: x + 14,
        y: y + 32,
        maxWidth: 344,
        height: 22,
        gapX: 6,
        gapY: 6,
        fontSize: 10.5,
        charWidth: 6.4,
        padX: 10,
      });
      const pillsSvg = pills
        .map(
          (p) => `
            <rect x="${p.x}" y="${p.y}" width="${p.width}" height="${p.height}" rx="6" fill="${t.innerCard}" stroke="${t.pillBorder}" />
            <text class="mono" x="${p.x + p.width / 2}" y="${p.y + 15}" text-anchor="middle" fill="${t.pillText}" font-size="${p.fontSize}" font-weight="600">${escapeXml(p.label)}</text>`
        )
        .join("");

      return `
        <g>
          <rect x="${x}" y="${y}" width="388" height="90" rx="10" fill="${t.cardBgAlt}" stroke="${t.borderSoft}" />
          <text class="mono" x="${x + 14}" y="${y + 21}" fill="${idx === 0 ? t.accent : t.muted}" font-size="10.2" font-weight="700" letter-spacing="0.06em">${escapeXml(group.name.toUpperCase())}</text>
          ${pillsSvg}
        </g>`;
    })
    .join("\n");

  return svgShell({
    width: 840,
    height: 256,
    title: "Toolkit - Verified Technologies Across Projects",
    style: `
      @keyframes tkPulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.4; }
      }
      .tk-dot { animation: tkPulse 2.4s ease-in-out infinite; }
    `,
    body: `
      <rect x="0.5" y="0.5" width="839" height="255" rx="16" fill="${t.cardBg}" stroke="${t.border}" />
      <circle class="tk-dot" cx="27" cy="27" r="4" fill="${t.accent}" />
      <text class="mono" x="39" y="31" fill="${t.accent}" font-size="11" font-weight="700" letter-spacing="0.08em">TOOLKIT</text>
      <text class="sans" x="820" y="31" text-anchor="end" fill="${t.muted}" font-size="11.5">${escapeXml("Verified across real projects · Data stack first")}</text>
      ${cardMarkup}
    `,
  });
}

function renderCertCard(t, { eyebrow, title, cta, badgeText, badgeBg, badgeColor, titleSize = 13.5 }) {
  return svgShell({
    width: 412,
    height: 96,
    title: `${title} - ${eyebrow}`,
    body: `
      <rect x="0.5" y="0.5" width="411" height="95" rx="12" fill="${t.cardBg}" stroke="${t.border}" />
      <rect x="16" y="24" width="44" height="48" rx="10" fill="${badgeBg}" />
      <text class="mono" x="38" y="53" text-anchor="middle" fill="${badgeColor}" font-size="11.5" font-weight="800">${escapeXml(badgeText)}</text>
      <text class="mono" x="72" y="28" fill="${t.subtle}" font-size="9.5" font-weight="700" letter-spacing="0.05em">${escapeXml(eyebrow)}</text>
      <text class="sans" x="72" y="51" fill="${t.ink}" font-size="${titleSize}" font-weight="700">${escapeXml(title)}</text>
      <text class="mono" x="72" y="74" fill="${t.accent}" font-size="10.2" font-weight="600">${escapeXml(cta)}</text>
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
    ["project-macroflow", (t) => renderMacroFlow(t)],
    ["project-resiq", (t) => renderResiq(t)],
    ["project-studybuddy", (t) => renderStudyBuddy(t)],
    ["project-bantay-boses", (t) => renderBantayBoses(t)],
    ["stats-snapshot", (t) => renderStatsSnapshot(t)],
    ["toolkit", (t) => renderToolkit(t)],
    [
      "cert-sap",
      (t) =>
        renderCertCard(t, {
          eyebrow: "SAP · NOVEMBER 2026",
          title: "SAP Certified - SAP Generative AI Developer",
          cta: "Verify on Credly ↗",
          badgeText: "SAP",
          badgeBg: t.accentSoft,
          badgeColor: t.accent,
          titleSize: 12.6,
        }),
    ],
    [
      "cert-hr-react",
      (t) =>
        renderCertCard(t, {
          eyebrow: "HACKERRANK · NOVEMBER 2026",
          title: "Frontend Developer (React)",
          cta: "Verify on HackerRank ↗",
          badgeText: "HR",
          badgeBg: t.emeraldSoft,
          badgeColor: t.emerald,
        }),
    ],
    [
      "cert-hr-swe",
      (t) =>
        renderCertCard(t, {
          eyebrow: "HACKERRANK · NOVEMBER 2026",
          title: "Software Engineer Certification",
          cta: "Verify on HackerRank ↗",
          badgeText: "HR",
          badgeBg: t.emeraldSoft,
          badgeColor: t.emerald,
        }),
    ],
    [
      "cert-ibm-data",
      (t) =>
        renderCertCard(t, {
          eyebrow: "IBM · COGNITIVE CLASS · MARCH 2026",
          title: "Data Analysis with Python",
          cta: "Verify on Cognitive Class ↗",
          badgeText: "IBM",
          badgeBg: t.amberSoft,
          badgeColor: t.amber,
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
    ${pictureTag("hero", "Nick Jamesly Figuracion — Full-Stack Developer & Data Analyst", "100%")}
  </a>
</p>

<p align="center">
  <a href="${LINKS.portfolio}">${pictureTag("link-portfolio", "Portfolio website", "32.4%")}</a>
  <a href="${LINKS.linkedin}">${pictureTag("link-linkedin", "LinkedIn profile", "32.4%")}</a>
  <a href="${LINKS.email}">${pictureTag("link-email", "Send an email", "32.4%")}</a>
</p>

### Featured Projects

<p align="center">
  <a href="${LINKS.macroflowLive}">
    ${pictureTag("project-macroflow", "MacroFlow — Live macro dashboard and trading journal", "100%")}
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
  <a href="${LINKS.resiqRepo}">${pictureTag("project-resiq", "Resiq — Philippine receipt OCR to expense journal", "49%")}</a>
  <a href="${LINKS.studybuddyRepo}">${pictureTag("project-studybuddy", "StudyBuddy — Focus workspace with optional local CV reminders", "49%")}</a>
</p>

<p align="center">
  <a href="${LINKS.bantayRepo}">${pictureTag("project-bantay-boses", "Bantay-Boses — Offline Filipino SMS and email scam checker", "49%")}</a>
  <a href="${LINKS.about}">${pictureTag("stats-snapshot", "At a glance — Verified portfolio metrics", "49%")}</a>
</p>

### Toolkit

<p align="center">
  ${pictureTag("toolkit", "Toolkit — Data & analysis, Frontend, Backend, Testing & DevOps", "100%")}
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
  <title>GitHub Profile README Preview — Jomesly</title>
  <style>
    :root {
      --gh-bg: #0d1117;
      --gh-header: #010409;
      --gh-surface: #161b22;
      --gh-border: #30363d;
      --gh-text: #e6edf3;
      --gh-muted: #8b949e;
      --gh-accent: #58a6ff;
      --gh-btn-bg: #21262d;
      --gh-btn-border: #363b42;
    }
    html[data-theme="light"] {
      --gh-bg: #ffffff;
      --gh-header: #f6f8fa;
      --gh-surface: #f6f8fa;
      --gh-border: #d0d7de;
      --gh-text: #1f2328;
      --gh-muted: #656d76;
      --gh-accent: #0969da;
      --gh-btn-bg: #f6f8fa;
      --gh-btn-border: #d0d7de;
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
      padding: 2px 8px;
      border-radius: 999px;
      border: 1px solid var(--gh-border);
      color: var(--gh-muted);
    }
    .toggle-btn {
      cursor: pointer;
      background: var(--gh-btn-bg);
      color: var(--gh-text);
      border: 1px solid var(--gh-btn-border);
      border-radius: 6px;
      padding: 6px 14px;
      font-size: 13px;
      font-weight: 600;
    }
    .toggle-btn:hover { opacity: 0.9; }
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
      background: linear-gradient(135deg, #2747ff, #6276ff);
      display: grid;
      place-items: center;
      color: #ffffff;
      font-size: 64px;
      font-weight: 800;
      letter-spacing: -0.04em;
    }
    .name { font-size: 24px; font-weight: 700; margin: 0; line-height: 1.25; }
    .handle { font-size: 20px; font-weight: 300; color: var(--gh-muted); margin: 0; }
    .bio { font-size: 14.5px; line-height: 1.5; margin: 4px 0 0; }
    .follow-btn {
      width: 100%;
      padding: 7px 12px;
      border-radius: 6px;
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
      border-radius: 8px;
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
      font-weight: 600;
      margin: 26px 0 12px;
      padding-bottom: 6px;
      border-bottom: 1px solid var(--gh-border);
    }
    .row {
      display: flex;
      gap: 10px;
      margin-top: 10px;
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
    .full-link { display: block; }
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
      <span class="badge">LIVE SVG MOTION PREVIEW</span>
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

      <a class="full-link" href="${LINKS.portfolio}" target="_blank" rel="noreferrer">
        <img data-svg="hero" src="./assets/hero-dark.svg" alt="Nick Jamesly Figuracion" />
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

      <h2 class="section-title">Featured Projects</h2>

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
          <img data-svg="stats-snapshot" src="./assets/stats-snapshot-dark.svg" alt="At a glance" />
        </a>
      </div>

      <h2 class="section-title">Toolkit</h2>

      <div class="full-link">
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
