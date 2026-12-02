import { ImageResponse } from "next/og";
import { brandFont } from "@/lib/brand-font";

export const shareImageSize = { width: 1200, height: 630 };
export const shareImageContentType = "image/png";
export const shareImageAlt =
  "First Mention. Be the business AI assistants recommend.";

export async function renderShareImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#F3F0E8",
          color: "#1C1915",
          fontFamily: "Newsreader",
          fontWeight: 500,
        }}
      >
        <div
          style={{
            width: 14,
            height: "100%",
            background: "#1C1915",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            padding: "72px 80px",
          }}
        >
          <div
            style={{
              display: "flex",
              color: "#7A3E2E",
              fontSize: 22,
              letterSpacing: 4,
              fontWeight: 500,
            }}
          >
            ANSWER ENGINE OPTIMIZATION
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontSize: 92,
                letterSpacing: -2,
                lineHeight: 1,
                fontWeight: 500,
              }}
            >
              First Mention
            </div>
            <div
              style={{
                display: "flex",
                width: 72,
                height: 3,
                background: "#7A3E2E",
                marginTop: 32,
              }}
            />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontSize: 36,
                lineHeight: 1.25,
                fontWeight: 500,
              }}
            >
              Be the business AI assistants recommend.
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 28,
                color: "#5C564E",
                fontSize: 22,
                fontWeight: 500,
              }}
            >
              ChatGPT / Perplexity / Gemini / Google AI Overviews
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...shareImageSize,
      fonts: [
        {
          name: "Newsreader",
          data: await brandFont(),
          style: "normal",
          weight: 500,
        },
      ],
    },
  );
}
