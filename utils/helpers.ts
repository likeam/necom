import { OrderStatus } from "@/types";

export const generateOrderNumber = (): string => {
  return `ORD-${Date.now()}`;
};

export const getOrderStatusColor = (status: OrderStatus): string => {
  const colors = {
    pending: "bg-yellow-100 text-yellow-800",
    confirmed: "bg-blue-100 text-blue-800",
    shipped: "bg-purple-100 text-purple-800",
    delivered: "bg-green-100 text-green-800",
    cancelled: "bg-red-100 text-red-800",
  };
  return colors[status];
};
