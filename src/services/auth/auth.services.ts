"use server";

import { API_BASE_URL } from "@/lib/api";
import { LoginSchemaType, SignUpSchemaType } from "@/lib/schemas/auth.schema";

// Login with credentials
export async function loginUser(userData: LoginSchemaType) {
  const response = await fetch(`${API_BASE_URL}/auth/signin`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  const data = await response.json();
  return data;
}

// Create new user account
export async function registerUser(userData: SignUpSchemaType) {
  const response = await fetch(`${API_BASE_URL}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  const data = await response.json();
  return data;
}
