"use server";

import { getUserId } from "./getUserId";
import { API_BASE_URL } from "@/lib/api";

export async function getUserOrders() {
  const userId = await getUserId();
  const response = await fetch(`${API_BASE_URL}/orders/user/${userId}`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });
  return response.json();
}
