import { ImageResponse } from "next/og";
import { brandFont } from "@/lib/brand-font";
import { Monogram } from "@/lib/monogram";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default async function Icon() {
  return new ImageResponse(<Monogram fontSize={20} />, {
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
