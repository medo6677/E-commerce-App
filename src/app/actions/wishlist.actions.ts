"use server";

import { getUserToken } from "@/lib/getUserToken";
import { API_BASE_URL } from "@/lib/api";

const WISHLIST_URL = `${API_BASE_URL}/wishlist`;

// Save product to wishlist
export async function addProductToWishlist(productId: string) {
  const token = await getUserToken();
  if (!token?.token) return { status: "fail", message: "Please login first" };

  const response = await fetch(WISHLIST_URL, {
    method: "POST",
    headers: { token: token.token, "Content-Type": "application/json" },
    body: JSON.stringify({ productId }),
  });
  return response.json();
}

// Remove product from wishlist
export async function removeProductFromWishlist(productId: string) {
  const token = await getUserToken();
  if (!token?.token) return { status: "fail", message: "Please login first" };

  const response = await fetch(`${WISHLIST_URL}/${productId}`, {
    method: "DELETE",
    headers: { token: token.token, "Content-Type": "application/json" },
  });
  return response.json();
}

// Fetch logged-in wishlist
export async function GetLoggedUserWishlist() {
  const token = await getUserToken();
  if (!token?.token) return { status: "fail", message: "Please login first" };

  const response = await fetch(WISHLIST_URL, {
    method: "GET",
    headers: { token: token.token, "Content-Type": "application/json" },
  });
  return response.json();
}
