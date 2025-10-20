import Link from "next/link";

const OrderSuccessPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="text-6xl text-green-500 mb-4">✅</div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Order Placed Successfully!
            </h1>
            <p className="text-lg text-gray-600 mb-6">
              Thank you for your order. We have received your order and will
              process it shortly.
            </p>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <h2 className="font-semibold text-green-800 mb-2">
                What's Next?
              </h2>
              <ul className="text-green-700 text-sm text-left space-y-1">
                <li>• You will receive a confirmation call within 24 hours</li>
                <li>• Your order will be delivered in 3-5 business days</li>
                <li>
                  • Please keep the exact amount ready for cash on delivery
                </li>
                <li>• We will send you delivery updates via SMS</li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/products"
                className="bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
              >
                Continue Shopping
              </Link>
              <Link
                href="/"
                className="bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessPage;
