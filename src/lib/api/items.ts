import type {
  CreateItemRequest,
  DeleteItemResponse,
  GetItemsParams,
  Item,
  UpdateItemRequest,
} from "@/lib/types";
import { apiClient } from "./client";
import { API_ENDPOINTS } from "./endpoints";

export const itemsApi = {
  async getItems(params?: GetItemsParams): Promise<Item[]> {
    const searchParams = new URLSearchParams();

    if (params?.page) {
      searchParams.append("page", params.page.toString());
    }
    if (params?.pageSize) {
      searchParams.append("pageSize", params.pageSize.toString());
    }

    const queryString = searchParams.toString();
    const endpoint = `${API_ENDPOINTS.ITEMS.LIST}${
      queryString ? `?${queryString}` : ""
    }`;

    return apiClient.get<Item[]>(endpoint);
  },

  async getItem(itemId: number): Promise<Item> {
    const endpoint = API_ENDPOINTS.ITEMS.DETAIL(itemId);
    return apiClient.get<Item>(endpoint);
  },

  async createItem(data: CreateItemRequest): Promise<Item> {
    const endpoint = API_ENDPOINTS.ITEMS.CREATE;
    return apiClient.post<Item>(endpoint, data);
  },

  async updateItem(itemId: number, data: UpdateItemRequest): Promise<Item> {
    const endpoint = API_ENDPOINTS.ITEMS.UPDATE(itemId);
    return apiClient.patch<Item>(endpoint, data);
  },

  async deleteItem(itemId: number): Promise<DeleteItemResponse> {
    const endpoint = API_ENDPOINTS.ITEMS.DELETE(itemId);
    return apiClient.delete<DeleteItemResponse>(endpoint);
  },
};
