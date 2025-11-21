import Categories from '../home/Categories';
import BiddingNow from '../home/BiddingNow';
import ComingUp from '../home/ComingUp';
import WinnerHistory from '../home/WinnerHistory';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <main>
        <Categories />
        <ComingUp />
        <BiddingNow /> 
        <WinnerHistory />
      </main>
    </div>
  );
}