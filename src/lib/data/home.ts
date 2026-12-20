const API_URL = process.env.NEXT_PUBLIC_API_URL;

export type CategoryCount = { name: string; count: number };

export type TrustedOwner = {
  name: string;
  image?: string | null;
  listings: number;
  categoryCount: number;
};

// API বন্ধ থাকলেও Home পেজ যেন না ভাঙে
async function getList<T>(path: string): Promise<T[]> {
  if (!API_URL) return [];

  try {
    const res = await fetch(`${API_URL}${path}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error(`Request failed with status ${res.status}`);

    const json = await res.json();
    return (json.data ?? []) as T[];
  } catch (error) {
    console.error(`Failed to load ${path}:`, error);
    return [];
  }
}

export const getCategoryCounts = () =>
  getList<CategoryCount>("/api/equipment/categories");

export const getTrustedOwners = () =>
  getList<TrustedOwner>("/api/equipment/owners");