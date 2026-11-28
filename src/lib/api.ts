/**
 * Centralised API base URLs — read from environment variables.
 * All server-side services and actions should import from here.
 */
export const API_BASE_URL = process.env.API_BASE_URL as string;
export const API_BASE_URL_V2 = process.env.API_BASE_URL_V2 as string;
