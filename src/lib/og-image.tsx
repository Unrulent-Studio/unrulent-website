import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "UNRULENT";

const INK = "#0E0E10";
const PAPER = "#F7F5F0";
const SIGNAL = "#FF4B1F";

async function loadSpaceGrotesk700(text: string) {
  const cssUrl = `https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@700&text=${encodeURIComponent(text)}`;
  const css = await fetch(cssUrl).then((res) => res.text());
  const match = css.match(
    /src: url\(([^)]+)\) format\('(?:truetype|opentype)'\)/,
  );
  if (!match) {
    throw new Error("Space Grotesk font source not found in Google Fonts CSS");
  }
  const fontResponse = await fetch(match[1]);
  return fontResponse.arrayBuffer();
}

// Mirrors public/logo-mark-on-light.svg (viewBox 0 0 120 120: two verticals
// plus a diagonal that breaks past their bounds). Rebuilt from divs because
// ImageResponse's renderer (satori) doesn't reliably embed arbitrary SVG —
// re-derived from the source coordinates below rather than hand-copied pixels
// so it stays correct if the mark's SVG ever changes.
function LogoMark({ scale, barColor }: { scale: number; barColor: string }) {
  const bar = { width: 18, height: 62, radius: 9, y: 24 };
  const barLeftX = 26;
  const barRightX = 76;
  const diagonal = { x1: 30, y1: 96, x2: 100, y2: 20, strokeWidth: 18 };

  const dx = diagonal.x2 - diagonal.x1;
  const dy = diagonal.y2 - diagonal.y1;
  const length = Math.hypot(dx, dy) + diagonal.strokeWidth; // round line caps
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  const midX = (diagonal.x1 + diagonal.x2) / 2;
  const midY = (diagonal.y1 + diagonal.y2) / 2;

  const px = (n: number) => n * scale;

  return (
    <div
      style={{
        position: "relative",
        width: px(120),
        height: px(120),
        display: "flex",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: px(barLeftX),
          top: px(bar.y),
          width: px(bar.width),
          height: px(bar.height),
          borderRadius: px(bar.radius),
          background: barColor,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: px(barRightX),
          top: px(bar.y),
          width: px(bar.width),
          height: px(bar.height),
          borderRadius: px(bar.radius),
          background: barColor,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: px(midX) - px(length) / 2,
          top: px(midY) - px(diagonal.strokeWidth) / 2,
          width: px(length),
          height: px(diagonal.strokeWidth),
          borderRadius: px(diagonal.strokeWidth) / 2,
          background: SIGNAL,
          transform: `rotate(${angle}deg)`,
        }}
      />
    </div>
  );
}

export default async function buildOgImage() {
  const fontData = await loadSpaceGrotesk700("UNRULENT");

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: PAPER,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
        <LogoMark scale={1.6} barColor={INK} />
        <span
          style={{
            fontFamily: "Space Grotesk",
            fontWeight: 700,
            fontSize: 108,
            letterSpacing: -2,
            color: INK,
          }}
        >
          UNRULENT
        </span>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Space Grotesk", data: fontData, style: "normal", weight: 700 },
      ],
    },
  );
}
