export interface Item {
  id: number;
  tenantId: string;
  name: string;
  memo: string;
  imageUrl: string;
  isCompleted: boolean;
}

export interface CreateItemRequest {
  name: string;
}

export interface UpdateItemRequest {
  name?: string;
  memo?: string;
  imageUrl?: string;
  isCompleted?: boolean;
}

export interface GetItemsParams {
  page?: number;
  pageSize?: number;
}

export interface DeleteItemResponse {
  message: string;
}

export interface UploadImageRequest {
  image: File;
}

export interface UploadImageResponse {
  url: string;
}
