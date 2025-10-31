// frontend/src/components/common/Header.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiHeart, FiShoppingCart, FiUser, FiMenu, FiX, FiChevronDown } from 'react-icons/fi';
import TopBanner from './TopBanner';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  return (
    <>
      <TopBanner />
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo & Hamburger Menu */}
            <div className="flex items-center gap-4">
              <Link to="/" onClick={() => setIsMenuOpen(false)}>
                <h1 className="text-2xl font-bold cursor-pointer hover:opacity-80">
                  1min-Auction
                </h1>
              </Link>

              {/* Hamburger Menu Button */}
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden"
              >
                {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
              </button>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex gap-8">
              <Link to="/" className="hover:underline">Home</Link>
              <Link to="/contact" className="hover:underline">Contact</Link>
              <Link to="/about" className="hover:underline">About</Link>
              <Link to="/signup" className="hover:underline">Sign Up</Link>
            </nav>

            {/* Search & Icons */}
            <div className="flex items-center gap-4">
              {/* Desktop Search Bar */}
              <div className="hidden lg:flex items-center bg-gray-100 px-4 py-2 rounded">
                <input
                  type="text"
                  placeholder="What are you looking for?"
                  className="bg-transparent outline-none w-64"
                />
                <FiSearch className="text-gray-600" />
              </div>

              {/* Profile Dropdown */}
              <div className="relative hidden sm:block">
                <button 
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  className="flex items-center gap-2 hover:opacity-80 cursor-pointer transition-opacity"
                >
                  <FiUser size={24} />
                  <FiChevronDown size={16} />
                </button>

                {/* Dropdown Menu */}
                {isProfileDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg py-2 z-50">
                    <Link
                      to="/profile/buyer"
                      className="block px-4 py-2 hover:bg-gray-100 text-gray-800"
                      onClick={() => setIsProfileDropdownOpen(false)}
                    >
                      Profile Buyer
                    </Link>
                    <Link
                      to="/profile/seller"
                      className="block px-4 py-2 hover:bg-gray-100 text-gray-800"
                      onClick={() => setIsProfileDropdownOpen(false)}
                    >
                      Profile Seller
                    </Link>
                    <Link
                      to="/profile/admin"
                      className="block px-4 py-2 hover:bg-gray-100 text-gray-800"
                      onClick={() => setIsProfileDropdownOpen(false)}
                    >
                      Profile Admin
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t pt-4">
              {/* Mobile Search */}
              <div className="flex items-center bg-gray-100 px-4 py-2 rounded mb-4">
                <input
                  type="text"
                  placeholder="What are you looking for?"
                  className="bg-transparent outline-none w-full"
                />
                <FiSearch className="text-gray-600" />
              </div>

              {/* Mobile Navigation */}
              <nav className="flex flex-col gap-4">
                <Link 
                  to="/" 
                  className="hover:underline py-2 border-b"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Home
                </Link>
                <Link 
                  to="/contact" 
                  className="hover:underline py-2 border-b"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Contact
                </Link>
                <Link 
                  to="/about" 
                  className="hover:underline py-2 border-b"
                  onClick={() => setIsMenuOpen(false)}
                >
                  About
                </Link>
                <Link 
                  to="/signup" 
                  className="hover:underline py-2 border-b"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Sign Up
                </Link>

                {/* Mobile Profile Links */}
                <div className="sm:hidden">
                  <p className="font-semibold py-2 text-gray-600">Profile</p>
                  <Link 
                    to="/profile/buyer" 
                    className="hover:underline py-2 pl-4 flex items-center gap-2 border-b"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <FiUser size={20} />
                    <span>Profile Buyer</span>
                  </Link>
                  <Link 
                    to="/profile/seller" 
                    className="hover:underline py-2 pl-4 flex items-center gap-2 border-b"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <FiUser size={20} />
                    <span>Profile Seller</span>
                  </Link>
                  <Link 
                    to="/profile/admin" 
                    className="hover:underline py-2 pl-4 flex items-center gap-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <FiUser size={20} />
                    <span>Profile Admin</span>
                  </Link>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  );
}