import React, { useState, useEffect } from 'react';
import { ShoppingCart, Plus, Minus, Settings, Trash2 } from 'lucide-react';
import { trackWhatsAppClick } from '../utils/analytics';
import { CATEGORIES, INITIAL_PRODUCTS } from '../data/products';

const WHATSAPP_NUMBER = "254785767433";

const generateWhatsAppLink = (productName: string, price: string, quantity: number, total: string) => {
  const message = quantity > 1 
    ? `Hello Simba Cement Company, I would like to order ${quantity} units of ${productName} at ${price} each. Total: ${total}. Please assist with delivery details.`
    : `Hello Simba Cement Company, I would like to order ${productName} at ${price}. Please assist with delivery details.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

const ProductCard = ({ product, isAdmin, onDelete }: { product: any, isAdmin?: boolean, onDelete?: (id: number) => void | Promise<void>, key?: React.Key }) => {
  const [quantity, setQuantity] = useState(1);

  const getNumericPrice = (priceStr: string) => {
    const match = priceStr.replace(/,/g, '').match(/\d+/);
    return match ? parseInt(match[0]) : null;
  };

  const numericPrice = getNumericPrice(product.price);
  const isQuoteOnly = numericPrice === null;
  const total = numericPrice ? (numericPrice * quantity).toLocaleString() : null;
  const formattedTotal = total ? `KSh ${total}` : product.price;

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col relative">
      {isAdmin && (
        <button 
          onClick={() => onDelete?.(product.id)}
          className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 z-10 shadow-lg"
          title="Delete Product"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      )}
      <div className="h-48 bg-gray-200 relative">
        <img 
          src={
            product.image_name.startsWith('http') || product.image_name.startsWith('data:')
              ? product.image_name 
              : product.image_name.includes('.') 
                ? `images/products/${product.image_name}` 
                : `images/products/${product.image_name}.jpg`
          } 
          alt={product.name} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/construction/400/300';
          }}
        />
      </div>
      <div className="p-3 sm:p-5 flex flex-col flex-grow">
        <h4 className="text-sm sm:text-lg font-bold text-gray-900 mb-1 line-clamp-2 h-10 sm:h-auto">{product.name}</h4>
        <p className="text-blue-600 font-bold text-base sm:text-xl mb-2 sm:mb-3">{product.price}</p>
        <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4 flex-grow line-clamp-2">{product.description || product.desc}</p>
        
        {!isQuoteOnly && (
          <div className="mb-3 sm:mb-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-2">
              <span className="text-xs font-medium text-gray-700">Qty:</span>
              <div className="flex items-center border border-gray-300 rounded-md overflow-hidden w-fit">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-1 hover:bg-gray-100 text-gray-600 transition-colors border-r border-gray-300"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <input 
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-12 sm:w-16 py-0.5 sm:py-1 font-semibold text-gray-900 text-center text-sm focus:outline-none bg-transparent [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-1 hover:bg-gray-100 text-gray-600 transition-colors border-l border-gray-300"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-gray-100">
              <span className="text-[10px] sm:text-sm font-bold text-gray-900 uppercase tracking-wider">Total:</span>
              <span className="text-sm sm:text-lg font-extrabold text-gray-900">{formattedTotal}</span>
            </div>
          </div>
        )}

        <a 
          href={generateWhatsAppLink(product.name, product.price, quantity, formattedTotal)}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackWhatsAppClick(product.name, 'Product Card')}
          className="w-full flex items-center justify-center bg-gray-900 text-white py-2 sm:py-3 rounded-md font-semibold hover:bg-blue-600 transition-colors mt-auto text-xs sm:text-base"
        >
          <ShoppingCart className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
          {isQuoteOnly ? 'Inquire' : 'Order'}
        </a>
      </div>
    </div>
  );
};

export default function Products() {
  const [data, setData] = useState<{ products: any[], categories: any[] }>({ 
    products: INITIAL_PRODUCTS, 
    categories: CATEGORIES 
  });
  const [loading, setLoading] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newProduct, setNewProduct] = useState({
    category_id: 1,
    name: '',
    price: '',
    description: '',
    image_name: 'cement-32'
  });

  const fetchData = async () => {
    try {
      const res = await fetch('/api/products');
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch (err) {
      // Silently fail and use static data if API is unavailable (e.g. on Netlify)
      console.log("Using static product data (API unavailable)");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProduct)
      });
      if (res.ok) {
        setShowAddModal(false);
        setNewProduct({ category_id: 1, name: '', price: '', description: '', image_name: 'cement-32' });
        fetchData();
      }
    } catch (err) {
      alert("Failed to add product");
    }
  };

  const handleDeleteProduct = async (id: number) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      if (res.ok) fetchData();
    } catch (err) {
      alert("Failed to delete product");
    }
  };

  if (loading) return <div className="py-20 text-center">Loading products...</div>;

  return (
    <section id="products" className="py-20 bg-gray-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-16">
          <div className="text-center flex-grow">
            <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-2">Our Catalog</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900">Premium Construction Materials</h3>
            <div className="w-24 h-1 bg-blue-600 mx-auto mt-6"></div>
          </div>
          <button 
            onClick={() => setIsAdmin(!isAdmin)}
            className={`p-2 rounded-full transition-colors ${isAdmin ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'}`}
            title="Admin Mode"
          >
            <Settings className="w-6 h-6" />
          </button>
        </div>

        {isAdmin && (
          <div className="mb-12 p-6 bg-blue-50 border border-blue-200 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="font-bold text-blue-900">Admin Mode Active</h4>
              <p className="text-sm text-blue-700">You can now add or remove products from the catalog.</p>
            </div>
            <button 
              onClick={() => setShowAddModal(true)}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              <Plus className="w-5 h-5" /> Add New Product
            </button>
          </div>
        )}

        {data.categories.map(category => {
          const categoryProducts = data.products.filter(p => p.category_id === category.id);
          if (categoryProducts.length === 0 && !isAdmin) return null;

          return (
            <div key={category.id} className="mb-16">
              <h3 className="text-2xl font-bold text-gray-900 mb-8 border-b-2 border-gray-200 pb-2 inline-block">
                {category.display_name}
              </h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
                {categoryProducts.map(product => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    isAdmin={isAdmin}
                    onDelete={handleDeleteProduct}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <h3 className="text-xl font-bold mb-6">Add New Product</h3>
            <form onSubmit={handleAddProduct} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select 
                  className="w-full border border-gray-300 rounded-lg p-2"
                  value={newProduct.category_id}
                  onChange={e => setNewProduct({...newProduct, category_id: parseInt(e.target.value)})}
                >
                  {data.categories.map(c => <option key={c.id} value={c.id}>{c.display_name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                <input 
                  type="text" required
                  className="w-full border border-gray-300 rounded-lg p-2"
                  value={newProduct.name}
                  onChange={e => setNewProduct({...newProduct, name: e.target.value})}
                  placeholder="e.g. Simba Cement 32.5R"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                <input 
                  type="text" required
                  className="w-full border border-gray-300 rounded-lg p-2"
                  value={newProduct.price}
                  onChange={e => setNewProduct({...newProduct, price: e.target.value})}
                  placeholder="e.g. KSh 550 per bag"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea 
                  className="w-full border border-gray-300 rounded-lg p-2"
                  value={newProduct.description}
                  onChange={e => setNewProduct({...newProduct, description: e.target.value})}
                  placeholder="Short product details..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Image Name or URL</label>
                <input 
                  type="text" required
                  className="w-full border border-gray-300 rounded-lg p-2"
                  value={newProduct.image_name}
                  onChange={e => setNewProduct({...newProduct, image_name: e.target.value})}
                  placeholder="e.g. cement-32 or https://..."
                />
                <p className="text-[10px] text-gray-500 mt-1">Use a filename from your images folder or a full web link.</p>
              </div>
              <div className="flex gap-3 pt-4">
                <button 
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg font-bold hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
