import { cacheLife } from "next/cache";
import { API_BASE_URL } from "@/lib/api";
import { Brand } from "@/types/productCard/brand";

const BRANDS_API_URL = `${API_BASE_URL}/brands`;

type BRANDSResponse = {
  data: Brand[];
};

type BrandResponse = {
  data: Brand;
};

export async function getBrands(): Promise<Brand[]> {
  // Fetch brand collection
  "use cache";
  cacheLife("hours");

  const response = await fetch(`${BRANDS_API_URL}?limit=30`);

  if (!response.ok) {
    throw new Error(`Failed to fetch brands: ${response.status}`);
  }

  const { data }: BRANDSResponse = await response.json();
  return data;
}

export async function getBrandById(brandId: string): Promise<Brand> {
  "use cache";
  cacheLife("hours");

  const response = await fetch(
    `${BRANDS_API_URL}/${encodeURIComponent(brandId)}`
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch brand: ${response.status}`);
  }

  const { data }: BrandResponse = await response.json();
  return data;
}
