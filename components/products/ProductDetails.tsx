import { Product } from "@/types";
import { formatCurrency } from "@/utils/formatCurrency";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

interface ProductDetailsProps {
  product: Product;
}

const ProductDetails: React.FC<ProductDetailsProps> = ({ product }) => {
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
        {/* Product Images */}
        <div>
          <div className="mb-4">
            <img
              src={product.images[selectedImage]}
              alt={product.name}
              className="w-full h-96 object-cover rounded-lg"
            />
          </div>
          <div className="flex space-x-2 overflow-x-auto">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`flex-shrink-0 w-20 h-20 border-2 rounded-lg overflow-hidden ${
                  selectedImage === index
                    ? "border-primary-600"
                    : "border-gray-300"
                }`}
              >
                <img
                  src={image}
                  alt={`${product.name} ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {product.name}
          </h1>
          <p className="text-lg text-gray-600 mb-4">{product.brand}</p>

          <div className="mb-6">
            {product.originalPrice && product.originalPrice > product.price ? (
              <div className="flex items-center space-x-2">
                <span className="text-3xl font-bold text-primary-600">
                  {formatCurrency(product.price)}
                </span>
                <span className="text-xl text-gray-500 line-through">
                  {formatCurrency(product.originalPrice)}
                </span>
                <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-sm font-medium">
                  Save {formatCurrency(product.originalPrice - product.price)}
                </span>
              </div>
            ) : (
              <span className="text-3xl font-bold text-primary-600">
                {formatCurrency(product.price)}
              </span>
            )}
          </div>

          <div className="mb-6">
            <p className="text-gray-700 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="mb-6">
            <div className="flex items-center space-x-2 mb-4">
              <span className="font-medium">Quantity:</span>
              <div className="flex items-center border border-gray-300 rounded">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1 hover:bg-gray-100"
                >
                  -
                </button>
                <span className="px-4 py-1">{quantity}</span>
                <button
                  onClick={() =>
                    setQuantity(Math.min(product.stock, quantity + 1))
                  }
                  className="px-3 py-1 hover:bg-gray-100"
                >
                  +
                </button>
              </div>
              <span className="text-sm text-gray-500">
                {product.stock} available
              </span>
            </div>
          </div>

          <div className="flex space-x-4">
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-colors ${
                product.stock === 0
                  ? "bg-gray-400 cursor-not-allowed text-gray-200"
                  : "bg-primary-600 hover:bg-primary-700 text-white"
              }`}
            >
              {product.stock === 0 ? "Out of Stock" : `Add ${quantity} to Cart`}
            </button>
          </div>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h3 className="font-semibold mb-2">Delivery Information</h3>
            <p className="text-sm text-gray-600">
              • Cash on Delivery Available
              <br />
              • Free delivery on orders over Rs. 5,000
              <br />
              • Standard delivery: Rs. 200
              <br />• Delivery within 3-5 business days
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
