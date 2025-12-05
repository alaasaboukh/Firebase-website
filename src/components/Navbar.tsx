"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();

  return (
    <nav className="bg-gray-100 shadow-md py-4 px-6 mb-6">
      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* Logo */}
        <Link href="/" className="text-xl font-bold text-gray-900">
          My Store
        </Link>

        {/* Links */}
        <div className="flex items-center gap-6">
          <Link
            href="/cart"
            className="relative text-gray-800 font-medium hover:text-blue-600 transition duration-300"
          >
            السلة
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-600 text-white text-sm w-5 h-5 flex items-center justify-center rounded-full">
                {cart.length}
              </span>
            )}
          </Link>

          <Link
            href="/login"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300"
          >
            تسجيل الدخول
          </Link>
        </div>

      </div>
    </nav>
  );
}
