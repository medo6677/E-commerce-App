"use server";

import { getUserToken } from "@/lib/getUserToken";
import { ShippingAddressValues } from "@/lib/schemas/checkout.schema";
import { API_BASE_URL, API_BASE_URL_V2 } from "@/lib/api";

const APP_URL =
  process.env.NEXTAUTH_URL ||
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

// Create online payment session
export async function onlinePayment(
  cartId: string,
  formdata: ShippingAddressValues,
) {
  const token = await getUserToken();
  if (!token?.token) return { status: "fail", message: "Please login first" };

  const response = await fetch(
    `${API_BASE_URL}/orders/checkout-session/${cartId}?url=${APP_URL}`,
    {
      method: "POST",
      headers: { token: token.token, "Content-Type": "application/json" },
      body: JSON.stringify({ shippingAddress: formdata }),
    },
  );
  return response.json();
}

// Create cash-on-delivery order
export async function cashPayment(
  cartId: string,
  formdata: ShippingAddressValues,
) {
  const token = await getUserToken();
  if (!token?.token) return { status: "fail", message: "Please login first" };

  const response = await fetch(`${API_BASE_URL_V2}/orders/${cartId}`, {
    method: "POST",
    headers: { token: token.token, "Content-Type": "application/json" },
    body: JSON.stringify({ shippingAddress: formdata }),
  });
  return response.json();
}
