import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/utils/formatCurrency";
import { SHIPPING_FEE, FREE_SHIPPING_THRESHOLD } from "@/utils/constants";

interface CartSummaryProps {
  onCheckout: () => void;
  isCheckingOut?: boolean;
}

const CartSummary: React.FC<CartSummaryProps> = ({
  onCheckout,
  isCheckingOut = false,
}) => {
  const { cart } = useCart();

  const shippingFee = cart.total >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = cart.total + shippingFee;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
      <h2 className="text-xl font-bold mb-4">Order Summary</h2>

      <div className="space-y-3 mb-6">
        <div className="flex justify-between">
          <span className="text-gray-600">Subtotal:</span>
          <span className="font-semibold">{formatCurrency(cart.total)}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-600">Shipping:</span>
          <span className="font-semibold">
            {shippingFee === 0 ? (
              <span className="text-green-600">Free</span>
            ) : (
              formatCurrency(shippingFee)
            )}
          </span>
        </div>

        {cart.total < FREE_SHIPPING_THRESHOLD && (
          <div className="text-sm text-green-600 bg-green-50 p-2 rounded">
            Add {formatCurrency(FREE_SHIPPING_THRESHOLD - cart.total)} more for
            free shipping!
          </div>
        )}

        <div className="border-t pt-3">
          <div className="flex justify-between text-lg font-bold">
            <span>Total:</span>
            <span className="text-primary-600">{formatCurrency(total)}</span>
          </div>
        </div>
      </div>

      <button
        onClick={onCheckout}
        disabled={cart.items.length === 0 || isCheckingOut}
        className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
          cart.items.length === 0 || isCheckingOut
            ? "bg-gray-400 cursor-not-allowed text-gray-200"
            : "bg-primary-600 hover:bg-primary-700 text-white"
        }`}
      >
        {isCheckingOut ? "Processing..." : "Proceed to Checkout"}
      </button>

      <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-sm text-yellow-800 text-center">
          <strong>Cash on Delivery Only</strong>
          <br />
          Pay when you receive your order
        </p>
      </div>
    </div>
  );
};

export default CartSummary;
