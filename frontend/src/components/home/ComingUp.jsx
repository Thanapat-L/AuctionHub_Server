import { useState, useEffect } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function ComingUp() {
  const [countdown, setCountdown] = useState(3 * 24 * 3600 + 23 * 3600 + 19 * 60 + 56); // example starting value
  const [page, setPage] = useState(0);
  const itemsPerPage = 5;

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Break into parts for better UI layout
  const getTimeParts = (s) => {
    const d = Math.floor(s / (3600 * 24));
    const h = Math.floor((s % (3600 * 24)) / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return { d, h, m, sec };
  };

  const time = getTimeParts(countdown);

  const upcoming = [
    { id: 1, name: "RL-4768", price: "$120", image: "/watch.jpg" },
    { id: 2, name: "LX20-1025", price: "$900", image: "/camera.jpg" },
    { id: 3, name: "PM-3412", price: "$370", image: "/doll.jpg" },
    { id: 4, name: "PM-3482", price: "$375", image: "/toy1.jpg" },
    { id: 5, name: "PM-3483", price: "$375", image: "/toy2.jpg" },
    { id: 6, name: "PM-3490", price: "$400", image: "/toy3.jpg" },
    { id: 7, name: "PM-3491", price: "$420", image: "/toy4.jpg" },
    { id: 8, name: "PM-3492", price: "$440", image: "/toy5.jpg" },
  ];

  const totalPages = Math.ceil(upcoming.length / itemsPerPage);
  const start = page * itemsPerPage;
  const visibleProducts = upcoming.slice(start, start + itemsPerPage);

  const nextPage = () => setPage((p) => (p + 1 < totalPages ? p + 1 : 0));
  const prevPage = () => setPage((p) => (p - 1 >= 0 ? p - 1 : totalPages - 1));

  return (
    <section className="container mx-auto px-4 py-12 border-b">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-5 h-10 bg-primary rounded"></div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
        {/* Left side: title + timer */}
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <h2 className="text-4xl font-bold">Upcoming products</h2>

          {/* Timer (inline beside title) */}
          <div className="flex items-center gap-3">
            {[
              { label: "Days", value: time.d },
              { label: "Hours", value: time.h },
              { label: "Minutes", value: time.m },
              { label: "Seconds", value: time.sec },
            ].map((t, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <span className="text-2xl font-bold text-red-600">
                  {t.value.toString().padStart(2, "0")}
                </span>
                <span className="text-xs uppercase text-gray-500 font-medium tracking-wider">
                  {t.label}
                </span>
              </div>
            ))}
          </div>
        </div>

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

      {/* Product Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {visibleProducts.map((p) => (
          <div
            key={p.id}
            className="bg-white border border-gray-200 rounded-lg p-4 flex flex-col items-center justify-center hover:border-primary hover:shadow-lg transition"
          >
            <img
              src={p.image || "https://via.placeholder.com/150"}
              alt={p.name}
              className="w-32 h-32 object-cover mb-4 rounded-md"
            />
            <p className="text-sm text-gray-500">{p.name}</p>
            <span className="font-semibold text-primary">
              Start at {p.price}
            </span>
          </div>
        ))}
      </div>

      {/* View All Button */}
      <div className="flex justify-center mt-10">
        <button className="px-6 py-2 bg-primary text-white rounded-md font-medium hover:bg-primary/90 transition">
          View All Products
        </button>
      </div>
    </section>
  );
}
