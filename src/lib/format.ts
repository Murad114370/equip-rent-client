export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  });

export const formatCurrency = (amount: number) =>
  `৳${new Intl.NumberFormat("en-IN").format(amount)}`;