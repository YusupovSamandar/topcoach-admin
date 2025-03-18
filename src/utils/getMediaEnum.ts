import { MediaEnum } from "../api/Api";

export const getMediaEnumType = (mimetype: string): MediaEnum | undefined => {
  if (mimetype === "image/gif") return MediaEnum.Gif;
  if (mimetype.startsWith("image/")) return MediaEnum.Image;
  if (mimetype.startsWith("video/")) return MediaEnum.Video;
  if (mimetype === "application/pdf") return MediaEnum.Pdf;
  if (
    mimetype === "application/msword" ||
    mimetype ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ) {
    return MediaEnum.Docx;
  }

  return undefined; // Return undefined if the MIME type doesn't match
};
