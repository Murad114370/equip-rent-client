export type RentalType = "Daily" | "Weekly" | "Monthly";

export type EquipmentStatus = "pending" | "approved" | "rejected";

export type Equipment = {
  id: string;
  name: string;
  category: string;
  location: string;
  rentalPrice: number;
  rentalType: RentalType;
  availableQuantity: number;
  image?: string | null;
  status: EquipmentStatus;
};

export type EquipmentDetails = Equipment & {
  description: string;
  condition: string;
  brand: string;
  model: string;
  terms: string;
  owner: { name: string; email: string; image?: string | null };
  createdAt: string;
  updatedAt: string;
  // শুধু Details API দেয়; অন্য জায়গায় থাকে না
  availability?: { stock: number; reserved: number; available: number };
};

export type FavoriteEquipment = Equipment & { favoritedAt: string };