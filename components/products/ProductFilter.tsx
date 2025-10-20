import { useState, useEffect } from "react";
import { FilterState } from "../types";
import { formatCurrency } from "../utils/formatCurrency";

interface ProductFilterProps {
  brands: string[];
  categories: string[];
  onFilterChange: (filters: FilterState) => void;
  priceRange: { min: number; max: number };
}

const ProductFilter: React.FC<ProductFilterProps> = ({
  brands,
  categories,
  onFilterChange,
  priceRange,
}) => {
  const [filters, setFilters] = useState<FilterState>({
    brands: [],
    minPrice: priceRange.min,
    maxPrice: priceRange.max,
    category: "",
  });

  useEffect(() => {
    onFilterChange(filters);
  }, [filters, onFilterChange]);

  const handleBrandChange = (brand: string) => {
    setFilters((prev) => ({
      ...prev,
      brands: prev.brands.includes(brand)
        ? prev.brands.filter((b) => b !== brand)
        : [...prev.brands, brand],
    }));
  };

  const handlePriceChange = (min: number, max: number) => {
    setFilters((prev) => ({
      ...prev,
      minPrice: min,
      maxPrice: max,
    }));
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-4">Filters</h3>

      {/* Category Filter */}
      <div className="mb-6">
        <h4 className="font-medium mb-2">Category</h4>
        <select
          value={filters.category}
          onChange={(e) =>
            setFilters((prev) => ({ ...prev, category: e.target.value }))
          }
          className="w-full p-2 border border-gray-300 rounded"
        >
          <option value="">All Categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      {/* Brand Filter */}
      <div className="mb-6">
        <h4 className="font-medium mb-2">Brands</h4>
        <div className="space-y-2">
          {brands.map((brand) => (
            <label key={brand} className="flex items-center">
              <input
                type="checkbox"
                checked={filters.brands.includes(brand)}
                onChange={() => handleBrandChange(brand)}
                className="mr-2"
              />
              {brand}
            </label>
          ))}
        </div>
      </div>

      {/* Price Filter */}
      <div className="mb-4">
        <h4 className="font-medium mb-2">Price Range</h4>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span>{formatCurrency(filters.minPrice)}</span>
            <span>{formatCurrency(filters.maxPrice)}</span>
          </div>
          <input
            type="range"
            min={priceRange.min}
            max={priceRange.max}
            value={filters.maxPrice}
            onChange={(e) =>
              handlePriceChange(filters.minPrice, parseInt(e.target.value))
            }
            className="w-full"
          />
        </div>
      </div>

      <button
        onClick={() =>
          setFilters({
            brands: [],
            minPrice: priceRange.min,
            maxPrice: priceRange.max,
            category: "",
          })
        }
        className="w-full bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300"
      >
        Clear Filters
      </button>
    </div>
  );
};

export default ProductFilter;
