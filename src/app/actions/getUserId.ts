"use server"

import { getUserToken } from "@/lib/getUserToken";

export async function getUserId() {
  const token = await getUserToken();
  if (!token?.token) return null;

  const payload = JSON.parse(
    Buffer.from(token.token.split(".")[1], "base64").toString(),
  );
  const userId = payload.id;
  return userId;
}
