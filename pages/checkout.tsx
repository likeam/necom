import { useState } from "react";
import { useRouter } from "next/router";
import { useCart } from "@/context/CartContext";
import { useApp } from "@/context/AppContext";
import { CustomerInfo } from "@/types";
import CartSummary from "@/components/cart/CartSummary";
import CheckoutForm from "@/components/cart/CheckoutForm";
import { generateOrderNumber } from "@/utils/helpers";

const CheckoutPage = () => {
  const { cart, clearCart } = useCart();
  const { showNotification } = useApp();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleOrderSubmit = async (customerInfo: CustomerInfo) => {
    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Create order object
      const order = {
        customer: customerInfo,
        items: cart.items.map((item) => ({
          productId: item.product.id,
          productName: item.product.name,
          productImage: item.product.images[0],
          price: item.product.price,
          quantity: item.quantity,
        })),
        paymentMethod: "cash_on_delivery" as const,
      };

      // Here you would typically send the order to your backend
      console.log("Order submitted:", order);

      // Show success message
      showNotification(
        "Order placed successfully! We will contact you soon.",
        "success"
      );

      // Clear cart and redirect
      clearCart();
      router.push("/order-success");
    } catch (error) {
      showNotification("Failed to place order. Please try again.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold mb-8">Checkout</h1>
          <p className="text-xl text-gray-600 mb-8">Your cart is empty</p>
          <button
            onClick={() => router.push("/products")}
            className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Checkout Form */}
          <div className="lg:w-2/3">
            <CheckoutForm
              onSubmit={handleOrderSubmit}
              isSubmitting={isSubmitting}
            />
          </div>

          {/* Order Summary */}
          <div className="lg:w-1/3">
            <CartSummary onCheckout={() => {}} isCheckingOut={isSubmitting} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
