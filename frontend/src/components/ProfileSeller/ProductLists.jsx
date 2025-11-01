import { useState } from 'react';

export default function ProductLists() {
    const [products, setProducts] = useState([
        {
            id: 1,
            name: 'Wireless Headphones',
            category: 'Electronics',
            price: 2499.00,
            stock: 45,
            sold: 123,
            status: 'active',
            image: 'https://via.placeholder.com/100',
            dateAdded: '2024-01-15'
        },
        {
            id: 2,
            name: 'Cotton T-Shirt',
            category: 'Fashion',
            price: 399.00,
            stock: 0,
            sold: 89,
            status: 'out_of_stock',
            image: 'https://via.placeholder.com/100',
            dateAdded: '2024-02-20'
        },
        {
            id: 3,
            name: 'Yoga Mat',
            category: 'Sports & Outdoors',
            price: 899.00,
            stock: 28,
            sold: 56,
            status: 'active',
            image: 'https://via.placeholder.com/100',
            dateAdded: '2024-03-10'
        },
        {
            id: 4,
            name: 'Coffee Maker',
            category: 'Home & Garden',
            price: 3499.00,
            stock: 12,
            sold: 34,
            status: 'low_stock',
            image: 'https://via.placeholder.com/100',
            dateAdded: '2024-03-25'
        }
    ]);

    const [filter, setFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    const handleDeleteProduct = (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            setProducts(products.filter(product => product.id !== id));
        }
    };

    const handleToggleStatus = (id) => {
        setProducts(products.map(product => {
            if (product.id === id) {
                return {
                    ...product,
                    status: product.status === 'active' ? 'inactive' : 'active'
                };
            }
            return product;
        }));
    };

    const getStatusBadge = (status) => {
        const statusConfig = {
            active: { bg: 'bg-green-100', text: 'text-green-800', label: 'Active' },
            inactive: { bg: 'bg-gray-100', text: 'text-gray-800', label: 'Inactive' },
            out_of_stock: { bg: 'bg-red-100', text: 'text-red-800', label: 'Out of Stock' },
            low_stock: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Low Stock' }
        };
        
        const config = statusConfig[status] || statusConfig.active;
        return (
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
                {config.label}
            </span>
        );
    };

    const filteredProducts = products.filter(product => {
        const matchesFilter = filter === 'all' || product.status === filter;
        const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            product.category.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    const stats = {
        total: products.length,
        active: products.filter(p => p.status === 'active').length,
        outOfStock: products.filter(p => p.status === 'out_of_stock').length,
        lowStock: products.filter(p => p.status === 'low_stock').length
    };

    return (
        <div className="bg-white shadow-sm rounded-lg p-8">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-semibold text-red-500">Product Lists</h2>
                <button className="px-6 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors">
                    + Add New Product
                </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-4 gap-4 mb-6">
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-sm text-blue-600 mb-1">Total Products</p>
                    <p className="text-2xl font-bold text-blue-900">{stats.total}</p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <p className="text-sm text-green-600 mb-1">Active</p>
                    <p className="text-2xl font-bold text-green-900">{stats.active}</p>
                </div>
                <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <p className="text-sm text-yellow-600 mb-1">Low Stock</p>
                    <p className="text-2xl font-bold text-yellow-900">{stats.lowStock}</p>
                </div>
                <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                    <p className="text-sm text-red-600 mb-1">Out of Stock</p>
                    <p className="text-2xl font-bold text-red-900">{stats.outOfStock}</p>
                </div>
            </div>

            {/* Filters and Search */}
            <div className="flex gap-4 mb-6">
                <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="low_stock">Low Stock</option>
                    <option value="out_of_stock">Out of Stock</option>
                </select>
            </div>

            {/* Product Table */}
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-gray-200 bg-gray-50">
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Product</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Category</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Price</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Stock</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Sold</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredProducts.length === 0 ? (
                            <tr>
                                <td colSpan="7" className="px-4 py-8 text-center text-gray-500">
                                    No products found
                                </td>
                            </tr>
                        ) : (
                            filteredProducts.map((product) => (
                                <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50">
                                    <td className="px-4 py-4">
                                        <div className="flex items-center gap-3">
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="w-12 h-12 object-cover rounded-md border border-gray-200"
                                            />
                                            <div>
                                                <p className="font-medium text-gray-900">{product.name}</p>
                                                <p className="text-xs text-gray-500">ID: {product.id}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-4 text-sm text-gray-700">{product.category}</td>
                                    <td className="px-4 py-4 text-sm font-medium text-gray-900">
                                        ฿{product.price.toFixed(2)}
                                    </td>
                                    <td className="px-4 py-4 text-sm text-gray-700">{product.stock}</td>
                                    <td className="px-4 py-4 text-sm text-gray-700">{product.sold}</td>
                                    <td className="px-4 py-4">{getStatusBadge(product.status)}</td>
                                    <td className="px-4 py-4">
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => console.log('Edit', product.id)}
                                                className="px-3 py-1 text-sm text-blue-600 hover:bg-blue-50 rounded"
                                                title="Edit"
                                            >
                                                ✏️
                                            </button>
                                            <button
                                                onClick={() => handleToggleStatus(product.id)}
                                                className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded"
                                                title={product.status === 'active' ? 'Deactivate' : 'Activate'}
                                            >
                                                {product.status === 'active' ? '👁️' : '👁️‍🗨️'}
                                            </button>
                                            <button
                                                onClick={() => handleDeleteProduct(product.id)}
                                                className="px-3 py-1 text-sm text-red-600 hover:bg-red-50 rounded"
                                                title="Delete"
                                            >
                                                🗑️
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="flex justify-between items-center mt-6">
                <p className="text-sm text-gray-600">
                    Showing {filteredProducts.length} of {products.length} products
                </p>
                <div className="flex gap-2">
                    <button className="px-4 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-50 disabled:opacity-50">
                        Previous
                    </button>
                    <button className="px-4 py-2 bg-red-500 text-white rounded-md text-sm">
                        1
                    </button>
                    <button className="px-4 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-50">
                        2
                    </button>
                    <button className="px-4 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-50">
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
}