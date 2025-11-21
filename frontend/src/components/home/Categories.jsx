import { useState, useEffect } from 'react';
import { FiMonitor, FiWatch, FiCamera, FiMusic, FiCalendar } from 'react-icons/fi';

const API = "http://localhost:8080";

const iconMap = {
  electronics: FiMonitor,
  accessories: FiWatch,
  collectibles: FiCamera,
  events: FiCalendar,
  memorabilia: FiMusic,
};

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [loadingCats, setLoadingCats] = useState(false);

  useEffect(() => {
    const loadCategories = async () => {
      setLoadingCats(true);
      try {
        const res = await fetch(`${API}/products/categories`);
        const json = await res.json();
        setCategories(json.categories || []);
      } catch (e) {
        console.error("Failed to load categories", e);
      } finally {
        setLoadingCats(false);
      }
    };
    loadCategories();
  }, []);

  const handleCategoryClick = (catId) => {
    const newId = selectedCategoryId === catId ? null : catId;
    setSelectedCategoryId(newId);
    // Notify ComingUp.jsx
    window.dispatchEvent(
      new CustomEvent("categoryFilterChange", { detail: { productCatId: newId } })
    );
  };

  return (
    <section className="container mx-auto px-8 pt-12">
      <h2 className="text-4xl font-bold mb-8">Browse By Category</h2>
      <div className="flex gap-6 flex-wrap">
        {loadingCats && <span>Loading...</span>}
        {!loadingCats && categories.map(cat => {
          const Icon = iconMap[cat.category_name.toLowerCase()] || FiMonitor;
          const selected = selectedCategoryId === cat.category_id;
            return (
              <button
                key={cat.category_id}
                onClick={() => handleCategoryClick(cat.category_id)}
                className={`flex flex-col items-center justify-center w-52 h-40 rounded-xl border transition ${
                  selected ? "border-blue-600 shadow-lg" : "border-gray-300 hover:border-gray-500"
                }`}
              >
                <Icon size={48} />
                <span className="mt-4 font-medium">{cat.category_name}</span>
                {selected && (
                  <span className="text-xs mt-1 text-blue-600">Filter active</span>
                )}
              </button>
            );
        })}
      </div>
    </section>
  );
}