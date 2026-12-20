export type EquipmentStatusCount = {
  status: "pending" | "approved" | "rejected";
  count: number;
};

export type AdminAnalyticsData = {
  stats: {
    totalUsers: number;
    totalEquipment: number;
    totalBookings: number;
    pendingApprovals: number;
    completedRentals: number;
    totalRevenue: number;
  };
  monthly: { month: string; bookings: number; revenue: number }[];
  equipmentByStatus: EquipmentStatusCount[];
};

export type OwnerAnalyticsData = {
  stats: {
    totalEquipment: number;
    completedRentals: number;
    totalEarnings: number;
    thisMonthEarnings: number;
  };
  monthly: { month: string; earnings: number }[];
  equipmentByStatus: EquipmentStatusCount[];
};