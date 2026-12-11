export type Product = {
  id: string;
  slug: string;
  name: string;
  summary: string;
  category: string;
  price: string;
  /** only accept `MYR` */
  currency: string;
  image: {
    url: string;
    alt: string;
    width: number;
    height: number;
  };
  updatedAt: string;
};

type APIResponse<T> = {
  data: T;
  error: null;
};

export type APIErrorResponse = {
  data: null;
  error: { type: "NOT_FOUND" | "INTERNAL"; message: string };
};

export type GetProductsResponse = APIResponse<{
  products: Product[];
  pagination: {
    totalPage: number;
    page: number;
    size: number;
    nextPage: null | number;
    prevPage: null | number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}>;

export type GetProductBySlugResponse = APIResponse<Product>;

export type GetProductCategories = APIResponse<string[]> | APIErrorResponse;
