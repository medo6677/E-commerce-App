"use server";

import { getUserToken } from "@/lib/getUserToken";
import { API_BASE_URL_V2 } from "@/lib/api";

const CART_URL = `${API_BASE_URL_V2}/cart`;

// Add product to cart
export async function addProductToCart(productId: string) {
  const token = await getUserToken();
  if (!token?.token) return { status: "fail", message: "Please login first" };

  const response = await fetch(CART_URL, {
    method: "POST",
    headers: { token: token.token, "Content-Type": "application/json" },
    body: JSON.stringify({ productId }),
  });
  return response.json();
}

// Fetch logged-in cart
export async function getLoggedUserCart() {
  const token = await getUserToken();
  if (!token?.token) return { status: "fail", message: "Please login first" };

  const response = await fetch(CART_URL, {
    method: "GET",
    cache: "no-store",
    headers: { token: token.token, "Content-Type": "application/json" },
  });
  return response.json();
}

// Update cart item quantity
export async function updateCartProductQuantity(
  productId: string,
  count: number,
) {
  const token = await getUserToken();
  if (!token?.token) return { status: "fail", message: "Please login first" };

  const response = await fetch(`${CART_URL}/${productId}`, {
    method: "PUT",
    headers: { token: token.token, "Content-Type": "application/json" },
    body: JSON.stringify({ count }),
  });
  return response.json();
}

// Remove product from cart
export async function removeProductFromCart(productId: string) {
  const token = await getUserToken();
  if (!token?.token) return { status: "fail", message: "Please login first" };

  const response = await fetch(`${CART_URL}/${productId}`, {
    method: "DELETE",
    headers: { token: token.token, "Content-Type": "application/json" },
  });
  return response.json();
}

// Clear all cart items
export async function clearUserCart() {
  const token = await getUserToken();
  if (!token?.token) return { status: "fail", message: "Please login first" };

  const response = await fetch(CART_URL, {
    method: "DELETE",
    headers: { token: token.token, "Content-Type": "application/json" },
  });
  return response.json();
}
