import { NextApiRequest, NextApiResponse } from "next";
import { sampleProducts } from "@/data/sampleData";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req;

  switch (method) {
    case "GET":
      // Get all products with optional filtering
      const { category, brand, featured, search } = req.query;

      let filteredProducts = [...sampleProducts];

      if (category) {
        filteredProducts = filteredProducts.filter(
          (p) => p.category.toLowerCase() === (category as string).toLowerCase()
        );
      }

      if (brand) {
        filteredProducts = filteredProducts.filter(
          (p) => p.brand.toLowerCase() === (brand as string).toLowerCase()
        );
      }

      if (featured) {
        filteredProducts = filteredProducts.filter((p) => p.featured);
      }

      if (search) {
        const searchLower = (search as string).toLowerCase();
        filteredProducts = filteredProducts.filter(
          (p) =>
            p.name.toLowerCase().includes(searchLower) ||
            p.brand.toLowerCase().includes(searchLower) ||
            p.description.toLowerCase().includes(searchLower)
        );
      }

      res.status(200).json(filteredProducts);
      break;

    case "POST":
      // Create new product
      const newProduct = {
        id: `prod_${Date.now()}`,
        ...req.body,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      // In a real app, you would save to database
      res.status(201).json(newProduct);
      break;

    default:
      res.setHeader("Allow", ["GET", "POST"]);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}
