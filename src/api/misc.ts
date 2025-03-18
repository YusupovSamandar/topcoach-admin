import { UploadMediaResponseDto } from "./Api";
import { ApiClient } from "./client";

export const UploadImages = async (data: File[]) => {
  try {
    const response = await ApiClient.media.upload({ files: data });
    return response.data as UploadMediaResponseDto[];
  } catch (error) {
    throw error;
  }
};
