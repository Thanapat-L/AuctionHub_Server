import {
  FiMonitor,
  FiSmartphone,
  FiWatch,
  FiCamera,
  FiHeadphones,
  FiCpu,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import { useState } from "react";

export default function Categories({ onCategoryClick }) {
  const categories = [
    { name: "Phones", icon: FiSmartphone },
    { name: "Computers", icon: FiMonitor },
    { name: "SmartWatch", icon: FiWatch },
    { name: "Camera", icon: FiCamera },
    { name: "HeadPhones", icon: FiHeadphones },
    { name: "Gaming", icon: FiCpu },
    { name: "Shoes", icon: FiMonitor },
    { name: "Accessories", icon: FiHeadphones },
    { name: "Smart Home", icon: FiWatch },
    { name: "Audio", icon: FiHeadphones },
  ];

  // Pagination logic
  const [page, setPage] = useState(0);
  const itemsPerPage = 6;
  const totalPages = Math.max(1, Math.ceil(categories.length / itemsPerPage));

  const start = page * itemsPerPage;
  const visibleCategories = categories.slice(start, start + itemsPerPage);

  const nextPage = () => setPage((p) => (p + 1) % totalPages);
  const prevPage = () => setPage((p) => (p - 1 + totalPages) % totalPages);

  return (
    <section className="container mx-auto px-4 py-12 border-b">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-5 h-10 bg-primary rounded"></div>
      </div>

      <div className="flex items-end justify-between mb-8">
        <h2 className="text-4xl font-bold">Browse By Category</h2>

        {/* Navigation Arrows */}
        <div className="flex gap-2">
          <button
            onClick={prevPage}
            className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition"
          >
            <FiChevronLeft size={20} />
          </button>
          <button
            onClick={nextPage}
            className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition"
          >
            <FiChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 transition-all duration-300">
        {visibleCategories.map((category, idx) => {
          const Icon = category.icon;
          return (
            <button
              key={idx}
              onClick={() => onCategoryClick?.(category.name)}
              className="p-6 border-2 rounded-lg flex flex-col items-center justify-center gap-4 
                         hover:bg-primary hover:text-white hover:border-primary 
                         transition-colors shadow-sm hover:shadow-md"
            >
              <Icon size={48} />
              <span className="font-medium">{category.name}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
