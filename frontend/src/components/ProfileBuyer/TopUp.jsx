import React, { useState, useEffect } from 'react';

export default function TopUp() {
  const [balance, setBalance] = useState(0); // default to 0
  const [methods, setMethods] = useState([]);
  const [amount, setAmount] = useState(100);
  const [paymentMethodId, setPaymentMethodId] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // try load real balance from backend, fall back to demo stored balance
    fetch('/api/me/balance')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        if (d?.balance != null) setBalance(d.balance);
        else {
          const demo = localStorage.getItem('demo_balance');
          if (demo != null) setBalance(Number(demo));
        }
      })
      .catch(() => {
        // backend fail -> use demo stored balance if any (otherwise keep 0)
        const demo = localStorage.getItem('demo_balance');
        if (demo != null) setBalance(Number(demo));
      });

    fetch('/api/payment-methods')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => setMethods(d || []))
      .catch(() => setMethods([]));
  }, []);

  const handleTopUp = async () => {
    if (!amount || amount <= 0) return alert('Enter a valid amount');

    // Special/demo payment method: instantly add amount locally and persist to localStorage
    if (paymentMethodId === 'special') {
      const newBalance = Number(balance) + Number(amount);
      setBalance(newBalance);
      localStorage.setItem('demo_balance', String(newBalance));
      alert('Top up successful (demo special).');
      return;
    }

    // Normal flow: call backend to process top-up (should update real balance)
    setLoading(true);
    try {
      const res = await fetch('/api/topup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount, paymentMethodId }),
      });
      if (!res.ok) throw new Error('Top up failed');
      const tx = await res.json();
      setBalance((prev) => (tx.newBalance != null ? tx.newBalance : prev));
      // keep demo_balance in sync only if backend returns a numeric newBalance
      if (tx.newBalance != null) localStorage.setItem('demo_balance', String(tx.newBalance));
      alert('Top up successful.');
    } catch (err) {
      alert(err.message || 'Top up failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-8 rounded shadow">
      <h3 className="text-xl font-medium mb-4">Top up</h3>

      <div className="mb-6">
        <div className="text-xs text-gray-500">Current balance</div>
        <div className="text-2xl font-semibold">{Number(balance).toFixed(2)}</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <div className="mb-4">
            <label className="text-xs text-gray-500 block mb-1">Amount</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="mt-1 w-40 sm:w-56 border rounded px-3 py-2"
            />
          </div>

          <div className="mb-4">
            <label className="text-xs text-gray-500 block mb-1">Payment method</label>
            <select
              value={paymentMethodId}
              onChange={(e) => setPaymentMethodId(e.target.value)}
              className="mt-1 w-full max-w-xs border rounded px-3 py-2"
            >
              <option value="">Use new card</option>
              <option value="special">Special (demo) — instant add</option>
              {methods.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.brand} •••• {m.last4} {m.isDefault ? '• default' : ''}
                </option>
              ))}
            </select>
            <div className="text-xs text-gray-500 mt-2">
              (The "Special" option is a demo-only method that immediately increases your balance locally.)
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleTopUp}
              className="px-4 py-2 bg-red-500 text-white rounded"
              disabled={loading}
            >
              {loading ? 'Processing…' : 'Top up'}
            </button>
            <button
              onClick={() => {
                alert('Add new card flow not implemented');
              }}
              className="px-4 py-2 border rounded"
            >
              Add new card
            </button>
          </div>
        </div>

        <div className="hidden md:block" aria-hidden="true" />
      </div>
    </div>
  );
}