"use server";

import {
  ForgotPasswordEmailValues,
  OtpFormValues,
} from "@/lib/schemas/forgetPassword";
import { API_BASE_URL } from "@/lib/api";

// Send reset OTP
export async function forgotPassword(userEmail: ForgotPasswordEmailValues) {
  const response = await fetch(`${API_BASE_URL}/auth/forgotPasswords`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userEmail),
  });
  return response.json();
}

// Verify reset OTP
export async function verifyResetCode(userEmail: OtpFormValues) {
  const response = await fetch(`${API_BASE_URL}/auth/verifyResetCode`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userEmail),
  });
  return response.json();
}

// Set new user password
export async function resetPassword(userData: {
  email: string;
  newPassword: string;
}) {
  const response = await fetch(`${API_BASE_URL}/auth/resetPassword`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  return response.json();
}
