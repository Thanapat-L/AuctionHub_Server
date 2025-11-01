import React, { useEffect, useState } from 'react';

export default function CompletedOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [failedImages, setFailedImages] = useState({}); // track per-item image failures
  const STATUS = 'completed';

  useEffect(() => {
    let mounted = true;
    fetch(`/api/orders?status=${STATUS}`)
      .then((r) => {
        if (!r.ok) throw new Error('Network response not ok');
        return r.json();
      })
      .then((data) => {
        if (!mounted) return;
        setOrders(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (!mounted) return;
        // setError('Could not load completed orders — showing sample data');
        setOrders(sampleDataCompleted);
      })
      .finally(() => mounted && setLoading(false));
    return () => {
      mounted = false;
    };
  }, []);

  const formatPrice = (p) =>
    typeof p === 'number' ? new Intl.NumberFormat('en-US').format(p) : p;

  const markImageFailed = (key) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  if (loading) return <div className="bg-white p-8 rounded shadow">Loading…</div>;

  return (
    <div className="bg-white p-8 rounded shadow">
      <h3 className="text-xl font-medium mb-4">Completed Orders</h3>

      {error && <div className="mb-4 text-sm text-yellow-700">{error}</div>}

      {orders.length === 0 ? (
        <div className="text-gray-500">No completed orders.</div>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => {
            const key = o.id ?? o.orderId;
            const imgFailed = Boolean(failedImages[key]);
            return (
              <div key={key} className="flex items-center gap-4 border rounded p-3">
                <div className="relative">
                  <img
                    src={o.thumbnailUrl || PLACEHOLDER}
                    alt={o.productName}
                    className="w-20 h-20 object-contain bg-gray-50 rounded"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = PLACEHOLDER;
                      markImageFailed(key);
                    }}
                  />
                  {imgFailed && (
                    <div className="absolute left-0 top-0 bg-yellow-100 text-yellow-800 px-2 py-1 text-xs rounded">
                      Image unavailable
                    </div>
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex justify-between">
                    <div>
                      <div className="text-xs text-gray-500">Product ID</div>
                      <div className="font-medium">{o.productId}</div>
                    </div>

                    <div className="text-right">
                      <div className="text-xs text-gray-500">Order date</div>
                      <div className="text-sm text-gray-600">{o.purchasedAt ? new Date(o.purchasedAt).toLocaleString() : '—'}</div>
                    </div>
                  </div>

                  <div className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <div>
                      <div className="text-xs text-gray-500">Product name</div>
                      <div className="text-sm">{o.productName}</div>
                    </div>

                    <div>
                      <div className="text-xs text-gray-500">Quantity</div>
                      <div className="text-sm">{o.quantity ?? o.qty ?? 1}</div>
                    </div>

                    <div>
                      <div className="text-xs text-gray-500">Final price</div>
                      <div className="text-sm text-red-500 font-semibold">${formatPrice(o.finalPrice)}</div>
                    </div>
                  </div>

                  {o.note && <div className="mt-2 text-xs text-gray-500">Note: {o.note}</div>}
                </div>

                {/* <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    className="px-3 py-1 text-sm border rounded text-gray-700"
                    onClick={() => {
                      // placeholder: open order detail or navigate to order page
                      // e.g. using react-router: navigate(`/orders/${o.orderId ?? o.id}`)
                      window.alert(`Order ${o.orderId ?? o.id} details not implemented`);
                    }}
                  >
                    View
                  </button>
                </div> */}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* sample fallback */
const PLACEHOLDER = 'https://via.placeholder.com/200x200?text=No+Image';
const sampleDataCompleted = [
  {
    id: 'c1',
    orderId: 'ORD-1001',
    productId: 'RC20-9876',
    productName: 'Red Jacket',
    finalPrice: 260,
    quantity: 1,
    purchasedAt: Date.now() - 1000 * 60 * 60 * 24 * 10,
    thumbnailUrl: PLACEHOLDER,
  },
  {
    id: 'c2',
    orderId: 'ORD-1002',
    productId: 'LUX98-1985',
    productName: 'Luxury Bag',
    finalPrice: 960,
    quantity: 1,
    purchasedAt: Date.now() - 1000 * 60 * 60 * 24 * 8,
    thumbnailUrl: PLACEHOLDER,
  },
];
