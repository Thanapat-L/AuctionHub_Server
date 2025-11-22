// import { Buffer } from "buffer";
import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FiHeart, FiEye, FiClock } from "react-icons/fi";

const API = "http://localhost:8080";

function decodeImage(hex) {
  try {
    if (!hex) return null;
    if (hex.startsWith("data:image")) return hex;
    if (!hex.startsWith("\\x")) return null;
    const hexStr = hex.slice(2);
    const bytes = hexStr.match(/.{1,2}/g)?.map(h => parseInt(h,16)) || [];
    let bin = "";
    const arr = new Uint8Array(bytes);
    const CHUNK = 0x8000;
    for (let i = 0; i < arr.length; i += CHUNK) {
      bin += String.fromCharCode(...arr.subarray(i, i + CHUNK));
    }
    return `data:image/jpeg;base64,${btoa(bin)}`;
  } catch {
    return null;
  }
}

export default function ComingUp() {
  const navigate = useNavigate();

  const itemsRef = useRef([]);
  const [currentCatId, setCurrentCatId] = useState(null);
  const [items, setItems] = useState([]);
  const [liveProductId, setLiveProductId] = useState(null); // NEW
  const [countdown, setCountdown] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);
  const [itemsPerRow, setItemsPerRow] = useState(5);
  const [showAll, setShowAll] = useState(false);
  const promotingRef = { current: false };
  const lastPromotedRef = { current: null };


  // 🧠 use server virtual_time to compute seconds until next hour
  // const computeSecondsToNextHour = (virtualTimeStr) => {
  //   if (!virtualTimeStr) return 3600;

  //   // safer parse: "2025-10-21 03:14:00" -> "2025-10-21T03:14:00"
  //   const normalized = virtualTimeStr.replace(" ", "T");
  //   const vt = new Date(normalized);

  //   if (isNaN(vt.getTime())) {
  //     console.warn("⚠️ Cannot parse virtual_time:", virtualTimeStr);
  //     return 3600;
  //   }

  //   const nextHour = new Date(vt);
  //   nextHour.setHours(vt.getHours() + 1, 0, 0, 0);

  //   const diffMs = nextHour - vt;
  //   const diffSec = Math.max(0, Math.floor(diffMs / 1000));
  //   return diffSec;
  // };

function secondsToNextMinute(virtualTimeStr) {
  if (!virtualTimeStr) return 60;
  const d = new Date(virtualTimeStr.replace(" ", "T"));
  if (isNaN(d.getTime())) return 60;
  return (60 - d.getSeconds()) % 60;
}

// Build URL with optional category filter
function buildUpcomingURL(catId) {
  const base = `${API}/products/upcoming`;
  const qs = [];
  if (catId != null) qs.push(`product_cat_id=${catId}`);
  qs.push("limit=50");
  return qs.length ? `${base}?${qs.join("&")}` : base;
}

function loadUpcoming(catId = currentCatId) {
  fetch(buildUpcomingURL(catId))
    .then(r => r.json())
    .then(json => {
      const arr = json.items || [];
      setItems(arr);
      itemsRef.current = arr;
      if (json.virtual_time) setCountdown(secondsToNextMinute(json.virtual_time));
      if (!arr.length || (arr[0].real_product_id || arr[0].product_id) !== lastPromotedRef.current) {
        lastPromotedRef.current = null;
      }
    })
    .catch(e => console.error("❌ Failed to load upcoming:", e));
}

