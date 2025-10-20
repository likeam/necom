import { useState, useEffect } from "react";
import { Order, OrderCreate, OrderUpdate } from "@/types/order";
import { sampleOrders } from "@/data/sampleData";

export const useOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 500));

        setOrders(sampleOrders);
        setError(null);
      } catch (err) {
        setError("Failed to fetch orders");
        console.error("Error fetching orders:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const createOrder = async (orderData: OrderCreate): Promise<Order> => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      const newOrder: Order = {
        id: `ord_${Date.now()}`,
        orderNumber: `ORD-${Date.now()}`,
        ...orderData,
        subtotal: orderData.items.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        ),
        shippingFee: 200,
        total:
          orderData.items.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
          ) + 200,
        status: "pending",
        paymentStatus: "pending",
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      setOrders((prev) => [newOrder, ...prev]);
      return newOrder;
    } catch (err) {
      throw new Error("Failed to create order");
    }
  };

  const updateOrder = async (
    orderId: string,
    updates: OrderUpdate
  ): Promise<void> => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 300));

      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId
            ? { ...order, ...updates, updatedAt: new Date() }
            : order
        )
      );
    } catch (err) {
      throw new Error("Failed to update order");
    }
  };

  return { orders, loading, error, createOrder, updateOrder };
};

export const useOrder = (id: string) => {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 300));

        const foundOrder = sampleOrders.find((o) => o.id === id);

        if (foundOrder) {
          setOrder(foundOrder);
        } else {
          setError("Order not found");
        }

        setError(null);
      } catch (err) {
        setError("Failed to fetch order");
        console.error("Error fetching order:", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchOrder();
    }
  }, [id]);

  return { order, loading, error };
};
