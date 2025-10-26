import { useState, useEffect } from 'react';
import { FiClock, FiEye, FiHeart, FiCamera, FiTruck, FiRefreshCw } from 'react-icons/fi';

export default function Bidding({ productId }) {
  const [product, setProduct] = useState(null);
  const [currentBid, setCurrentBid] = useState(0);
  const [bidAmount, setBidAmount] = useState('');
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [totalBids, setTotalBids] = useState(0);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  // Mock data for the Leica camera from the image
  useEffect(() => {
    // Simulate loading product data
    setTimeout(() => {
      setProduct({
        id: 'V-Lux 20',
        name: 'Leica V-Lux 20',
        auctionId: 'RE19/25-903',
        description: 'Leica V-Lux 20 digital camera featuring a 12.1MP CCD sensor, 12x optical zoom (35-300 mm) and built-in GPS. Compact and versatile digital camera.',
        condition: 'Used - seller\'s working condition with minor cosmetic wear.',
        startDate: 'October 1 2025, 8:00 PM (GMT+6)',
        images: [
          'https://picsum.photos/400/300?random=1',
          'https://picsum.photos/400/300?random=2',
          'https://picsum.photos/400/300?random=3',
          'https://picsum.photos/400/300?random=4'
        ],
        category: 'Electronics',
        brand: 'Leica'
      });
      setCurrentBid(50030.00);
      setBidAmount('52000');
      setTimeRemaining(44 * 60 + 25); // 44 minutes 25 seconds
      setTotalBids(8);
      setLoading(false);
    }, 1000);
  }, [productId]);

  // Countdown timer
  useEffect(() => {
    if (timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining(prev => Math.max(0, prev - 1));
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [timeRemaining]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${String(secs).padStart(2, '0')}`;
  };

  const handleBidSubmit = () => {
    if (bidAmount && parseFloat(bidAmount) > currentBid) {
      // Handle bid submission logic here
      console.log(`Placing bid: $${bidAmount}`);
      // In real app: call API to place bid
    }
  };

  const handleReleaseItem = () => {
    // Feature: Release Item - your main responsibility
    console.log('Releasing item:', product?.id);
    // This is where you'll implement the release item functionality
    alert('Release Item feature - To be implemented');
  };

  if (loading) {
    return (
      <div className="bidding-container loading">
        <div className="loading-spinner">
          <FiRefreshCw className="spin" size={48} />
          <p>Loading auction details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bidding-container">
      {/* Header */}
      <div className="bidding-header">
        <div className="breadcrumb">
          <span>Account</span> / <span>Cameras</span> / <span>Leica</span>
        </div>
      </div>

      <div className="bidding-content">
        {/* Left Side - Product Images */}
        <div className="product-images">
          <div className="main-image">
            <img 
              src={product?.images[selectedImageIndex]} 
              alt={product?.name}
              className="main-product-image"
            />
          </div>
          
          <div className="thumbnail-images">
            {product?.images.map((image, index) => (
              <div 
                key={index}
                className={`thumbnail ${index === selectedImageIndex ? 'active' : ''}`}
                onClick={() => setSelectedImageIndex(index)}
              >
                <img src={image} alt={`${product?.name} ${index + 1}`} />
              </div>
            ))}
          </div>
        </div>

        {/* Right Side - Auction Details */}
        <div className="auction-details">
          <h1 className="product-title">{product?.name}</h1>
          <p className="auction-id">Auction ID: {product?.auctionId}</p>
          <p className="start-date">Starts on: {product?.startDate}</p>

          {/* Description */}
          <div className="description-section">
            <h3>Description:</h3>
            <p>{product?.description}</p>
          </div>

          {/* Condition */}
          <div className="condition-section">
            <h3>Condition:</h3>
            <p>{product?.condition}</p>
          </div>

          {/* Current Bid & Total Bids */}
          <div className="bid-info">
            <div className="current-bid">
              <span className="label">Current Bid</span>
              <span className="amount">${currentBid.toLocaleString()}</span>
            </div>
            <div className="total-bids">
              <span className="label">Total Bids</span>
              <span className="count">{totalBids}</span>
            </div>
          </div>

          {/* Time Remaining */}
          <div className="time-remaining">
            <FiClock className="clock-icon" />
            <span className="time">{formatTime(timeRemaining)}</span>
            <span className="label">Time Remaining</span>
          </div>

          {/* Bid Input */}
          <div className="bid-section">
            <div className="bid-input-group">
              <span className="currency">$</span>
              <input
                type="number"
                value={bidAmount}
                onChange={(e) => setBidAmount(e.target.value)}
                placeholder="Your Bid Amount"
                className="bid-input"
                min={currentBid + 1}
              />
            </div>
            <span className="minimum-bid">Minimum bid amount ฿ 100.00</span>

            <button 
              className="place-bid-btn"
              onClick={handleBidSubmit}
              disabled={!bidAmount || parseFloat(bidAmount) <= currentBid}
            >
              Place Bid - {bidAmount ? `$${parseInt(bidAmount).toLocaleString()}` : '$0'}
            </button>

            {/* Release Item Button - Your Main Feature */}
            <button 
              className="release-item-btn"
              onClick={handleReleaseItem}
            >
              🔓 Release Item
            </button>
          </div>

          {/* Delivery Info */}
          <div className="delivery-info">
            <div className="delivery-option">
              <FiTruck className="delivery-icon" />
              <div>
                <span className="delivery-title">Free Delivery</span>
                <span className="delivery-desc">Input your postal code for Delivery Availability</span>
              </div>
            </div>
            
            <div className="delivery-option">
              <FiRefreshCw className="delivery-icon" />
              <div>
                <span className="delivery-title">Return Delivery</span>
                <span className="delivery-desc">Free 30 Days Delivery Returns. Details</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Items */}
      <div className="related-items">
        <h2 className="related-title">🔴 Related Item</h2>
        <div className="related-grid">
          {/* Mock related items */}
          {[
            { name: 'Casio EX-ZR3200 Compact', price: 3450, image: 'https://picsum.photos/200/150?random=10' },
            { name: 'Pentax MX 35mm SLR', price: 2700, image: 'https://picsum.photos/200/150?random=11' },
            { name: 'Leica M4 Black Paint (1970)', price: 49600, image: 'https://picsum.photos/200/150?random=12' },
            { name: 'Olympus OM-D E-M10 Mark IV', price: 21000, image: 'https://picsum.photos/200/150?random=13' }
          ].map((item, index) => (
            <div key={index} className="related-item">
              <img src={item.image} alt={item.name} />
              <h4>{item.name}</h4>
              <p className="related-price">Current Bid ${item.price.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .bidding-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem;
          background: #f8f9fa;
          min-height: 100vh;
        }

        .loading {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .loading-spinner {
          text-align: center;
          color: #6b7280;
        }

        .spin {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .bidding-header {
          margin-bottom: 2rem;
        }

        .breadcrumb {
          font-size: 0.9rem;
          color: #6b7280;
        }

        .breadcrumb span:last-child {
          color: #1f2937;
          font-weight: 600;
        }

        .bidding-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          background: white;
          border-radius: 12px;
          padding: 2rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          margin-bottom: 3rem;
        }

        .product-images {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .main-image {
          width: 100%;
          height: 400px;
          border: 2px solid #e5e7eb;
          border-radius: 8px;
          overflow: hidden;
          background: #f9fafb;
        }

        .main-product-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .thumbnail-images {
          display: flex;
          gap: 0.5rem;
        }

        .thumbnail {
          width: 80px;
          height: 60px;
          border: 2px solid #e5e7eb;
          border-radius: 4px;
          overflow: hidden;
          cursor: pointer;
          opacity: 0.7;
          transition: all 0.2s;
        }

        .thumbnail.active {
          border-color: #3b82f6;
          opacity: 1;
        }

        .thumbnail img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .auction-details {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .product-title {
          font-size: 2rem;
          font-weight: 700;
          color: #1f2937;
          margin: 0;
        }

        .auction-id {
          font-size: 0.9rem;
          color: #6b7280;
          margin: 0;
        }

        .start-date {
          font-size: 0.9rem;
          color: #6b7280;
          margin: 0;
        }

        .description-section h3,
        .condition-section h3 {
          font-size: 1rem;
          font-weight: 600;
          color: #1f2937;
          margin: 0 0 0.5rem 0;
        }

        .description-section p,
        .condition-section p {
          font-size: 0.9rem;
          color: #4b5563;
          line-height: 1.6;
          margin: 0;
        }

        .bid-info {
          display: flex;
          gap: 2rem;
          padding: 1.5rem;
          background: #f9fafb;
          border-radius: 8px;
        }

        .current-bid,
        .total-bids {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .label {
          font-size: 0.8rem;
          color: #6b7280;
          font-weight: 500;
        }

        .amount {
          font-size: 1.5rem;
          font-weight: 700;
          color: #ef4444;
        }

        .count {
          font-size: 1.5rem;
          font-weight: 700;
          color: #1f2937;
        }

        .time-remaining {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 1rem;
          background: #fef3c7;
          border-radius: 8px;
          border: 1px solid #f59e0b;
        }

        .clock-icon {
          color: #d97706;
          font-size: 1.2rem;
        }

        .time {
          font-size: 1.5rem;
          font-weight: 700;
          color: #92400e;
        }

        .bid-section {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .bid-input-group {
          position: relative;
          display: flex;
          align-items: center;
        }

        .currency {
          position: absolute;
          left: 1rem;
          font-size: 1.1rem;
          font-weight: 600;
          color: #6b7280;
          z-index: 1;
        }

        .bid-input {
          width: 100%;
          padding: 1rem 1rem 1rem 2.5rem;
          border: 2px solid #e5e7eb;
          border-radius: 8px;
          font-size: 1.1rem;
          font-weight: 600;
        }

        .bid-input:focus {
          outline: none;
          border-color: #3b82f6;
        }

        .minimum-bid {
          font-size: 0.8rem;
          color: #6b7280;
        }

        .place-bid-btn {
          background: #ef4444;
          color: white;
          border: none;
          padding: 1rem 2rem;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .place-bid-btn:hover:not(:disabled) {
          background: #dc2626;
          transform: translateY(-1px);
        }

        .place-bid-btn:disabled {
          background: #9ca3af;
          cursor: not-allowed;
        }

        .release-item-btn {
          background: #10b981;
          color: white;
          border: none;
          padding: 1rem 2rem;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          margin-top: 0.5rem;
        }

        .release-item-btn:hover {
          background: #059669;
          transform: translateY(-1px);
        }

        .delivery-info {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          padding: 1.5rem;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
        }

        .delivery-option {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .delivery-icon {
          font-size: 1.2rem;
          color: #6b7280;
        }

        .delivery-title {
          display: block;
          font-weight: 600;
          color: #1f2937;
          font-size: 0.9rem;
        }

        .delivery-desc {
          display: block;
          font-size: 0.8rem;
          color: #6b7280;
        }

        .related-items {
          background: white;
          border-radius: 12px;
          padding: 2rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        .related-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #1f2937;
          margin: 0 0 1.5rem 0;
        }

        .related-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
        }

        .related-item {
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          padding: 1rem;
          transition: all 0.2s;
        }

        .related-item:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .related-item img {
          width: 100%;
          height: 150px;
          object-fit: cover;
          border-radius: 6px;
          margin-bottom: 0.75rem;
        }

        .related-item h4 {
          font-size: 0.9rem;
          font-weight: 600;
          color: #1f2937;
          margin: 0 0 0.5rem 0;
        }

        .related-price {
          font-size: 0.9rem;
          font-weight: 700;
          color: #ef4444;
          margin: 0;
        }

        @media (max-width: 768px) {
          .bidding-content {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .bid-info {
            flex-direction: column;
            gap: 1rem;
          }

          .product-title {
            font-size: 1.5rem;
          }

          .related-grid {
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          }
        }
      `}</style>
    </div>
  );
}