async function promoteFirstUpcoming() {
  if (promotingRef.current) return;
  const list = itemsRef.current;
  if (!list.length) return;
  const first = list[0];
  const pid = first.real_product_id || first.product_id;
  if (!pid || pid === lastPromotedRef.current) {
    return;
  }
  promotingRef.current = true;
  console.log("[Promote] Attempting", pid);
  try {
    const res = await fetch(`${API}/products/status/${pid}?target=8`, { method: "PUT" });
    const json = await res.json().catch(() => ({}));
    console.log("[Promote] Response", res.status, json);
    if (res.ok && json.updated?.new_status_id === 8) {
      lastPromotedRef.current = pid;
      // notify Now Bidding
      window.dispatchEvent(new Event("biddingRefreshRequested"));
    }
  } catch (e) {
    console.warn("[Promote] Failed", e);
    window.dispatchEvent(new Event("biddingRefreshRequested"));
  } finally {
    promotingRef.current = false;
    loadUpcoming(currentCatId); // refresh upcoming list
  }
}

  // ⏱ countdown + auto reload at 0 (preserve current filter)
  useEffect(() => {
    // start from 60 seconds
    setCountdown(60);
    loadUpcoming(currentCatId);
    const interval = setInterval(() => {
      setCountdown(t => {
        if (t <= 1) {
          // fire promotion then reset
          promoteFirstUpcoming();
          return 60;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // If category changes, reload list (and reset countdown optionally)
  useEffect(() => {
    loadUpcoming(currentCatId);
  }, [currentCatId]);

  // Category filter listener
  useEffect(() => {
    const handler = (e) => {
      const catId = e.detail.productCatId;   // number or null
      setCurrentCatId(catId);
      setSlideIndex(0);
      loadUpcoming(catId);                   // refetch with filter
    };
    window.addEventListener("categoryFilterChange", handler);
    return () => window.removeEventListener("categoryFilterChange", handler);
  }, []);

  // listen for the live product and hide it from Upcoming
  useEffect(() => {
    const handler = (e) => {
      setLiveProductId(e.detail.productId ?? null);
      // keep slide index valid when first card disappears
      setSlideIndex((i) => Math.max(0, Math.min(i, Math.max(0, items.length - itemsPerRow))));
    };
    window.addEventListener("biddingNowChanged", handler);
    return () => window.removeEventListener("biddingNowChanged", handler);
  }, [items.length, itemsPerRow]);

  // responsive items per row
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w >= 1200) setItemsPerRow(5);
      else if (w >= 992) setItemsPerRow(4);
      else if (w >= 768) setItemsPerRow(3);
      else if (w >= 576) setItemsPerRow(2);
      else setItemsPerRow(1);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const filtered = liveProductId == null
    ? items
    : items.filter(p => (p.real_product_id || p.product_id) !== liveProductId);

  const visible = filtered.slice(slideIndex, slideIndex + itemsPerRow);
  const maxSlide = Math.max(0, filtered.length - itemsPerRow);
  const prevSlide = () => setSlideIndex((i) => Math.max(0, i - 1));
  const nextSlide = () => setSlideIndex((i) => Math.min(maxSlide, i + 1));
  
  // show as HH:MM:SS (but now based on correct countdown)
  const formatCountdown = (s) => {
    const h = String(Math.floor(s / 3600)).padStart(2, "0");
    const m = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
    const sec = String(s % 60).padStart(2, "0");
    return `${h}:${m}:${sec}`;
  };

function goDetail(item) {
  const id = item.real_product_id || item.product_id;
  navigate(`/auction/${id}`, { state: { productData: item } });
}

  return (
    <div className="px-8 py-12 max-w-[1400px] mx-auto">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 bg-red-500 text-white text-sm font-semibold rounded">
            Today's
          </div>
          <h2 className="text-3xl font-bold text-gray-900">
            Upcoming Products{currentCatId != null && ` (Filtered)`}
          </h2>
        </div>

        <div className="flex items-center gap-2 text-gray-600">
          <FiClock />
          <span>
            Next refresh in:{" "}
            <span className="font-semibold">
              {formatCountdown(countdown)}
            </span>
          </span>
        </div>
      </div>

      {/* CAROUSEL */}
      <div className="flex items-center justify-between mb-4">
        <button
          className={`w-10 h-10 rounded-full flex items-center justify-center bg-gray-100 text-gray-600 hover:bg-red-500 hover:text-white transition ${slideIndex === 0 && "opacity-40 cursor-not-allowed"
            }`}
          onClick={prevSlide}
          disabled={slideIndex === 0}
        >
          &lt;
        </button>

        <button
          className={`w-10 h-10 rounded-full flex items-center justify-center bg-gray-100 text-gray-600 hover:bg-red-500 hover:text-white transition ${slideIndex >= maxSlide && "opacity-40 cursor-not-allowed"
            }`}
          onClick={nextSlide}
          disabled={slideIndex >= maxSlide}
        >
          &gt;
        </button>
      </div>

      {/* PRODUCT ROW */}
      <div className="flex gap-6 overflow-x-auto pb-3">
        {visible.map((item) => {
          const imgURL = decodeImage(item.product_img);
          return (
            <div
              key={item.real_product_id || item.product_id}
              onClick={() => goDetail(item)}
              className="bg-white min-w-[260px] max-w-[260px] rounded-xl shadow hover:shadow-xl cursor-pointer overflow-hidden transition relative group"
            >
              <div className="h-48 w-full relative overflow-hidden">
                <img
                  src={
                    imgURL ||
                    `https://picsum.photos/seed/${item.real_product_id}/400`
                  }
                  alt={item.product_name}
                  className="w-full h-full object-cover group-hover:scale-105 transition"
                />

                <div className="absolute bottom-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition">
                  Click to bid now
                </div>
              </div>
              <div className="p-4">
                <p className="text-lg font-semibold text-gray-900 truncate">
                  {item.product_name}
                </p>
                <p className="text-gray-600 text-sm mt-1">
                  Starts at:{" "}
                  <span className="font-semibold">
                    {item.virtual_start}
                  </span>
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* VIEW ALL */}
      <div className="flex justify-center mt-10">
        <button
          onClick={() => setShowAll(true)}
          className="px-8 py-3 bg-red-500 text-white text-lg rounded-lg hover:bg-red-600 transition"
        >
          View All Upcoming ({items.length})
        </button>
      </div>

      {/* FULL LIST OVERLAY */}
      {showAll && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-8"
          onClick={() => setShowAll(false)}
        >
          <div
            className="bg-white rounded-xl max-w-6xl w-full max-h-[80vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-6 border-b">
              <h3 className="text-2xl font-bold">
                All Upcoming Products ({items.length})
              </h3>
              <button
                className="text-3xl font-bold text-gray-600 hover:text-red-500"
                onClick={() => setShowAll(false)}
              >
                ×
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 p-6 overflow-y-auto max-h-[60vh]">
              {items.map((item) => {
                const imgURL = decodeImage(item.product_img);
                return (
                  <div
                    key={item.real_product_id}
                    onClick={() => {
                      setShowAll(false);
                      goDetail(item);
                    }}
                    className="bg-white border rounded-lg shadow hover:shadow-lg cursor-pointer overflow-hidden transition"
                  >
                    <img
                      src={
                        imgURL ||
                        `https://picsum.photos/seed/${item.real_product_id}/300`
                      }
                      className="w-full h-40 object-cover"
                      alt={item.product_name}
                    />

                    <div className="p-3">
                      <p className="font-semibold text-gray-900 truncate">
                        {item.product_name}
                      </p>
                      <p className="text-sm text-red-500 mt-1">
                        Starts: {item.virtual_start}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      )}
    </div>
  );
}