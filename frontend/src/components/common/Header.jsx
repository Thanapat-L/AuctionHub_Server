// frontend/src/components/common/Header.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiSearch, FiHeart, FiShoppingCart, FiUser, FiMenu, FiX } from 'react-icons/fi';
import TopBanner from './TopBanner';

export default function Header() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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

              {/* Icons */}
              {/* <button 
                onClick={() => navigate('/wishlist')}
                className="relative hidden sm:block"
              >
                <FiHeart size={24} />
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  2
                </span>
              </button>

              <button 
                onClick={() => navigate('/cart')}
                className="relative"
              >
                <FiShoppingCart size={24} />
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  3
                </span>
              </button> */}

              <button 
                onClick={() => navigate('/profile')}
                className="hidden sm:block"
              >
                <FiUser size={24} />
              </button>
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

                {/* Mobile Only Links */}
                <Link 
                  to="/wishlist" 
                  className="hover:underline py-2 border-b flex items-center gap-2 sm:hidden"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <FiHeart size={20} />
                  <span>Wishlist (2)</span>
                </Link>
                <Link 
                  to="/profile" 
                  className="hover:underline py-2 flex items-center gap-2 sm:hidden"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <FiUser size={20} />
                  <span>Profile</span>
                </Link>
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
