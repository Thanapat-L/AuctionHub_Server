// Auction Manager - จัดการระบบประมูลและการเปลี่ยนรอบ
export class AuctionManager {
  constructor() {
    this.currentSessionProducts = [];
    this.upcomingProducts = [];
    this.sessionDuration = 3600; // 1 ชั่วโมง
    this.itemAuctionDuration = 60; // 1 นาที
  }

  // สร้างสินค้าสำหรับเซสชันปัจจุบัน (Our Product List)
  generateCurrentSessionProducts() {
    const products = [];
    const productNames = ['Luxury Watch', 'Camera Pro', 'Teddy Bear', 'Action Figure', 'Vintage Item', 'Art Piece', 'Collectible Card', 'Antique Vase'];
    
    for (let i = 1; i <= 50; i++) {
      products.push({
        id: `CURR-${Date.now()}-${i}`,
        name: `${productNames[i % productNames.length]} ${i}`,
        startPrice: Math.floor(Math.random() * 2000) + 200,
        currentBid: Math.floor(Math.random() * 500) + 200,
        image: `https://picsum.photos/300/300?random=${Date.now() + i}`,
        status: 'active',
        views: Math.floor(Math.random() * 800) + 100,
        likes: Math.floor(Math.random() * 150) + 20,
        category: ['Electronics', 'Jewelry', 'Collectibles', 'Event tickets', 'Memorabilia'][Math.floor(Math.random() * 5)],
        auctionTimeLeft: Math.floor(Math.random() * 60) + 1, // 1-60 วินาที
        sessionTime: this.sessionDuration
      });
    }
    return products;
  }

  // สร้างสินค้าสำหรับรอบถัดไป (Upcoming Products)
  generateUpcomingProducts() {
    const products = [];
    const productNames = ['Premium Watch', 'Pro Camera', 'Collector Bear', 'Limited Figure', 'Antique Item', 'Rare Art', 'Special Card', 'Classic Vase'];
    
    for (let i = 1; i <= 60; i++) {
      products.push({
        id: `NEXT-${Date.now()}-${i}`,
        name: `${productNames[i % productNames.length]} ${i}`,
        startPrice: Math.floor(Math.random() * 1500) + 150,
        estimatedValue: Math.floor(Math.random() * 3000) + 500,
        image: `https://picsum.photos/300/300?random=${Date.now() + i + 1000}`,
        status: 'upcoming',
        timeUntilAuction: Math.floor(Math.random() * 7200) + 3600, // 1-3 ชั่วโมง
        views: Math.floor(Math.random() * 300) + 20,
        likes: Math.floor(Math.random() * 80) + 5,
        category: ['Electronics', 'Jewelry', 'Collectibles', 'Event tickets', 'Memorabilia'][Math.floor(Math.random() * 5)]
      });
    }
    return products.sort((a, b) => a.timeUntilAuction - b.timeUntilAuction);
  }

  // เปลี่ยนสินค้า Upcoming ไปเป็น Current Session
  promoteUpcomingToCurrent() {
    // เลือกสินค้าจาก upcoming มาเป็น current session
    const selectedUpcoming = this.upcomingProducts.slice(0, 50);
    
    return selectedUpcoming.map(product => ({
      ...product,
      id: product.id.replace('NEXT-', 'CURR-'),
      status: 'active',
      currentBid: product.startPrice,
      auctionTimeLeft: Math.floor(Math.random() * 60) + 1,
      sessionTime: this.sessionDuration
    }));
  }

  // ตรวจสอบว่าเซสชันหมดแล้วหรือยัง
  isSessionExpired(sessionTimeLeft) {
    return sessionTimeLeft <= 0;
  }

  // ตรวจสอบว่าสินค้าทั้งหมดขายหมดแล้วหรือยัง
  areAllProductsSold(products) {
    return products.every(product => product.status === 'sold');
  }
}

export default new AuctionManager();