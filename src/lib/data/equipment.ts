import type { Equipment } from "@/types/equipment";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getFeaturedEquipment(): Promise<Equipment[]> {
  if (!API_URL) {
    console.error("NEXT_PUBLIC_API_URL is not set");
    return [];
  }

  try {
    const res = await fetch(`${API_URL}/api/equipment/featured`, {
      // ৬০ সেকেন্ড cache: Admin approve করলে অল্প সময়েই Home-এ আসবে
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      throw new Error(`Request failed with status ${res.status}`);
    }

    const json = await res.json();
    return (json.data ?? []) as Equipment[];
  } catch (error) {
    // API বন্ধ থাকলেও Home পেজ যেন না ভাঙে
    console.error("Failed to load featured equipment:", error);
    return [];
  }
}