import { useState, useMemo } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function ExploreProduct({ selectedCategory, onClearCategory }) {
  const allProducts = [
    { id: 1, name: "RC20-2346", price: 100, image: "/images/catfood.png", category: "HeadPhones" },
    { id: 2, name: "RC20-2384", price: 460, image: "/images/camera2.png", category: "Camera" },
    { id: 3, name: "RC20-1243", price: 700, image: "/images/laptop.png", category: "Computers" },
    { id: 4, name: "RC20-9876", price: 310, image: "/images/toycar.png", category: "Gaming" },
    { id: 5, name: "RC20-2314", price: 250, image: "/images/jacket.png", category: "Phones" },
    { id: 6, name: "RC20-8998", price: 270, image: "/images/smartwatch.png", category: "SmartWatch" },
    { id: 7, name: "RC20-9000", price: 320, image: "/images/headphones.png", category: "HeadPhones" },
    { id: 8, name: "RC20-2302", price: 280, image: "/images/bag.png", category: "Camera" },
    { id: 9, name: "RC20-7777", price: 490, image: "/images/controller.png", category: "Gaming" },
    { id: 10, name: "RC20-5566", price: 550, image: "/images/lens.png", category: "Camera" },
  ];

  // Filter logic
  const filteredProducts = useMemo(() => {
    if (!selectedCategory) return allProducts;
    return allProducts.filter(
      (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
    );
  }, [selectedCategory]);

  // Pagination logic
  const [page, setPage] = useState(0);
  const itemsPerPage = 5;
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage));

  const start = page * itemsPerPage;
  const visibleProducts = filteredProducts.slice(start, start + itemsPerPage);

  const nextPage = () => setPage((p) => (p + 1) % totalPages);
  const prevPage = () => setPage((p) => (p - 1 + totalPages) % totalPages);

  return (
    <section className="container mx-auto px-4 py-12">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-5 h-10 bg-primary rounded"></div>
      </div>

      <div className="flex items-end justify-between mb-8">
        <div className="flex items-center gap-4">
          <h2 className="text-4xl font-bold">
            Explore Our Product List{" "}
            {selectedCategory && (
              <span className="text-primary text-2xl ml-2">
                ({selectedCategory})
              </span>
            )}
          </h2>

          {selectedCategory && (
            <button
              onClick={onClearCategory}
              className="ml-3 text-sm px-4 py-1 bg-gray-100 hover:bg-gray-200 rounded-md text-gray-700 transition"
            >
              Clear Filter
            </button>
          )}
        </div>

        {/* Arrows */}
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

      {/* Product Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 transition-all duration-300">
        {visibleProducts.length > 0 ? (
          visibleProducts.map((p) => (
            <div
              key={p.id}
              className="p-4 border rounded-lg hover:shadow-md transition flex flex-col items-center text-center"
            >
              <img
                src={p.image}
                alt={p.name}
                className="w-32 h-32 object-cover mb-3 rounded"
              />
              <h3 className="font-semibold">{p.name}</h3>
              <p className="text-red-500 font-medium">${p.price}</p>
              <span className="text-sm text-gray-400 mt-1">{p.category}</span>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500 italic">
            No products found in this category.
          </p>
        )}
      </div>

      {/* View All Button */}
      {!selectedCategory && (
        <div className="flex justify-center mt-8">
          <button className="bg-primary text-white px-6 py-2 rounded hover:bg-red-600 transition">
            View All Products
          </button>
        </div>
      )}
    </section>
  );
}
