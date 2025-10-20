import { Order, Product } from "@/types";
import { formatCurrency } from "@/utils/formatCurrency";

interface StatsCardsProps {
  orders: Order[];
  products: Product[];
}

const StatsCards: React.FC<StatsCardsProps> = ({ orders, products }) => {
  const totalRevenue = orders
    .filter((order) => order.status === "delivered")
    .reduce((sum, order) => sum + order.total, 0);

  const pendingOrders = orders.filter(
    (order) => order.status === "pending"
  ).length;
  const lowStockProducts = products.filter(
    (product) => product.stock < 10
  ).length;
  const totalProducts = products.length;

  const stats = [
    {
      title: "Total Revenue",
      value: formatCurrency(totalRevenue),
      color: "text-green-600",
      icon: "💰",
    },
    {
      title: "Pending Orders",
      value: pendingOrders.toString(),
      color: "text-orange-600",
      icon: "📋",
    },
    {
      title: "Total Products",
      value: totalProducts.toString(),
      color: "text-blue-600",
      icon: "📦",
    },
    {
      title: "Low Stock Items",
      value: lowStockProducts.toString(),
      color: "text-red-600",
      icon: "⚠️",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">{stat.title}</p>
              <p className={`text-2xl font-bold ${stat.color} mt-2`}>
                {stat.value}
              </p>
            </div>
            <span className="text-3xl">{stat.icon}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
