import { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';

export default function AuctionProductDetail() {
    const { productId } = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    
    // รับข้อมูลสินค้าจาก navigation state หรือใช้ข้อมูล default
    const productDataFromState = location.state?.productData;
    
    // ข้อมูล default ในกรณีที่ไม่มีข้อมูลจาก state
    const defaultProductData = {
        name: "Leica V-Lux 20",
        auctionId: "LuxOK-903",
        listedBy: "aenny.emamatilla",
        category: "Digital Cameras & Film (GMT+7)",
        description: "Leica V-Lux 20 digital compact featuring a 12.1 MP CCD sensor, 12x optical zoom (25-300 mm), and built-in GPS. Compact and lightweight, ideal for travel or everyday use.",
        condition: "Used - excellent working condition with minor cosmetic wear.",
        images: [
            "https://via.placeholder.com/100x80?text=Img1",
            "https://via.placeholder.com/100x80?text=Img2",
            "https://via.placeholder.com/100x80?text=Img3",
            "https://via.placeholder.com/100x80?text=Img4"
        ],
        mainImage: "https://via.placeholder.com/400x300?text=Main+Image",
        currentBid: 830000,
        totalBids: 8,
        timeRemaining: {
            days: 14,
            hours: 25,
            minutes: 35,
            seconds: 0
        }
    };

    // ใช้ข้อมูลจาก state หรือ default
    const productData = productDataFromState || defaultProductData;
    
    const [currentBid, setCurrentBid] = useState(productData.currentBid || 830000);
    const [totalBids, setTotalBids] = useState(productData.totalBids || 8);
    const [userBidAmount, setUserBidAmount] = useState(2000);
    const [timeRemaining, setTimeRemaining] = useState(productData.timeRemaining || {
        days: 14,
        hours: 25,
        minutes: 35,
        seconds: 0
    });
    const [selectedImage, setSelectedImage] = useState(null); // Keep for future use

    // Timer countdown effect
    useEffect(() => {
        const timer = setInterval(() => {
            setTimeRemaining(prev => {
                if (prev.seconds > 0) {
                    return { ...prev, seconds: prev.seconds - 1 };
                } else if (prev.minutes > 0) {
                    return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
                } else if (prev.hours > 0) {
                    return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
                } else if (prev.days > 0) {
                    return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
                }
                return prev;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const handleBidSubmit = () => {
        if (userBidAmount > currentBid) {
            setCurrentBid(userBidAmount);
            setTotalBids(totalBids + 1);
            alert(`Bid placed successfully! Your bid: ฿${userBidAmount.toLocaleString()}`);
        } else {
            alert('Your bid must be higher than the current bid!');
        }
    };

    const formatTime = (time) => {
        return time.toString().padStart(2, '0');
    };

    // const handleImageClick = (image) => {
    //     setSelectedImage(image);
    // }; // Reserved for future image functionality

    const handleBackClick = () => {
        navigate(-1); // กลับไปหน้าก่อนหน้า
    };

    return (
        <div className="max-w-6xl mx-auto p-6 bg-white">
            {/* Back Button */}
            <button 
                onClick={handleBackClick}
                className="mb-4 flex items-center gap-2 text-gray-600 hover:text-red-500 transition-colors"
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Products
            </button>

            {/* Breadcrumb */}
            <div className="text-sm text-gray-600 mb-4">
                <span>Account / Camera / </span>
                <span className="font-semibold">{productData.category?.split(' ')[0] || 'Leica'}</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Side - Image Placeholders */}
                <div className="space-y-4">
                    {/* Main Image Placeholder */}
                    <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                        <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex flex-col items-center justify-center">
                            <div className="text-6xl mb-4 opacity-50">📷</div>
                            <p className="text-gray-500 font-medium">Main Product Image</p>
                            <p className="text-gray-400 text-sm">Coming Soon</p>
                        </div>
                    </div>

                    {/* Thumbnail Placeholders */}
                    <div className="grid grid-cols-4 gap-2">
                        {[1,2,3,4].map((index) => (
                            <div 
                                key={index} 
                                className="aspect-square bg-gray-100 rounded border border-gray-200 cursor-pointer hover:border-red-500 transition-colors"
                            >
                                <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center rounded">
                                    <span className="text-2xl opacity-50">📷</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Product Info from State */}
                    {productDataFromState && (
                        <div className="text-sm space-y-1 p-4 bg-blue-50 rounded-lg">
                            <p className="text-blue-800 font-medium">
                                🔗 Product loaded from: {productDataFromState.id}
                            </p>
                            <p className="text-blue-600">
                                Original Price: ${productDataFromState.startPrice}
                            </p>
                            {productDataFromState.views && (
                                <p className="text-blue-600">
                                    Views: {productDataFromState.views} | Likes: {productDataFromState.likes}
                                </p>
                            )}
                        </div>
                    )}
                </div>

                {/* Right Side - Product Details */}
                <div className="space-y-6">
                    {/* Product Title and Details */}
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">
                            {productData.name}
                        </h1>
                        <div className="space-y-1 text-sm text-gray-600">
                            <p><span className="font-medium">Auction ID:</span> {productData.auctionId}</p>
                            <p><span className="font-medium">Listed by:</span> {productData.listedBy}</p>
                            <p><span className="font-medium">Category:</span> {productData.category}</p>
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <h3 className="font-semibold text-gray-900 mb-2">Description:</h3>
                        <p className="text-gray-700 text-sm leading-relaxed">
                            {productData.description}
                        </p>
                        <p className="text-gray-700 text-sm mt-2">
                            <span className="font-medium">Condition:</span> {productData.condition}
                        </p>
                    </div>

                    {/* Bidding Section */}
                    <div className="border rounded-lg p-6 bg-gray-50">
                        {/* Current Bid and Total Bids */}
                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <div>
                                <h3 className="text-sm font-medium text-gray-600 mb-1">Current Bid</h3>
                                <p className="text-2xl font-bold text-red-600">
                                    ฿{currentBid.toLocaleString()}.00
                                </p>
                            </div>
                            <div>
                                <h3 className="text-sm font-medium text-gray-600 mb-1">Total Bids</h3>
                                <p className="text-2xl font-bold text-gray-900">
                                    {totalBids}
                                </p>
                            </div>
                        </div>

                        {/* Time Remaining */}
                        <div className="mb-4">
                            <h3 className="text-sm font-medium text-gray-600 mb-2">Time Remaining</h3>
                            <div className="flex items-center gap-2">
                                <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white font-bold">
                                    {formatTime(timeRemaining.days)}
                                </div>
                                <span className="text-lg">:</span>
                                <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white font-bold">
                                    {formatTime(timeRemaining.hours)}
                                </div>
                                <span className="text-lg">:</span>
                                <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white font-bold">
                                    {formatTime(timeRemaining.minutes)}
                                </div>
                                <span className="text-lg">:</span>
                                <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white font-bold">
                                    {formatTime(timeRemaining.seconds)}
                                </div>
                            </div>
                            <div className="flex text-xs text-gray-500 mt-1 gap-8">
                                <span>Days</span>
                                <span>Hours</span>
                                <span>Minutes</span>
                                <span>Seconds</span>
                            </div>
                        </div>

                        {/* Your Bid Amount */}
                        <div className="mb-4">
                            <h3 className="text-sm font-medium text-gray-600 mb-2">Your Bid Amount</h3>
                            <div className="flex gap-2">
                                <div className="flex-1">
                                    <input
                                        type="number"
                                        value={userBidAmount}
                                        onChange={(e) => setUserBidAmount(Number(e.target.value))}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                                        placeholder="Enter bid amount"
                                        min={currentBid + 1}
                                    />
                                    <p className="text-xs text-gray-500 mt-1">
                                        Minimum Increment: 1,000.00
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Place Bid Button */}
                        <button
                            onClick={handleBidSubmit}
                            className="w-full bg-black text-white py-3 px-6 rounded-md font-medium hover:bg-gray-800 transition-colors mb-4"
                        >
                            Place Bid - ฿{userBidAmount.toLocaleString()}
                        </button>

                        {/* Delivery Info */}
                        <div className="space-y-3 text-sm">
                            <div className="flex items-center gap-3">
                                <div className="w-6 h-6 border border-gray-400 rounded flex items-center justify-center">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="font-medium">Free Delivery</p>
                                    <p className="text-gray-600">Enter your postal code for Delivery Availability</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="w-6 h-6 border border-gray-400 rounded flex items-center justify-center">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="font-medium">Return Delivery</p>
                                    <p className="text-gray-600">Free 30 Days Delivery Returns. Details</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}