// src/components/home/Categories.jsx
import { FiMonitor, FiSmartphone, FiWatch, FiCamera, FiHeadphones, FiCpu } from 'react-icons/fi';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

export default function Categories() {
  const categories = [
    { name: 'Phones', icon: FiSmartphone },
    { name: 'Computers', icon: FiMonitor },
    { name: 'SmartWatch', icon: FiWatch },
    { name: 'Camera', icon: FiCamera, active: true },
    { name: 'HeadPhones', icon: FiHeadphones },
    { name: 'Gaming', icon: FiCpu },
  ];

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
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <button
              key={category.name}
              className={`p-6 border-2 rounded-lg flex flex-col items-center justify-center gap-4 hover:bg-primary hover:text-white hover:border-primary transition-colors group ${
                category.active ? 'bg-primary text-white border-primary' : 'border-gray-200'
              }`}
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