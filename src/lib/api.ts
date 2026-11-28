/**
 * Centralised API base URLs — read from environment variables with safe fallbacks.
 * All server-side services and actions should import from here.
 */
export const API_BASE_URL =
  process.env.API_BASE_URL || "https://ecommerce.routemisr.com/api/v1";
export const API_BASE_URL_V2 =
  process.env.API_BASE_URL_V2 || "https://ecommerce.routemisr.com/api/v2";
