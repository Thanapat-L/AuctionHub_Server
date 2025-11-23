import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../config/api";

// ✅ Decode Postgres bytea hex → base64 image (browser-safe)
function decodeImage(hex) {
  try {
    if (!hex || !hex.startsWith("\\x")) return null;

    const clean = hex.slice(2); // remove \x
    const bytes = Uint8Array.from(
      clean.match(/.{1,2}/g).map((b) => parseInt(b, 16))
    );

    let binary = "";
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }

    const base64 = btoa(binary);
    return `data:image/jpeg;base64,${base64}`;
  } catch (err) {
    console.error("decodeImage failed:", err);
    return null;
  }
}

export default function BiddingNow() {
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [timeLeft, setTimeLeft] = useState(null);

  const tickRef = useRef(null);
  const resyncRef = useRef(null);
  const refreshRef = useRef(null);

  // 🕐 Fetch the currently bidding product
  async function loadNow() {
    try {
      const res = await fetch(`${API_BASE_URL}/products/bidding-now`);
      const data = await res.json();
      setItem(data.bidding_now || null);
    } catch (err) {
      console.error("❌ Failed loading bidding-now:", err);
    }
  }

  // 🕒 Get server-side virtual second to sync countdown
  async function syncVirtualSecond() {
    try {
      const res = await fetch(`${API_BASE_URL}/products/time/virtual`);
      const data = await res.json();
      const sec = Number(data.seconds ?? 0);
      const remaining = (60 - (sec % 60)) % 60; // remaining seconds in this virtual minute
      setTimeLeft(remaining);
    } catch (err) {
      console.warn("⚠️ Virtual time sync failed, fallback to local seconds");
      const s = new Date().getSeconds();
      setTimeLeft((60 - (s % 60)) % 60);
    }
  }

  useEffect(() => {
    loadNow();
    syncVirtualSecond();

    // ⏱ Tick down every second
    tickRef.current = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 59));
    }, 1000);

    // 🔄 Refresh bidding-now every minute
    refreshRef.current = setInterval(() => loadNow(), 60000);

    // 🔁 Resync server time every 15s to prevent drift
    resyncRef.current = setInterval(() => syncVirtualSecond(), 15000);

    return () => {
      if (tickRef.current) clearInterval(tickRef.current);
      if (refreshRef.current) clearInterval(refreshRef.current);
      if (resyncRef.current) clearInterval(resyncRef.current);
    };
  }, []);

  if (!item) {
    return (
      <section className="text-center py-10 text-gray-500">
        <p>No active auction right now.</p>
      </section>
    );
  }

  const imgSrc =
    decodeImage(item.product_img) ||
    `https://picsum.photos/seed/${item.real_product_id || item.product_id}/500`;

  const handleClick = () =>
    navigate(`/auction/${item.real_product_id || item.product_id}`, {
      state: { productData: item },
    });

  return (
    <section className="rounded-xl bg-white shadow-md overflow-hidden transition hover:shadow-lg cursor-pointer">
      <div className="flex flex-col sm:flex-row items-center">
        {/* LEFT IMAGE */}
        <div
          className="sm:w-1/3 w-full h-60 overflow-hidden"
          onClick={handleClick}
        >
          <img
            src={imgSrc}
            alt={item.product_name}
            className="w-full h-full object-cover hover:scale-105 transition-transform"
          />
        </div>

        {/* RIGHT INFO */}
        <div className="sm:w-2/3 w-full p-6 space-y-4" onClick={handleClick}>
          <div className="flex items-center gap-2">
            <span className="bg-red-500 text-white px-3 py-1 rounded-md text-sm font-semibold">
              Now Live
            </span>
            <h2 className="text-2xl font-bold text-gray-900">
              {item.product_name}
            </h2>
          </div>

          <p className="text-gray-600 text-sm line-clamp-2">
            {item.product_desc || "No description available."}
          </p>

          <div className="flex items-center gap-8">
            <div>
              <p className="text-xs text-gray-500">Start Price</p>
              <p className="text-lg font-bold text-red-600">
                ฿{Number(item.start_price).toLocaleString()}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500">Next Refresh</p>
              <p className="text-lg font-semibold text-gray-700">
                {timeLeft !== null ? `${timeLeft}s` : "--"}
              </p>
            </div>
          </div>

          <button
            onClick={handleClick}
            className="mt-3 bg-black text-white px-6 py-2 rounded-md text-sm hover:bg-gray-800 transition"
          >
            Go To Auction →
          </button>
        </div>
      </div>
    </section>
  );
}
