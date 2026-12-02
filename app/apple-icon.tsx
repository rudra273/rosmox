import { ImageResponse } from "next/og";

/* iOS home-screen icon — monochrome Orbit "O" mark matching app/icon.svg */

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
          alignItems: "center",
          justifyContent: "center",
          background: "#09090b",
        }}
      >
        <svg width="112" height="112" viewBox="0 0 120 120" fill="none">
          <path
            fill="#ffffff"
            d="M117.1 54.3A57.38 57.38 0 1 1 85.43 8.56L77.09 25.43A38.56 38.56 0 1 0 98.38 56.17Z"
          />
          <circle cx="99.46" cy="32.41" r="10.22" fill="#ffffff" />
        </svg>
      </div>
    ),
    size,
  );
}
