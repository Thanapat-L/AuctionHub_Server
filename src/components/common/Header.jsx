// src/components/common/Header.jsx
import { FiSearch, FiHeart, FiShoppingCart, FiUser } from 'react-icons/fi';

export default function Header() {
  return (
    <>
      {/* Top Banner */}
      <div className="bg-black text-white text-center py-3 text-sm">
        Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!{' '}
        <button className="underline font-semibold ml-2">ShopNow</button>
      </div>

      {/* Main Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <h1 className="text-2xl font-bold">Exclusive</h1>

            {/* Navigation */}
            <nav className="hidden md:flex gap-8">
              <a href="/" className="hover:underline">Home</a>
              <a href="/contact" className="hover:underline">Contact</a>
              <a href="/about" className="hover:underline">About</a>
              <a href="/signup" className="hover:underline">Sign Up</a>
            </nav>

            {/* Search & Icons */}
            <div className="flex items-center gap-4">
              {/* Search Bar */}
              <div className="hidden md:flex items-center bg-gray-100 px-4 py-2 rounded">
                <input
                  type="text"
                  placeholder="What are you looking for?"
                  className="bg-transparent outline-none w-64"
                />
                <FiSearch className="text-gray-600" />
              </div>

              {/* Icons */}
              <button className="relative">
                <FiHeart size={24} />
                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  2
                </span>
              </button>
              <button className="relative">
                <FiShoppingCart size={24} />
                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  3
                </span>
              </button>
              <button>
                <FiUser size={24} />
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}