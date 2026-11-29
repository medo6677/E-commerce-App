import { cacheLife } from "next/cache";
import { API_BASE_URL } from "@/lib/api";
import { ProductCardResponseI } from "@/types/productCard/response";
import { productDetailsT } from "@/types/productDetails/productDetailsT";

const PRODUCTS_API_URL = `${API_BASE_URL}/products`;

export interface ProductFilters {
  page?: number;
  limit?: number;
  categories?: string[];
  subcategory?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: string;
  keyword?: string;
}

// Fetch product collection
export async function getProducts(
  page = 1,
  limit = 40,
  categoryId?: string
): Promise<ProductCardResponseI> {
  "use cache";
  cacheLife("minutes");

  const categoryQuery = categoryId
    ? `&category[in]=${encodeURIComponent(categoryId)}`
    : "";
  const response = await fetch(
    `${PRODUCTS_API_URL}?page=${page}&limit=${limit}${categoryQuery}`
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.status}`);
  }

  const data = await response.json();
  return data;
}

export async function getFilteredProducts(
  filters: ProductFilters
): Promise<ProductCardResponseI> {
  const hasKeyword = Boolean(filters.keyword?.trim());
  const params = new URLSearchParams();
  params.set("page", hasKeyword ? "1" : String(filters.page || 1));
  params.set("limit", hasKeyword ? "100" : String(filters.limit || 40));

  filters.categories?.forEach((catId) => {
    params.append("category[in]", catId);
  });

  if (filters.subcategory) {
    params.set("subcategory[in]", filters.subcategory);
  }
  if (filters.brand) {
    params.set("brand", filters.brand);
  }
  if (filters.minPrice !== undefined && !Number.isNaN(filters.minPrice)) {
    params.set("price[gte]", String(filters.minPrice));
  }
  if (filters.maxPrice !== undefined && !Number.isNaN(filters.maxPrice)) {
    params.set("price[lte]", String(filters.maxPrice));
  }
  if (filters.sort && filters.sort !== "relevance") {
    params.set("sort", filters.sort);
  }

  const response = await fetch(`${PRODUCTS_API_URL}?${params.toString()}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.status}`);
  }

  const result: ProductCardResponseI = await response.json();

  if (hasKeyword) {
    const q = filters.keyword!.trim().toLowerCase();
    const filtered = result.data.filter(
      (item) =>
        item.title?.toLowerCase().includes(q) ||
        item.description?.toLowerCase().includes(q) ||
        item.category?.name?.toLowerCase().includes(q) ||
        item.brand?.name?.toLowerCase().includes(q)
    );
    return {
      ...result,
      results: filtered.length,
      data: filtered,
      metadata: {
        ...result.metadata,
        currentPage: 1,
        numberOfPages: 1,
      },
    };
  }

  return result;
}

export async function getProductById(id: string): Promise<productDetailsT> {
  "use cache";
  cacheLife("minutes");

  const response = await fetch(`${PRODUCTS_API_URL}/${encodeURIComponent(id)}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch product ${id}: ${response.status}`);
  }

  const { data } = await response.json();
  return data;
}
