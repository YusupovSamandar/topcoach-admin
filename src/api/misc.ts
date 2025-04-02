import { MediaRelationName, UploadMediaResponseDto } from "./Api";
import { ApiClient } from "./client";

export const UploadImages = async (data: File[]) => {
  // try {
  const response = await ApiClient.media.upload({ files: data });
  return response.data as UploadMediaResponseDto[];
  // } catch (error) {
  //   throw error;
  // }
};

export const CreateMediaWithUpload = async (
  data: File[],
  {
    relationName,
    relationId,
  }: { relationName: MediaRelationName; relationId: string },
) => {
  const response = await ApiClient.media.createMedia({
    files: data,
    relationName,
    relationId,
  });
  return response.data as UploadMediaResponseDto[];
};
