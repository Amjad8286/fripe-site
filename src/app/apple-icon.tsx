import { ImageResponse } from "next/og";

// Apple touch icon — generated to match the brand favicon (icon.svg):
// ink-deep tile, paper-white "f" letter-mark, leaf-green crossbar.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#14171A",
        }}
      >
        <svg width="180" height="180" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M26 50V31C26 22 31 16 40 16C43 16 45 17 46.5 18L43 26C42 25.4 41 25 40 25C37 25 36 27 36 31V50H26Z" fill="#FBFBF7" />
          <rect x="18" y="29" width="26" height="8" rx="2" fill="#6FBE2C" />
        </svg>
      </div>
    ),
    size,
  );
}
