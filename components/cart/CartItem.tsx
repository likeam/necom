import { CartItem as CartItemType } from "@/types";
import { formatCurrency } from "@/utils/formatCurrency";
import { useCart } from "@/context/CartContext";

interface CartItemProps {
  item: CartItemType;
}

const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="flex items-center space-x-4 py-4 border-b border-gray-200">
      <img
        src={item.product.images[0]}
        alt={item.product.name}
        className="w-20 h-20 object-cover rounded-lg"
      />

      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-900">
          {item.product.name}
        </h3>
        <p className="text-gray-600">{item.product.brand}</p>
        <p className="text-primary-600 font-bold">
          {formatCurrency(item.product.price)}
        </p>
      </div>

      <div className="flex items-center space-x-3">
        <div className="flex items-center border border-gray-300 rounded-lg">
          <button
            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
            className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 transition-colors"
          >
            -
          </button>
          <span className="w-12 text-center font-medium">{item.quantity}</span>
          <button
            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
            disabled={item.quantity >= item.product.stock}
            className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            +
          </button>
        </div>

        <div className="text-right min-w-20">
          <p className="font-semibold text-gray-900">
            {formatCurrency(item.product.price * item.quantity)}
          </p>
        </div>

        <button
          onClick={() => removeFromCart(item.product.id)}
          className="text-red-600 hover:text-red-800 transition-colors p-2"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default CartItem;
