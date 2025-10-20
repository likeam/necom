import { NextApiRequest, NextApiResponse } from "next";
import { sampleOrders } from "@/data/sampleData";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req;
  const { id } = req.query;

  const order = sampleOrders.find((o) => o.id === id);

  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  switch (method) {
    case "GET":
      res.status(200).json(order);
      break;

    case "PUT":
      // Update order
      const updatedOrder = {
        ...order,
        ...req.body,
        updatedAt: new Date(),
      };
      // In a real app, you would update in database
      res.status(200).json(updatedOrder);
      break;

    default:
      res.setHeader("Allow", ["GET", "PUT"]);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}
