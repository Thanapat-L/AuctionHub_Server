// src/components/home/Categories.jsx
import { useState, useEffect } from 'react';
import { FiMonitor, FiWatch, FiCamera, FiMusic, FiCalendar, FiHeart, FiEye, FiX } from 'react-icons/fi';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

// Mock data generator - ใช้ข้อมูลเดียวกับ ComingUp และ ExploreProduct
const generateAllProducts = () => {
  const products = [];
  const productNames = ['Luxury Watch', 'Camera Pro', 'Teddy Bear', 'Action Figure', 'Vintage Item', 'Art Piece', 'Collectible Card', 'Antique Vase'];
  const statuses = ['active', 'sold', 'expired'];
  
  // สินค้าจาก Upcoming (60 ชิ้น)
  for (let i = 1; i <= 60; i++) {
    const categories = ['Electronics', 'Jewelry', 'Collectibles', 'Event tickets', 'Memorabilia'];
    products.push({
      id: `UP-${1000 + i}`,
      name: `${productNames[i % productNames.length]} ${i}`,
      startPrice: Math.floor(Math.random() * 1000) + 100,
      image: `https://picsum.photos/300/300?random=${i}`,
      timeLeft: Math.floor(Math.random() * 3600), // เวลาเหลือเป็นวินาที
      status: i <= 45 ? 'active' : statuses[Math.floor(Math.random() * 3)],
      views: Math.floor(Math.random() * 500) + 50,
      likes: Math.floor(Math.random() * 100) + 10,
      category: categories[Math.floor(Math.random() * categories.length)],
      source: 'upcoming'
    });
  }
  
  // สินค้าจาก Explore (50 ชิ้น)
  for (let i = 1; i <= 50; i++) {
    const categories = ['Electronics', 'Jewelry', 'Collectibles', 'Event tickets', 'Memorabilia'];
    products.push({
      id: `EX-${2000 + i}`,
      name: `${productNames[i % productNames.length]} ${i + 60}`,
      startPrice: Math.floor(Math.random() * 2000) + 200,
      image: `https://picsum.photos/300/300?random=${i + 100}`,
      timeLeft: Math.floor(Math.random() * 7200), // เวลาเหลือเป็นวินาที
      status: i <= 35 ? 'active' : statuses[Math.floor(Math.random() * 3)],
      views: Math.floor(Math.random() * 800) + 100,
      likes: Math.floor(Math.random() * 150) + 20,
      category: categories[Math.floor(Math.random() * categories.length)],
      source: 'explore'
    });
  }
  
  return products;
};

