import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import SignInClient from "@/components/auth/SignInClient";

export const metadata: Metadata = {
  title: "Login | EquipRent",
  description:
    "Sign in to EquipRent using email and password or Google to manage your equipment rentals.",
};

export default async function SignInPage() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("equiprent_access_token")?.value;

  if (accessToken) {
    redirect("/dashboard");
  }

  return <SignInClient />;
}