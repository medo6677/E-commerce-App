"use server";

import { getUserToken } from "@/lib/getUserToken";
import { API_BASE_URL } from "@/lib/api";

export async function addAdress(formdata: any) {
  const token = await getUserToken();
  if (!token?.token) return { status: "fail", message: "Please login first" };

  const response = await fetch(`${API_BASE_URL}/addresses`, {
    method: "POST",
    headers: { token: token.token, "Content-Type": "application/json" },
    body: JSON.stringify(formdata),
  });
  return response.json();
}

export async function getLoggedUserAddresses() {
  const token = await getUserToken();
  if (!token?.token) return { status: "fail", message: "Please login first" };

  const response = await fetch(`${API_BASE_URL}/addresses`, {
    method: "GET",
    headers: { token: token.token, "Content-Type": "application/json" },
  });
  return response.json();
}

export async function removeAdress(adressId: string) {
  const token = await getUserToken();
  if (!token?.token) return { status: "fail", message: "Please login first" };

  const response = await fetch(`${API_BASE_URL}/addresses/${adressId}`, {
    method: "DELETE",
    headers: { token: token.token, "Content-Type": "application/json" },
  });
  return response.json();
}

export async function updateLoggedUserPassword(formdata: any) {
  const token = await getUserToken();
  if (!token?.token) return { status: "fail", message: "Please login first" };

  const response = await fetch(`${API_BASE_URL}/users/changeMyPassword`, {
    method: "PUT",
    headers: { token: token.token, "Content-Type": "application/json" },
    body: JSON.stringify(formdata),
  });
  return response.json();
}

export async function updateLoggedUserData(formdata: any) {
  const token = await getUserToken();
  if (!token?.token) return { status: "fail", message: "Please login first" };

  const response = await fetch(`${API_BASE_URL}/users/updateMe/`, {
    method: "PUT",
    headers: { token: token.token, "Content-Type": "application/json" },
    body: JSON.stringify(formdata),
  });
  return response.json();
}
