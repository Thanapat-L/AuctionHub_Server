// src/pages/Home.jsx
import Header from '../common/Header'
import Hero from '../home/Hero';
import FlashSales from '../home/FlashSales';
import Categories from '../home/Categories';
import BestSelling from '../home/BestSelling';
import NewArrival from '../home/NewArrival';
import Footer from '../common/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <FlashSales />
        <Categories />
        <BestSelling />
        <NewArrival />
      </main>
      <Footer />
    </div>
  );
}