export const API_ENDPOINTS = {
  ITEMS: {
    LIST: "/items",
    DETAIL: (id: number) => `/items/${id}`,
    CREATE: "/items",
    UPDATE: (id: number) => `/items/${id}`,
    DELETE: (id: number) => `/items/${id}`,
  },
  IMAGES: {
    UPLOAD: "/images/upload",
  },
} as const;