export default function Categories() {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  const categories = [
    { name: 'Electronics', icon: FiMonitor, id: 'electronics' },
    { name: 'Jewelry', icon: FiWatch, id: 'jewelry' },
    { name: 'Collectibles', icon: FiCamera, id: 'collectibles' },
    { name: 'Event tickets', icon: FiCalendar, id: 'event-tickets' },
    { name: 'Memorabilia', icon: FiMusic, id: 'memorabilia' },
  ];

  // สร้างข้อมูลสินค้าเมื่อ component mount
  useEffect(() => {
    const products = generateAllProducts();
    setAllProducts(products);
  }, []);

  // อัพเดตเวลาคงเหลือของแต่ละสินค้า
  useEffect(() => {
    const timer = setInterval(() => {
      setAllProducts(prevProducts => 
        prevProducts.map(product => ({
          ...product,
          timeLeft: Math.max(0, product.timeLeft - 1),
          status: product.timeLeft <= 1 && product.status === 'active' ? 'expired' : product.status
        }))
      );
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // กรองสินค้าตามหมวดหมู่ที่เลือก
  useEffect(() => {
    if (selectedCategory) {
      const filtered = allProducts
        .filter(product => product.category === selectedCategory)
        .sort((a, b) => {
          // กลุ่มที่ 1: สินค้าจาก Upcoming ที่มี countdown (เรียงตามเวลาน้อยไปมาก)
          const aIsUpcomingActive = a.source === 'upcoming' && a.status === 'active' && a.timeLeft > 0;
          const bIsUpcomingActive = b.source === 'upcoming' && b.status === 'active' && b.timeLeft > 0;
          
          if (aIsUpcomingActive && !bIsUpcomingActive) return -1;
          if (!aIsUpcomingActive && bIsUpcomingActive) return 1;
          
          // ถ้าทั้งคู่เป็น upcoming active ให้เรียงตามเวลาคงเหลือ
          if (aIsUpcomingActive && bIsUpcomingActive) {
            return a.timeLeft - b.timeLeft;
          }
          
          // กลุ่มที่ 2: สินค้าจาก Our Product List (explore)
          const aIsExplore = a.source === 'explore' && a.status === 'active';
          const bIsExplore = b.source === 'explore' && b.status === 'active';
          
          if (aIsExplore && !bIsExplore) return -1;
          if (!aIsExplore && bIsExplore) return 1;
          
          // กลุ่มที่ 3: สินค้าที่หมดเวลาหรือขายแล้ว
          return 0;
        });
      setFilteredProducts(filtered);
    }
  }, [selectedCategory, allProducts]);

  const handleCategoryClick = (categoryName) => {
    if (selectedCategory === categoryName) {
      // ถ้าคลิกหมวดเดิม ให้ปิด dropdown
      setSelectedCategory('');
      setShowDropdown(false);
    } else {
      // เลือกหมวดใหม่
      setSelectedCategory(categoryName);
      setShowDropdown(true);
    }
  };

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${String(hours).padStart(2, '0')}h ${String(minutes).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s`;
  };

  return (
    <section className="container mx-auto px-4 py-12 border-b">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-5 h-10 bg-primary rounded"></div>
        <h3 className="text-primary font-semibold">Categories</h3>
      </div>

      <div className="flex items-end justify-between mb-8">
        <h2 className="text-4xl font-bold">Browse By Category</h2>
        
        {/* Navigation Arrows */}
        <div className="flex gap-2">
          <button className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200">
            <FiChevronLeft size={20} />
          </button>
          <button className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200">
            <FiChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="categories-container">
        {categories.map((category) => {
          const Icon = category.icon;
          const isSelected = selectedCategory === category.name;
          return (
            <button
              key={category.name}
              onClick={() => handleCategoryClick(category.name)}
              className={`category-item ${isSelected ? 'selected' : ''}`}
            >
              <Icon size={48} className="category-icon" />
              <span className="category-name">{category.name}</span>
            </button>
          );
        })}
      </div>

      {/* Category Products Dropdown */}
      {showDropdown && selectedCategory && (
        <div className="category-dropdown">
          <div className="dropdown-header">
            <h3>{selectedCategory} Products ({filteredProducts.length} items)</h3>
            <button className="close-dropdown" onClick={() => setShowDropdown(false)}>
              <FiX size={20} />
            </button>
          </div>
          
          <div className="category-products-grid">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => {
                const isExpired = product.status === 'expired' || product.timeLeft <= 0;
                const isSold = product.status === 'sold';
                
                return (
                  <div key={product.id} className={`category-product-card ${isExpired ? 'expired' : ''} ${isSold ? 'sold' : ''}`}>
                    <div className="category-product-image-container">
                      <img src={product.image} alt={product.name} className="category-product-image" />
                      
                      {/* Status overlay */}
                      {isSold && <div className="status-overlay sold">SOLD</div>}
                      {isExpired && !isSold && <div className="status-overlay expired">EXPIRED</div>}
                      
                      {/* Source badge */}
                      <div className={`source-badge ${product.source}`}>
                        {product.source === 'upcoming' ? 'Upcoming' : 'Explore'}
                      </div>
                      
                      {/* Action buttons */}
                      <div className="category-product-actions">
                        <button className="category-action-btn">
                          <FiHeart size={14} />
                        </button>
                        <button className="category-action-btn">
                          <FiEye size={14} />
                        </button>
                      </div>

                      {/* Countdown for active products */}
                      {!isExpired && !isSold && product.timeLeft > 0 && (
                        <div className="category-product-countdown">
                          {formatTime(product.timeLeft)}
                        </div>
                      )}
                    </div>

                    <div className="category-product-info">
                      <h4 className="category-product-id">{product.id}</h4>
                      <p className="category-product-name">{product.name}</p>
                      <p className="category-product-price">Start at: ${product.startPrice}</p>
                      
                      {/* Product stats */}
                      <div className="category-product-stats">
                        <span className="category-stat">
                          <FiEye size={12} /> {product.views}
                        </span>
                        <span className="category-stat">
                          <FiHeart size={12} /> {product.likes}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="no-products">
                <p>No products found in {selectedCategory} category</p>
              </div>
            )}
          </div>
        </div>
      )}

      <style jsx>{`
        .categories-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 0;
          flex-wrap: wrap;
        }

        .category-item {
          flex: 1;
          min-width: 180px;
          max-width: 220px;
          padding: 2rem 1.5rem;
          border: 2px solid #e5e7eb;
          border-radius: 12px;
          background: white;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
        }

        .category-item:hover {
          background: #f3f4f6;
          border-color: #d1d5db;
          transform: translateY(-2px);
        }

        .category-item.selected {
          background: white;
          color: #1f2937;
          border-color: #6b7280;
          box-shadow: 0 12px 35px rgba(75, 85, 99, 0.3);
          transform: translateY(-3px);
        }

        .category-item.selected::before {
          content: '';
          position: absolute;
          top: -4px;
          left: -4px;
          right: -4px;
          bottom: -4px;
          background: rgba(75, 85, 99, 0.15);
          border-radius: 16px;
          z-index: -1;
        }

        .category-icon {
          transition: all 0.3s ease;
        }

        .category-item.selected .category-icon {
          transform: scale(1.05);
        }

        .category-name {
          font-weight: 600;
          font-size: 1rem;
          text-align: center;
          transition: all 0.3s ease;
        }

        /* Responsive */
        @media (max-width: 1200px) {
          .categories-container {
            justify-content: center;
            gap: 0;
          }
          
          .category-item {
            min-width: 160px;
            max-width: 200px;
          }
        }

        @media (max-width: 768px) {
          .categories-container {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
            gap: 0;
          }
          
          .category-item {
            min-width: 140px;
            max-width: none;
            padding: 1.5rem 1rem;
          }
          
          .category-name {
            font-size: 0.9rem;
          }
        }

        @media (max-width: 480px) {
          .categories-container {
            grid-template-columns: repeat(2, 1fr);
            gap: 0;
          }
          
          .category-item {
            min-width: auto;
            padding: 1.25rem 0.75rem;
          }
          
          .category-icon {
            width: 40px !important;
            height: 40px !important;
          }
          
          .category-name {
            font-size: 0.8rem;
          }
        }

        /* Category Dropdown Styles */
        .category-dropdown {
          margin-top: 2rem;
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
          border: 1px solid #e5e7eb;
          overflow: hidden;
        }

        .dropdown-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem 2rem;
          background: #f9fafb;
          border-bottom: 1px solid #e5e7eb;
        }

        .dropdown-header h3 {
          margin: 0;
          font-size: 1.25rem;
          font-weight: 700;
          color: #1f2937;
        }

        .close-dropdown {
          width: 36px;
          height: 36px;
          border: none;
          background: #e5e7eb;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: #6b7280;
          transition: all 0.2s;
        }

        .close-dropdown:hover {
          background: #d1d5db;
          color: #374151;
        }

        .category-products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 1.5rem;
          padding: 2rem;
          max-height: 60vh;
          overflow-y: auto;
        }

        .category-product-card {
          background: white;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          transition: all 0.3s;
          position: relative;
          border: 1px solid #f3f4f6;
        }

        .category-product-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
          border-color: #e5e7eb;
        }

        .category-product-card.expired {
          opacity: 0.7;
          filter: grayscale(0.3);
        }

        .category-product-card.sold {
          opacity: 0.8;
        }

        .category-product-image-container {
          position: relative;
          height: 150px;
          overflow: hidden;
        }

        .category-product-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .source-badge {
          position: absolute;
          top: 0.5rem;
          left: 0.5rem;
          padding: 0.25rem 0.75rem;
          border-radius: 4px;
          font-size: 0.75rem;
          font-weight: 600;
          color: white;
        }

        .source-badge.upcoming {
          background: rgba(239, 68, 68, 0.9);
        }

        .source-badge.explore {
          background: rgba(16, 185, 129, 0.9);
        }

        .category-product-actions {
          position: absolute;
          top: 0.5rem;
          right: 0.5rem;
          display: flex;
          gap: 0.25rem;
        }

        .category-action-btn {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.9);
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
        }

        .category-action-btn:hover {
          background: white;
          transform: scale(1.1);
        }

        .category-product-countdown {
          position: absolute;
          bottom: 0.5rem;
          left: 0.5rem;
          background: rgba(0, 0, 0, 0.8);
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: 4px;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .category-product-info {
          padding: 1rem;
        }

        .category-product-id {
          font-size: 0.75rem;
          color: #6b7280;
          margin: 0 0 0.25rem 0;
        }

        .category-product-name {
          font-size: 0.875rem;
          font-weight: 600;
          color: #1f2937;
          margin: 0 0 0.5rem 0;
          line-height: 1.3;
        }

        .category-product-price {
          font-size: 1rem;
          font-weight: 700;
          color: #ef4444;
          margin: 0 0 0.75rem 0;
        }

        .category-product-stats {
          display: flex;
          gap: 1rem;
        }

        .category-stat {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.75rem;
          color: #6b7280;
        }

        .no-products {
          grid-column: 1 / -1;
          text-align: center;
          padding: 3rem 2rem;
          color: #6b7280;
        }

        .no-products p {
          font-size: 1.1rem;
          margin: 0;
        }
      `}</style>
    </section>
  );
}