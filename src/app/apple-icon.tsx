import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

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
          background: "#FFFFFF",
          borderRadius: 36,
          border: "4px solid #E7F4EE",
        }}
      >
        <svg viewBox="0 0 88 52" width="136" height="80" fill="none">
          <path
            d="M8 44L30 8L43 29L36.5 31.5L30 20.5L18.5 39H26.5L22 44H8Z"
            fill="#2B3E47"
          />
          <path
            d="M40 44L61 8L80 44H62.5L58 38.5H69L61 21L49.5 39H56.5L52.5 44H40Z"
            fill="#0D8F76"
          />
          <path
            d="M17 34.5C29 19.5 55 18.5 70 33.5C57.5 25.5 31.5 26 17 34.5Z"
            fill="#0D8F76"
          />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
