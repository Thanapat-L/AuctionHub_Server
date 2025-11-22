import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FiHeart, FiEye, FiRefreshCw } from "react-icons/fi";

const API = "http://localhost:8080";

// Pure browser hex → base64
function decodeImage(hex) {
  try {
    if (!hex) return null;
    if (hex.startsWith("data:image")) return hex;
    if (!hex.startsWith("\\x")) return null;
    const hexStr = hex.slice(2);
    if (!hexStr) return null;
    let mime = "image/jpeg";
    if (hexStr.startsWith("89504E47")) mime = "image/png";
    else if (hexStr.startsWith("47494638")) mime = "image/gif";
    else if (hexStr.startsWith("52494646")) mime = "image/webp";
    const pairs = hexStr.match(/.{1,2}/g);
    if (!pairs) return null;
    const bytes = new Uint8Array(pairs.map(h => parseInt(h, 16)));
    let binary = "";
    const CHUNK = 0x8000;
    for (let i = 0; i < bytes.length; i += CHUNK) {
      binary += String.fromCharCode(...bytes.subarray(i, i + CHUNK));
    }
    return `data:${mime};base64,${btoa(binary)}`;
  } catch {
    return null;
  }
}

export default function BiddingNow() {
  const navigate = useNavigate();
  const [liveItem, setLiveItem] = useState(null);
  const [timeLeft, setTimeLeft] = useState(null);
  const [queueItems, setQueueItems] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [itemsPerRow, setItemsPerRow] = useState(5);

  const tickRef = useRef(null);
  const resyncRef = useRef(null);
  const refreshRef = useRef(null);

  /* Disabled: announceLive (dispatch custom event)
  function announceLive(id) {
    window.dispatchEvent(
      new CustomEvent("biddingNowChanged", { detail: { productId: id } })
    );
  }
  */

  async function loadLive() {
    try {
      const res = await fetch(`${API}/products/bidding-now`);
      const json = await res.json();
      const item = json.bidding_now || null;
      setLiveItem(item);
      // const id = item?.real_product_id || item?.product_id || null;
      // announceLive(id);  // disabled
    } catch (e) {
      console.error("live fetch failed", e);
      setLiveItem(null);
      // announceLive(null); // disabled
    }
  }

  async function loadQueue() {
    try {
      const res = await fetch(`${API}/products/bidding?limit=50`);
      const json = await res.json();
      const liveId = liveItem?.real_product_id || liveItem?.product_id;
      const filtered = (json.items || []).filter(
        p => (p.real_product_id || p.product_id) !== liveId
      );
      setQueueItems(filtered);
      setCurrentSlide(s =>
        Math.min(s, Math.max(0, filtered.length - itemsPerRow))
      );
    } catch (e) {
      console.error("bidding list fetch failed", e);
      setQueueItems([]);
    }
  }

  async function syncVirtualSecond() {
    try {
      const res = await fetch(`${API}/products/time/virtual`);
      const data = await res.json();
      const sec = Number(data.seconds ?? 0);
      const remain = (60 - (sec % 60)) % 60;
      setTimeLeft(remain);
    } catch {
      const s = new Date().getSeconds();
      setTimeLeft((60 - (s % 60)) % 60);
    }
  }

  useEffect(() => {
    const manualRefresh = () => {
      loadLive().then(loadQueue);
    };
    window.addEventListener("biddingRefreshRequested", manualRefresh);
    return () => window.removeEventListener("biddingRefreshRequested", manualRefresh);
  }, []);

  useEffect(() => {
    loadLive().then(loadQueue);
    syncVirtualSecond();
    tickRef.current = setInterval(() => {
      setTimeLeft(t => (t > 0 ? t - 1 : 59));
    }, 1000);
    refreshRef.current = setInterval(() => {
      loadLive().then(loadQueue);
    }, 60000);
    resyncRef.current = setInterval(syncVirtualSecond, 15000);
    return () => {
      clearInterval(tickRef.current);
      clearInterval(refreshRef.current);
      clearInterval(resyncRef.current);
    };
  }, []);

  useEffect(() => {
    if (liveItem) loadQueue();
  }, [liveItem]);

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

  const maxSlide = Math.max(0, queueItems.length - itemsPerRow);
  const visible = queueItems.slice(currentSlide, currentSlide + itemsPerRow);
  const handlePrev = () => setCurrentSlide(s => Math.max(0, s - 1));
  const handleNext = () => setCurrentSlide(s => Math.min(maxSlide, s + 1));

  const goToAuction = prod =>
    navigate(`/auction/${prod.real_product_id || prod.product_id}`, {
      state: { productData: prod }
    });

  const liveImg =
    decodeImage(liveItem?.product_img) ||
    (liveItem && `https://picsum.photos/seed/${liveItem.real_product_id || liveItem.product_id}/500`);

  return (
    <div className="bidding-now-wrapper max-w-[1400px] mx-auto px-8 pb-12">
            {/* Live section temporarily disabled
      <div className="flex flex-col sm:flex-row gap-6 rounded-xl bg-white shadow-md p-6 mb-10">
        {!liveItem && (
          <div className="text-center w-full py-10 text-gray-500">
            No active auction.
          </div>
        )}
        {liveItem && (
          <>
            <div
              className="sm:w-1/3 w-full h-60 overflow-hidden rounded-lg cursor-pointer"
              onClick={() => goToAuction(liveItem)}
            >
              <img
                src={liveImg}
                alt={liveItem.product_name}
                className="w-full h-full object-cover hover:scale-105 transition"
              />
            </div>
            <div
              className="sm:w-2/3 w-full space-y-4 cursor-pointer"
              onClick={() => goToAuction(liveItem)}
            >
              <div className="flex items-center gap-3">
                <span className="bg-red-500 text-white px-3 py-1 rounded-md text-sm font-semibold">
                  Now Live
                </span>
                <h2 className="text-2xl font-bold text-gray-900">
                  {liveItem.product_name}
                </h2>
              </div>
              <p className="text-gray-600 text-sm line-clamp-2">
                {liveItem.product_desc || "No description."}
              </p>
              <div className="flex items-center gap-10">
                <div>
                  <p className="text-xs text-gray-500">Start Price</p>
                  <p className="text-lg font-bold text-red-600">
                    ฿{Number(liveItem.start_price).toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Next Promotion</p>
                  <p className="text-lg font-semibold text-gray-700">
                    {timeLeft != null ? `${timeLeft}s` : "--"}
                  </p>
                </div>
              </div>
              <button className="bg-black text-white px-6 py-2 rounded-md text-sm hover:bg-gray-800 transition">
                Go To Auction →
              </button>
            </div>
          </>
        )}
      </div>
     */}


      {/* Now Bidding list (status 8 excluding current live) */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="bg-red-500 text-white px-3 py-1 rounded-md text-sm font-semibold">
            Now Bidding
          </div>
          <h3 className="text-2xl font-bold text-gray-900">
            Now Bidding ({(liveItem ? 1 : 0) + queueItems.length})
          </h3>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handlePrev}
            disabled={currentSlide === 0}
            className={`w-10 h-10 rounded-full flex items-center justify-center ${
              currentSlide === 0
                ? "bg-gray-100 text-gray-400"
                : "bg-gray-100 hover:bg-red-500 hover:text-white"
            }`}
          >
            &lt;
          </button>
          <button
            onClick={handleNext}
            disabled={currentSlide >= maxSlide}
            className={`w-10 h-10 rounded-full flex items-center justify-center ${
              currentSlide >= maxSlide
                ? "bg-gray-100 text-gray-400"
                : "bg-gray-100 hover:bg-red-500 hover:text-white"
            }`}
          >
            &gt;
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <FiRefreshCw />
        <span>
          Showing {queueItems.length === 0 ? 0 : currentSlide + 1}-
          {Math.min(currentSlide + itemsPerRow, queueItems.length)} of{" "}
          {queueItems.length} products
        </span>
      </div>

      <div className="flex gap-6 overflow-x-auto pb-2">
        {visible.map(p => {
          const img =
            decodeImage(p.product_img) ||
            `https://picsum.photos/seed/${p.real_product_id || p.product_id}/300`;
          return (
            <div
              key={p.real_product_id || p.product_id}
              className="bg-white rounded-xl shadow-md flex-shrink-0 w-64 cursor-pointer hover:shadow-lg transition group"
              onClick={() => goToAuction(p)}
            >
              <div className="relative h-40 overflow-hidden rounded-t-xl">
                <img
                  src={img}
                  alt={p.product_name}
                  className="w-full h-full object-cover group-hover:scale-105 transition"
                />
                <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition">
                  <button className="w-9 h-9 bg-white/90 rounded-full flex items-center justify-center text-gray-600 hover:text-red-500">
                    <FiHeart />
                  </button>
                  <button className="w-9 h-9 bg-white/90 rounded-full flex items-center justify-center text-gray-600 hover:text-red-500">
                    <FiEye />
                  </button>
                </div>
                <div className="absolute bottom-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                  Now Bidding
                </div>
              </div>
              <div className="p-4 space-y-1">
                <p className="font-semibold text-sm line-clamp-1">
                  {p.product_name}
                </p>
                <p className="text-xs text-gray-500">
                  Starts: {p.start_time?.split(" ")[1] || "--"}
                </p>
                <p className="text-red-600 font-bold text-sm">
                  ฿{Number(p.start_price).toLocaleString()}
                </p>
              </div>
            </div>
          );
        })}
        {visible.length === 0 && (
          <div className="text-gray-400 text-sm py-10">No bidding items.</div>
        )}
      </div>
    </div>
  );
}