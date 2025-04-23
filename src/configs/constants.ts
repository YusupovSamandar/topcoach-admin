export const ENVIRONMENT = "prod" as "dev" | "prod";
export const BASE_URL =
  ENVIRONMENT === "dev" ? "http://localhost/api" : "https://topcoach.uz/api";
//"http://localhost:3000/api";
