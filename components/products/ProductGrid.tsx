import { useState, useEffect } from "react";
import { ProductFilter as FilterState } from "@/types";
import { formatCurrency } from "@/utils/formatCurrency";
import { categories, brands } from "@/data/categories";

interface ProductFilterProps {
  onFilterChange: (filters: FilterState) => void;
  priceRange: { min: number; max: number };
}

const ProductFilter: React.FC<ProductFilterProps> = ({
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

  const clearFilters = () => {
    setFilters({
      brands: [],
      minPrice: priceRange.min,
      maxPrice: priceRange.max,
      category: "",
    });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Filters</h3>
        <button
          onClick={clearFilters}
          className="text-primary-600 hover:text-primary-700 text-sm"
        >
          Clear All
        </button>
      </div>

      {/* Category Filter */}
      <div className="mb-6">
        <h4 className="font-medium mb-2">Category</h4>
        <select
          value={filters.category}
          onChange={(e) =>
            setFilters((prev) => ({ ...prev, category: e.target.value }))
          }
          className="w-full p-2 border border-gray-300 rounded focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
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
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {brands.map((brand) => (
            <label key={brand} className="flex items-center">
              <input
                type="checkbox"
                checked={filters.brands.includes(brand)}
                onChange={() => handleBrandChange(brand)}
                className="mr-2 text-primary-600 focus:ring-primary-500"
              />
              <span className="text-sm">{brand}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Filter */}
      <div className="mb-4">
        <h4 className="font-medium mb-2">Price Range</h4>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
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
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};

export default ProductFilter;
