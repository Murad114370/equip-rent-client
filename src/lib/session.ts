import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { normalizeRole, type Role } from "@/lib/roles";

export async function getSessionOrRedirect() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/signin");

  const user = session.user as typeof session.user & { role?: string };
  return { ...session, user: { ...user, role: normalizeRole(user.role) } };
}

// প্রতিটা role-specific পেজে ব্যবহার করবেন
export async function requireRole(allowed: Role[]) {
  const session = await getSessionOrRedirect();
  if (!allowed.includes(session.user.role)) redirect("/dashboard");
  return session;
}