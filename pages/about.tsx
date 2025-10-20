const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-8">
            About PakStore
          </h1>

          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="prose max-w-none">
              <p className="text-lg text-gray-700 mb-6">
                Welcome to PakStore, your trusted online shopping destination in
                Pakistan. We are committed to providing you with a seamless
                shopping experience with quality products and reliable cash on
                delivery service.
              </p>

              <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
              <p className="text-gray-700 mb-6">
                To make online shopping accessible and convenient for everyone
                in Pakistan by offering a wide range of quality products with
                secure cash on delivery payment options.
              </p>

              <h2 className="text-2xl font-semibold mb-4">Why Choose Us?</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-primary-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-primary-700 mb-2">
                    Cash on Delivery
                  </h3>
                  <p className="text-primary-600">
                    Pay when you receive your order. No upfront payment
                    required.
                  </p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-green-700 mb-2">
                    Quality Products
                  </h3>
                  <p className="text-green-600">
                    Carefully selected products from trusted brands and
                    suppliers.
                  </p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-blue-700 mb-2">
                    Nationwide Delivery
                  </h3>
                  <p className="text-blue-600">
                    We deliver to all major cities across Pakistan.
                  </p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-purple-700 mb-2">
                    Customer Support
                  </h3>
                  <p className="text-purple-600">
                    Dedicated support team to assist you with your shopping
                    needs.
                  </p>
                </div>
              </div>

              <h2 className="text-2xl font-semibold mb-4">
                Contact Information
              </h2>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-700 mb-2">
                  <strong>Email:</strong> support@pakstore.com
                </p>
                <p className="text-gray-700 mb-2">
                  <strong>Phone:</strong> +92 300 1234567
                </p>
                <p className="text-gray-700 mb-2">
                  <strong>Address:</strong> Main Boulevard, Lahore, Pakistan
                </p>
                <p className="text-gray-700">
                  <strong>Business Hours:</strong> 9:00 AM - 6:00 PM (Monday -
                  Saturday)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
