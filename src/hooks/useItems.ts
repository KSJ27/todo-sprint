import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { itemsApi } from "@/lib/api/items";
import type {
  CreateItemRequest,
  GetItemsParams,
  UpdateItemRequest,
} from "@/lib/types";

export const itemKeys = {
  all: ["items"] as const,
  lists: () => [...itemKeys.all, "list"] as const,
  list: (params?: GetItemsParams) => [...itemKeys.lists(), params] as const,
  details: () => [...itemKeys.all, "detail"] as const,
  detail: (itemId: number) => [...itemKeys.details(), itemId] as const,
};

export function useItems(params?: GetItemsParams) {
  return useQuery({
    queryKey: itemKeys.list(params),
    queryFn: () => itemsApi.getItems(params),
  });
}

export function useItem(itemId: number) {
  return useQuery({
    queryKey: itemKeys.detail(itemId),
    queryFn: () => itemsApi.getItem(itemId),
    enabled: !!itemId,
  });
}

export function useCreateItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateItemRequest) => itemsApi.createItem(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: itemKeys.lists() });
    },
  });
}

export function useUpdateItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      itemId,
      data,
    }: {
      itemId: number;
      data: UpdateItemRequest;
    }) => itemsApi.updateItem(itemId, data),
    onSuccess: (data, variables) => {
      queryClient.setQueryData(itemKeys.detail(variables.itemId), data);
      queryClient.invalidateQueries({ queryKey: itemKeys.lists() });
    },
  });
}

export function useDeleteItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (itemId: number) => itemsApi.deleteItem(itemId),
    onSuccess: (_, itemId) => {
      queryClient.removeQueries({
        queryKey: itemKeys.detail(itemId),
      });
      queryClient.invalidateQueries({ queryKey: itemKeys.lists() });
    },
  });
}

export function useToggleItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (itemId: number) => {
      const currentItem = await itemsApi.getItem(itemId);
      return itemsApi.updateItem(itemId, {
        isCompleted: !currentItem.isCompleted,
      });
    },
    onSuccess: (data, itemId) => {
      queryClient.setQueryData(itemKeys.detail(itemId), data);
      queryClient.invalidateQueries({ queryKey: itemKeys.lists() });
    },
  });
}
