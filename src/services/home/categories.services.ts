import { cacheLife } from "next/cache";
import { API_BASE_URL } from "@/lib/api";
import type { Category } from "@/types/productCard/category";
import type { SubcategoryT } from "@/types/productCard/subcategory";

const CATEGORIES_API_URL = `${API_BASE_URL}/categories`;

type CategoriesResponse = {
  data: Category[];
};

type CategoryResponse = {
  data: Category;
};

type SubcategoriesResponse = {
  data: SubcategoryT[];
};

export async function getCategories(): Promise<Category[]> {
  // Fetch category collection
  "use cache";
  cacheLife("hours");

  const response = await fetch(CATEGORIES_API_URL);

  if (!response.ok) {
    throw new Error(`Failed to fetch categories: ${response.status}`);
  }

  const { data }: CategoriesResponse = await response.json();
  return data;
}

export async function getCategoryById(categoryId: string): Promise<Category> {
  "use cache";
  cacheLife("hours");

  const response = await fetch(
    `${CATEGORIES_API_URL}/${encodeURIComponent(categoryId)}`
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch category: ${response.status}`);
  }

  const { data }: CategoryResponse = await response.json();
  return data;
}

export async function getSubcategoriesByCategory(
  categoryId: string
): Promise<SubcategoryT[]> {
  "use cache";
  cacheLife("hours");

  const response = await fetch(
    `${CATEGORIES_API_URL}/${encodeURIComponent(categoryId)}/subcategories`
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch subcategories: ${response.status}`);
  }

  const { data }: SubcategoriesResponse = await response.json();
  return data;
}
