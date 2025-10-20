import { GetStaticProps } from "next";
import { Product } from "@/types";
import ProductGrid from "@/components/products/ProductGrid";
import { sampleProducts } from "@/data/sampleData";

interface HomeProps {
  featuredProducts: Product[];
}

const Home: React.FC<HomeProps> = ({ featuredProducts }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-primary-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Welcome to PakStore
          </h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Your trusted online shopping destination in Pakistan. Quality
            products with cash on delivery.
          </p>
          <a
            href="/products"
            className="inline-block bg-white text-primary-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Shop Now
          </a>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Featured Products
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our handpicked selection of premium products
            </p>
          </div>
          <ProductGrid products={featuredProducts} />

          <div className="text-center mt-12">
            <a
              href="/products"
              className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-primary-700 transition-colors"
            >
              View All Products
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">🚚</div>
              <h3 className="text-xl font-semibold mb-2">Cash on Delivery</h3>
              <p className="text-gray-600">
                Pay when you receive your order. No upfront payment required.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">📦</div>
              <h3 className="text-xl font-semibold mb-2">Free Shipping</h3>
              <p className="text-gray-600">
                Free delivery on orders over Rs. 5,000 across Pakistan.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">⭐</div>
              <h3 className="text-xl font-semibold mb-2">Quality Products</h3>
              <p className="text-gray-600">
                Carefully selected products from trusted brands and suppliers.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export const getStaticProps: GetStaticProps = async () => {
  const featuredProducts = sampleProducts
    .filter((product) => product.featured)
    .slice(0, 8);

  return {
    props: {
      featuredProducts,
    },
  };
};

export default Home;
