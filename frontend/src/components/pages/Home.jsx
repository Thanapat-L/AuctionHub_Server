import { useRef, useState } from "react";
import Hero from "../home/Hero";
import Categories from "../home/Categories";
import ExploreProduct from "../home/ExploreProduct";
import ComingUp from "../home/ComingUp";
import WinnerHistory from "../home/WinnerHistory";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const exploreRef = useRef(null);

  const handleCategoryClick = (categoryName) => {
    setSelectedCategory(categoryName);
    exploreRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleClearCategory = () => {
    setSelectedCategory(null);
  };

  return (
    <div className="min-h-screen bg-white">
      <main>
        <Hero />
        <Categories onCategoryClick={handleCategoryClick} />
        <ComingUp />
        <div ref={exploreRef}>
          <ExploreProduct
            selectedCategory={selectedCategory}
            onClearCategory={handleClearCategory}
          />
        </div>
        <WinnerHistory />
      </main>
    </div>
  );
}
