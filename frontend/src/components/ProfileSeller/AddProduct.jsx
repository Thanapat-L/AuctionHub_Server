import { useState } from 'react';

export default function AddProduct() {
    const [productData, setProductData] = useState({
        name: '',
        category: '',
        price: '',
        stock: '',
        description: '',
        images: []
    });

    const [previewImages, setPreviewImages] = useState([]);

    const categories = [
        'Electronics',
        'Fashion',
        'Home & Garden',
        'Sports & Outdoors',
        'Books & Media',
        'Toys & Games',
        'Health & Beauty',
        'Food & Beverages'
    ];

    const handleChange = (e) => {
        setProductData({
            ...productData,
            [e.target.name]: e.target.value
        });
    };

    const handleImageUpload = (e) => {
        const files = Array.from(e.target.files);
        
        // Create preview URLs
        const newPreviews = files.map(file => URL.createObjectURL(file));
        setPreviewImages([...previewImages, ...newPreviews]);
        
        // Store files
        setProductData({
            ...productData,
            images: [...productData.images, ...files]
        });
    };

    const removeImage = (index) => {
        const newPreviews = previewImages.filter((_, i) => i !== index);
        const newImages = productData.images.filter((_, i) => i !== index);
        
        setPreviewImages(newPreviews);
        setProductData({
            ...productData,
            images: newImages
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!productData.name || !productData.category || !productData.price) {
            alert('Please fill in all required fields!');
            return;
        }

        if (productData.images.length === 0) {
            alert('Please upload at least one product image!');
            return;
        }

        // API call to add product
        console.log('Adding product:', productData);
        alert('Product added successfully!');
        
        // Reset form
        setProductData({
            name: '',
            category: '',
            price: '',
            stock: '',
            description: '',
            images: []
        });
        setPreviewImages([]);
    };

    return (
        <div className="bg-white shadow-sm rounded-lg p-8">
            <h2 className="text-2xl font-semibold text-red-500 mb-6">Add New Product</h2>
            
            <form onSubmit={handleSubmit}>
                <div className="space-y-6">
                    {/* Product Images */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Product Images <span className="text-red-500">*</span>
                        </label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-red-500 transition-colors">
                            <input
                                type="file"
                                id="imageUpload"
                                multiple
                                accept="image/*"
                                onChange={handleImageUpload}
                                className="hidden"
                            />
                            <label
                                htmlFor="imageUpload"
                                className="cursor-pointer flex flex-col items-center"
                            >
                                <svg
                                    className="w-12 h-12 text-gray-400 mb-2"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                                    />
                                </svg>
                                <span className="text-sm text-gray-600">
                                    Click to upload or drag and drop
                                </span>
                                <span className="text-xs text-gray-500 mt-1">
                                    PNG, JPG, GIF up to 10MB
                                </span>
                            </label>
                        </div>

                        {/* Image Previews */}
                        {previewImages.length > 0 && (
                            <div className="grid grid-cols-4 gap-4 mt-4">
                                {previewImages.map((preview, index) => (
                                    <div key={index} className="relative group">
                                        <img
                                            src={preview}
                                            alt={`Preview ${index + 1}`}
                                            className="w-full h-32 object-cover rounded-lg border border-gray-200"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => removeImage(index)}
                                            className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            ×
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Product Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Product Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={productData.name}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                            placeholder="Enter product name"
                        />
                    </div>

                    {/* Category and Price */}
                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Category <span className="text-red-500">*</span>
                            </label>
                            <select
                                name="category"
                                value={productData.category}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                            >
                                <option value="">Select a category</option>
                                {categories.map((cat) => (
                                    <option key={cat} value={cat}>
                                        {cat}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Price (THB) <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="number"
                                name="price"
                                value={productData.price}
                                onChange={handleChange}
                                required
                                min="0"
                                step="0.01"
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                                placeholder="0.00"
                            />
                        </div>
                    </div>

                    {/* Stock Quantity */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Stock Quantity
                        </label>
                        <input
                            type="number"
                            name="stock"
                            value={productData.stock}
                            onChange={handleChange}
                            min="0"
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                            placeholder="Enter available quantity"
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Product Description
                        </label>
                        <textarea
                            name="description"
                            value={productData.description}
                            onChange={handleChange}
                            rows="5"
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                            placeholder="Describe your product..."
                        />
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-end gap-4 pt-4 border-t">
                        <button
                            type="button"
                            onClick={() => {
                                setProductData({
                                    name: '',
                                    category: '',
                                    price: '',
                                    stock: '',
                                    description: '',
                                    images: []
                                });
                                setPreviewImages([]);
                            }}
                            className="px-8 py-3 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                            Clear Form
                        </button>
                        <button
                            type="submit"
                            className="px-8 py-3 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors"
                        >
                            Add Product
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}