import {
  renderShareImage,
  shareImageAlt,
  shareImageContentType,
  shareImageSize,
} from "@/lib/share-image";

export const alt = shareImageAlt;
export const size = shareImageSize;
export const contentType = shareImageContentType;

export default async function OpenGraphImage() {
  return renderShareImage();
}
