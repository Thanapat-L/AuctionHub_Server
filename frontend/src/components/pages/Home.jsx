// src/pages/Home.jsx
// import Hero from '../home/Hero';
import Categories from '../home/Categories';
import ExploreProduct from '../home/ExploreProduct';
import ComingUp from '../home/ComingUp'
import WinnerHistory from '../home/WinnerHistory'

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <main>
        {/* <Hero /> */}
        <Categories />
        <ComingUp />
        <ExploreProduct />
        <WinnerHistory />
      </main>
    </div>
  );
}