export type RentalType = "Daily" | "Weekly" | "Monthly";

export type EquipmentStatus = "pending" | "approved" | "rejected";

export type EquipmentAvailability = {
  stock: number;
  reserved: number;
  available: number;
};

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
  availability?: EquipmentAvailability;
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
};

export type FavoriteEquipment = Equipment & { favoritedAt: string };