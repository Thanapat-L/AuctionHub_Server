import React, { useEffect, useState } from 'react';

export default function PaymentOptions() {
  const [methods, setMethods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/payment-methods')
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(data => setMethods(data || []))
      .catch(() => setMethods([]))
      .finally(() => setLoading(false));
  }, []);

  const handleRemove = async (id) => {
    if (!confirm('Remove this payment method?')) return;
    await fetch(`/api/payment-methods/${id}`, { method: 'DELETE' });
    setMethods(prev => prev.filter(m => m.id !== id));
  };

  return (
    <div className="bg-white p-8 rounded shadow">
      <h3 className="text-xl font-medium mb-4">My Payment Options</h3>
      {loading && <div className="text-gray-500">Loading…</div>}
      {!loading && methods.length === 0 && <div className="text-gray-500">No saved payment methods.</div>}

      <ul className="space-y-3">
        {methods.map(m => (
          <li key={m.id} className="flex items-center justify-between p-3 border rounded">
            <div>
              <div className="text-sm font-medium">{m.brand} •••• {m.last4}</div>
              <div className="text-xs text-gray-500">exp {m.exp_month}/{m.exp_year} {m.isDefault ? '• default' : ''}</div>
            </div>
            <div className="flex gap-2">
              {!m.isDefault && (
                <button className="text-sm text-blue-600" onClick={() => {/* call set-default API */}}>Set default</button>
              )}
              <button className="text-sm text-red-600" onClick={() => handleRemove(m.id)}>Remove</button>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-6">
        {/* Integrate Stripe Elements or redirect to Add Payment flow */}
        <button className="px-4 py-2 bg-red-500 text-white rounded">Add payment method</button>
      </div>
    </div>
  );
}