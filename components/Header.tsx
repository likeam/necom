import Link from "next/link";
import { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link href="/">
            <span className="text-2xl font-bold text-green-600 cursor-pointer">
              PakStore
            </span>
          </Link>

          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-700 hover:text-green-600">
              Home
            </Link>
            <Link
              href="/products"
              className="text-gray-700 hover:text-green-600"
            >
              Products
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-green-600">
              About
            </Link>
            <Link
              href="/contact"
              className="text-gray-700 hover:text-green-600"
            >
              Contact
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <Link href="/cart">
              <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
                Cart
              </button>
            </Link>
            <Link href="/admin">
              <button className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700">
                Admin
              </button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
