import { useState, useEffect } from "react";
import { Product, ProductFilter } from "@/types";
import { sampleProducts } from "@/data/sampleData";

export const useProducts = (filters?: ProductFilter) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 500));

        let filteredProducts = [...sampleProducts];

        if (filters) {
          if (filters.brands && filters.brands.length > 0) {
            filteredProducts = filteredProducts.filter((p) =>
              filters.brands!.includes(p.brand)
            );
          }

          if (filters.categories && filters.categories.length > 0) {
            filteredProducts = filteredProducts.filter((p) =>
              filters.categories!.includes(p.category)
            );
          }

          if (filters.minPrice !== undefined) {
            filteredProducts = filteredProducts.filter(
              (p) => p.price >= filters.minPrice!
            );
          }

          if (filters.maxPrice !== undefined) {
            filteredProducts = filteredProducts.filter(
              (p) => p.price <= filters.maxPrice!
            );
          }

          if (filters.search) {
            const searchLower = filters.search.toLowerCase();
            filteredProducts = filteredProducts.filter(
              (p) =>
                p.name.toLowerCase().includes(searchLower) ||
                p.brand.toLowerCase().includes(searchLower) ||
                p.description.toLowerCase().includes(searchLower)
            );
          }
        }

        setProducts(filteredProducts);
        setError(null);
      } catch (err) {
        setError("Failed to fetch products");
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [filters]);

  return { products, loading, error };
};

export const useProduct = (id: string) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 300));

        const foundProduct = sampleProducts.find((p) => p.id === id);

        if (foundProduct) {
          setProduct(foundProduct);
        } else {
          setError("Product not found");
        }

        setError(null);
      } catch (err) {
        setError("Failed to fetch product");
        console.error("Error fetching product:", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  return { product, loading, error };
};
