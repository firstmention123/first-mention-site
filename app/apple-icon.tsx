import { ImageResponse } from "next/og";
import { brandFont } from "@/lib/brand-font";
import { Monogram } from "@/lib/monogram";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  return new ImageResponse(<Monogram fontSize={108} />, {
    ...size,
    fonts: [
      {
        name: "Newsreader",
        data: await brandFont(),
        style: "normal",
        weight: 500,
      },
    ],
  });
}
