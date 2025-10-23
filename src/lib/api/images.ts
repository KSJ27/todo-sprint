import type { UploadImageResponse } from "@/lib/types";
import { apiClient } from "./client";
import { API_ENDPOINTS } from "./endpoints";

export const imagesApi = {
  async uploadImage(file: File): Promise<UploadImageResponse> {
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      throw new Error("파일 크기가 5MB를 초과합니다.");
    }

    // 파일 타입 검증
    if (!file.type.startsWith("image/")) {
      throw new Error("이미지 파일만 업로드 가능합니다.");
    }

    const formData = new FormData();
    formData.append("image", file);

    const endpoint = API_ENDPOINTS.IMAGES.UPLOAD;
    return apiClient.uploadImage<UploadImageResponse>(endpoint, formData);
  },
};
