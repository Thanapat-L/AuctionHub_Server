// ...existing code...
import React, { useEffect, useState } from 'react';

export default function CompletedOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [failedImages, setFailedImages] = useState({}); // track per-item image failures
  const [receivedMap, setReceivedMap] = useState({}); // track per-order "received" state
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
        const list = Array.isArray(data) ? data : [];
        setOrders(list);
        // initialize receivedMap based on server data if any
        const initial = {};
        list.forEach((o) => {
          const key = o.id ?? o.orderId;
          initial[key] = Boolean(o.status === 'received' || o.received === true);
        });
        setReceivedMap(initial);
      })
      .catch(() => {
        if (!mounted) return;
        // fallback sample data
        setOrders(sampleDataCompleted);
        const initial = {};
        sampleDataCompleted.forEach((o) => {
          const key = o.id ?? o.orderId;
          initial[key] = Boolean(o.status === 'received' || o.received === true);
        });
        setReceivedMap(initial);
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

  const handleReceive = async (order) => {
    const key = order.id ?? order.orderId;
    if (receivedMap[key]) return; // already received

    if (!confirm('Confirm you have received this product?')) return;

    // optimistic UI update
    setReceivedMap((prev) => ({ ...prev, [key]: true }));

    try {
      // API: mark order as received. Adjust endpoint/method to your backend.
      const id = order.orderId ?? order.id;
      const res = await fetch(`/api/orders/${encodeURIComponent(id)}/receive`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // body can be empty or include metadata
      });

      if (!res.ok) {
        throw new Error('Server rejected the request');
      }

      const data = await res.json();
      // update local orders list if backend returned updated order
      if (data && (data.id || data.orderId)) {
        setOrders((prev) =>
          prev.map((o) => {
            const k = o.id ?? o.orderId;
            if (k === (data.id ?? data.orderId)) return { ...o, ...data };
            return o;
          })
        );
      } else {
        // otherwise mark status locally
        setOrders((prev) => prev.map((o) => {
          const k = o.id ?? o.orderId;
          return k === key ? { ...o, status: 'received', received: true } : o;
        }));
      }
    } catch (err) {
      // revert optimistic update on failure
      setReceivedMap((prev) => ({ ...prev, [key]: false }));
      window.alert('Failed to mark as received. Please try again.');
    }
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
            const isReceived = Boolean(receivedMap[key]);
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

                <div className="flex flex-col gap-2">
                  {!isReceived ? (
                    <button
                      type="button"
                      className="px-3 py-1 text-sm border rounded text-white bg-red-500 hover:bg-red-600"
                      onClick={() => handleReceive(o)}
                    >
                      I Receive
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="px-3 py-1 text-sm border rounded text-gray-500 bg-gray-100 cursor-not-allowed"
                      disabled
                    >
                      Received
                    </button>
                  )}
                </div>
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