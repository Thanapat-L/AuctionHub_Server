// src/pages/Home.jsx

import Categories from "../home/Categories";
import ExploreProduct from "../home/ExploreProduct";
import BiddingNow from "../home/BiddingNow";
import ComingUp from "../home/ComingUp";
import WinnerHistory from "../home/WinnerHistory";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <main className="space-y-16 pt-6">

        {/* Category List */}
        <Categories />

        {/* Bidding Now Section */}
        <BiddingNow />

        {/* Coming Up Section */}
        <ComingUp />

        {/* Explore More Products */}
        <ExploreProduct />

        {/* Winner History */}
        <WinnerHistory />

      </main>
    </div>
  );
}
