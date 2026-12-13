export type Role = "customer" | "owner" | "admin";

export const normalizeRole = (role?: string | null): Role => {
  const r = (role || "customer").toLowerCase();
  return r === "owner" || r === "admin" ? r : "customer";
};