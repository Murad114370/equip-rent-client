import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import SignUpClient from "@/components/auth/SignUpClient";

export const metadata: Metadata = {
  title: "Register | EquipRent",
  description:
    "Create your EquipRent account with your name, email, photo, and password.",
};

export default async function SignUpPage() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("equiprent_access_token")?.value;

  if (accessToken) {
    redirect("/dashboard");
  }

  return <SignUpClient />;
}