export type PaymentStatus = "paid" | "pending" | "failed" | "refunded";

export type BookingStatus =
  | "pending"
  | "confirmed"
  | "active"
  | "completed"
  | "cancelled"
  | "expired";

export type Rental = {
  id: string;
  equipmentId: string;
  equipmentName: string;
  equipmentImage?: string | null;
  startDate: string;
  endDate: string;
  quantity: number;
  totalAmount: number;
  paymentStatus: PaymentStatus;
  bookingStatus: BookingStatus;
  payable: boolean;
  holdExpiresAt?: string | null;
  createdAt: string;
};

export type Pagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

// Owner ও Admin-এর তালিকার জন্য
export type StaffRental = Rental & {
  days: number;
  customerName: string;
  customerEmail: string;
  contactNumber: string;
  deliveryAddress: string;
  notes: string;
  ownerName: string;
  ownerEmail: string;
  cancellable: boolean;
};