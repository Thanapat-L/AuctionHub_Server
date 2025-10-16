// src/pages/Home.jsx
import Header from '../common/Header'
import Hero from '../home/Hero';
import Categories from '../home/Categories';
import Footer from '../common/Footer';
import ExploreProduct from '../home/ExploreProduct';
import ComingUp from '../home/ComingUp'
import WinnerHistory from '../home/WinnerHistory'

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Categories />
        <ComingUp />
        <ExploreProduct />
        <WinnerHistory />
      </main>
      <Footer />
    </div>
  );
}