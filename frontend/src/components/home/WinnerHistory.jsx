import React, { useEffect, useState } from 'react';
import { FiHeart, FiEye } from 'react-icons/fi';

export default function WinnerHistory() {
  const LIMIT = 20;
  const PREVIEW_COUNT = 4;
  const [winners, setWinners] = useState([]);
  const [loading, setLoading] = useState(true);
  // global error message removed — fallback will be silent
  const [showAll, setShowAll] = useState(false);
  const [failedImages, setFailedImages] = useState({}); // track which images failed to load

  useEffect(() => {
    let mounted = true;
    fetch(`/api/winners?limit=${LIMIT}`)
      .then((res) => {
        if (!res.ok) throw new Error('Network response not ok');
        return res.json();
      })
      .then((data) => {
        if (!mounted) return;
        setWinners(Array.isArray(data) ? data.slice(0, LIMIT) : []);
      })
      .catch(() => {
        if (!mounted) return;
        // fallback quietly to sample data (no top-left error message)
        setWinners(sampleData.slice(0, LIMIT));
      })
      .finally(() => mounted && setLoading(false));

    return () => {
      mounted = false;
    };
  }, []);

  const formatPrice = (p) =>
    typeof p === 'number' ? new Intl.NumberFormat('en-US').format(p) : p;

  const visibleItems = showAll ? winners : winners.slice(0, PREVIEW_COUNT);

  const handleToggle = () => {
    setShowAll((s) => {
      const next = !s;
      if (next) {
        setTimeout(() => {
          const el = document.getElementById('winner-grid');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 50);
      }
      return next;
    });
  };

  const markImageFailed = (key) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <section className="px-6 md:px-12 py-12">
      <div className="flex items-start justify-between mb-8">
        <div>
          <div className="inline-flex items-center mb-3">
            <span className="w-4 h-8 bg-red-400 rounded mr-3" />
            <span className="text-sm text-red-500">Our {LIMIT} latest products</span>
          </div>
          <h2 className="text-4xl font-bold">Winner History✨</h2>
        </div>

        <div className="text-right">
          <button
            onClick={handleToggle}
            className="bg-red-500 text-white px-6 py-3 rounded-md"
            type="button"
          >
            {showAll ? 'Hide' : 'View All'}
          </button>
          {/* Thai helper text removed as requested */}
        </div>
      </div>

      {loading && <div className="text-gray-500">Loading winners...</div>}

      <div id="winner-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {visibleItems.map((w) => {
          const key = w.id ?? w.sku;
          const imgFailed = Boolean(failedImages[key]);
          return (
            <article key={key} className="bg-white rounded shadow-sm p-4">
              <div className="relative bg-gray-100 rounded-md overflow-hidden h-56 flex items-center justify-center">
                <img
                  src={w.imageUrl || PLACEHOLDER}
                  alt={w.sku || 'product'}
                  onError={(e) => {
                    // mark this item as failed, and replace src with placeholder
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = PLACEHOLDER;
                    markImageFailed(key);
                  }}
                  className="max-h-48 object-contain"
                />

                {/* small inline error badge inside the image when the image/URL failed */}
                {imgFailed && (
                  <div className="absolute left-3 top-3 bg-yellow-100 text-yellow-800 px-2 py-1 text-xs rounded">
                    Image unavailable
                  </div>
                )}

                <div className="absolute right-3 top-3 flex flex-col gap-3">
                  <button
                    type="button"
                    aria-label="favorite"
                    className="w-10 h-10 bg-white rounded-full shadow flex items-center justify-center"
                  >
                    <FiHeart />
                  </button>
                  <button
                    type="button"
                    aria-label="view"
                    className="w-10 h-10 bg-white rounded-full shadow flex items-center justify-center"
                  >
                    <FiEye />
                  </button>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <div>
                  <div className="text-xs text-gray-500">Product Name:</div>
                  <h3 className="text-lg font-semibold">{w.sku}</h3>
                </div>

                <div>
                  <div className="text-xs text-gray-500">Winner Name:</div>
                  <div className="text-sm text-gray-600">{w.winnerName}</div>
                </div>

                <div>
                  <div className="text-xs text-gray-500">Final Price:</div>
                  <div className="text-red-500 font-semibold">${formatPrice(w.finalPrice)}</div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {!showAll && winners.length > PREVIEW_COUNT && (
        <div className="mt-6 text-sm text-gray-600">
          Showing {PREVIEW_COUNT} of {Math.min(winners.length, LIMIT)} winners.
        </div>
      )}
    </section>
  );
}

/* ---------- helpers / sample data ---------- */

const PLACEHOLDER = 'https://via.placeholder.com/400x400?text=No+Image';

const sampleData = [
  { id: 1, sku: 'RC20-9876', winnerName: 'Buyer01', finalPrice: 260, imageUrl: PLACEHOLDER },
  { id: 2, sku: 'LUX98-1985', winnerName: 'Buyer02', finalPrice: 960, imageUrl: PLACEHOLDER },
  { id: 3, sku: 'LUX20-3029', winnerName: 'Buyer03', finalPrice: 160, imageUrl: PLACEHOLDER },
  { id: 4, sku: 'BS10-1925', winnerName: 'Buyer04', finalPrice: 360, imageUrl: PLACEHOLDER },
  { id: 5, sku: 'Testing_Product5', winnerName: 'Buyer05', finalPrice: 360, imageUrl: PLACEHOLDER },
  { id: 6, sku: 'Testing_Product6', winnerName: 'Buyer06', finalPrice: 420, imageUrl: PLACEHOLDER },
  { id: 7, sku: 'Testing_Product7', winnerName: 'Buyer07', finalPrice: 180, imageUrl: PLACEHOLDER },
  { id: 8, sku: 'Testing_Product8', winnerName: 'Buyer08', finalPrice: 240, imageUrl: PLACEHOLDER },
  { id: 9, sku: 'Testing_Product9', winnerName: 'Buyer09', finalPrice: 520, imageUrl: PLACEHOLDER },
  { id: 10, sku: 'Testing_Product10', winnerName: 'Buyer10', finalPrice: 125, imageUrl: PLACEHOLDER },
  { id: 11, sku: 'Testing_Product11', winnerName: 'Buyer11', finalPrice: 300, imageUrl: PLACEHOLDER },
  { id: 12, sku: 'Testing_Product12', winnerName: 'Buyer12', finalPrice: 410, imageUrl: PLACEHOLDER },
  { id: 13, sku: 'Testing_Product13', winnerName: 'Buyer13', finalPrice: 275, imageUrl: PLACEHOLDER },
  { id: 14, sku: 'Testing_Product14', winnerName: 'Buyer14', finalPrice: 199, imageUrl: PLACEHOLDER },
  { id: 15, sku: 'Testing_Product15', winnerName: 'Buyer15', finalPrice: 650, imageUrl: PLACEHOLDER },
  { id: 16, sku: 'Testing_Product16', winnerName: 'Buyer16', finalPrice: 89, imageUrl: PLACEHOLDER },
  { id: 17, sku: 'Testing_Product17', winnerName: 'Buyer17', finalPrice: 330, imageUrl: PLACEHOLDER },
  { id: 18, sku: 'Testing_Product18', winnerName: 'Buyer18', finalPrice: 470, imageUrl: PLACEHOLDER },
  { id: 19, sku: 'Testing_Product19', winnerName: 'Buyer19', finalPrice: 210, imageUrl: PLACEHOLDER },
  { id: 20, sku: 'Testing_Product20', winnerName: 'Buyer20', finalPrice: 540, imageUrl: PLACEHOLDER },
  { id: 21, sku: 'Testing_Product21', winnerName: 'Buyer21', finalPrice: 540, imageUrl: PLACEHOLDER },
  { id: 22, sku: 'Testing_Product22', winnerName: 'Buyer22', finalPrice: 540, imageUrl: PLACEHOLDER },
];