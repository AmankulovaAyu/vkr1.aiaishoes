
export enum UserRole {
  ADMIN = "admin",
  CLIENT = "client",
}

export enum OrderStatus {
  NEW = "new",
  PAYMENT_PENDING = "payment_pending",
  PAID = "paid",
  PROCESSING = "processing",
  SHIPPED = "shipped",
  DELIVERED = "delivered",
  CANCELLED = "cancelled",
  REFUNDED = "refunded",
}

export const statusLabels = {
  new: { label: "Новый", color: "#7BAE8A", bg: "#E8F4EC" },
  payment_pending: { label: "Ожидает оплаты", color: "#C4A74A", bg: "#FEF3E2" },
  paid: { label: "Оплачен", color: "#3A558A", bg: "#E8EEF8" },
  processing: { label: "В обработке", color: "#9A7020", bg: "#FEF3E2" },
  shipped: { label: "Отправлен", color: "#3A558A", bg: "#E8EEF8" },
  delivered: { label: "Доставлен", color: "#7BAE8A", bg: "#E8F4EC" },
  cancelled: { label: "Отменён", color: "#9A4040", bg: "#FAEAEA" },
  refunded: { label: "Возврат", color: "#6B5A8A", bg: "#F0EAF8" },
};