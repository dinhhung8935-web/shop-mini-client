import { api } from "./api";
import type { Order, OrderInput } from "../types/api";

export async function createOrder(input: OrderInput): Promise<Order> {
  const res = await api.post<Order>("/orders", input);
  return res.data;
}
export async function getOrderById(id: number): Promise<Order> {
  const res = await api.get<Order>(`/orders/${id}`);
  return res.data;
}
export type OrderSummary = { id: number; total: number; status: string; createdAt: string };
export async function getMyOrders(): Promise<OrderSummary[]> {
  const res = await api.get<OrderSummary[]>("/orders/my");
  return res.data;
}

export async function getAllOrders(): Promise<any[]> {
  const res = await api.get("/orders");
  return res.data;
}

export async function updateOrderStatus(id: number, status: string): Promise<any> {
  const res = await api.patch(`/orders/${id}/status`, { status });
  return res.data;
}