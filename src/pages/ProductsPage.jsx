import { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { PRODUCT_CATEGORIES } from '../data/catalog';

// Flatten all products for search
const allProducts = PRODUCT_CATEGORIES.flatMap(cat =>
  cat.items.map(item => ({ ...item, category: cat.name }))
);

// Helper to detect if a unit is measure-based (PSF, PLF, P/LF)
const isMeasureBasedUnit = (unit) => {
  const upper = unit.toUpperCase();
  return upper.includes('PSF') || upper.includes('PLF') || upper.includes('P/LF');
};

const ProductsPage = () => {
  const { addQuote } = useApp();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState('');
  const [quoteItems, setQuoteItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [productSearch, setProductSearch] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [notification, setNotification] = useState({ show: false, message: '' });

  const quoteBuilderRef = useRef(null);

  // Auto-hide notification after 5 seconds
  useEffect(() => {
    if (notification.show) {
      const timer = setTimeout(() => {
        setNotification({ show: false, message: '' });
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const showNotification = (message) => {
    setNotification({ show: true, message });
  };

  const addItemToQuote = (product) => {
    const usesMeasure = isMeasureBasedUnit(product.unit);
    const newItem = {
      id: Date.now() + Math.random(),
      productName: product.name,
      basePrice: product.price,
      unit: product.unit,
      usesMeasure,
      quantity: usesMeasure ? 0 : 1,   // quantity used only for non-measure
      feet: usesMeasure ? 1 : 0,       // feet used only for measure-based
      coats: 1,
      subtotal: usesMeasure 
        ? product.price * 1 * 1 
        : product.price * 1 * 1
    };
    setQuoteItems(prev => [...prev, newItem]);
    showNotification(`${product.name} added successfully!`);

    // On mobile, scroll to quote builder
    if (window.innerWidth < 1024 && quoteBuilderRef.current) {
      quoteBuilderRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const updateItem = (id, field, value) => {
    setQuoteItems(prev => prev.map(item => {
      if (item.id !== id) return item;
      const updated = { ...item, [field]: parseFloat(value) || 0 };
      // Recalculate subtotal: only the active field (quantity or feet) is used
      if (item.usesMeasure) {
        updated.subtotal = updated.basePrice * updated.feet * updated.coats;
      } else {
        updated.subtotal = updated.basePrice * updated.quantity * updated.coats;
      }
      return updated;
    }));
  };

  const removeItem = (id) => {
    setQuoteItems(prev => prev.filter(item => item.id !== id));
  };

  const total = quoteItems.reduce((sum, item) => sum + item.subtotal, 0);

  const saveQuote = () => {
    if (!customer.trim() || quoteItems.length === 0) {
      alert('Please enter customer name and add at least one item');
      return;
    }
    addQuote({
      customer: customer.trim(),
      items: quoteItems,
      total
    });
    setCustomer('');
    setQuoteItems([]);
    navigate('/quotes');
  };

  // Filter catalog products by search term
  const filteredCategories = PRODUCT_CATEGORIES.map(category => ({
    ...category,
    items: category.items.filter(item =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.items.length > 0);

  // Filter for dropdown (add product directly)
  const filteredProducts = allProducts.filter(p =>
    p.name.toLowerCase().includes(productSearch.toLowerCase())
  );

  const handleSelectProduct = (product) => {
    addItemToQuote(product);
    setProductSearch('');
    setShowDropdown(false);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Notification toast with smooth animation */}
      {notification.show && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 bg-white text-green-500 px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 transition-all duration-300 animate-bounce">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
          <span>{notification.message}</span>
        </div>
      )}

      <div className="flex flex-col-reverse lg:flex-row gap-8">
        {/* RIGHT COLUMN (first on mobile): Quote Builder */}
        <div ref={quoteBuilderRef} className="lg:w-1/2">
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-md border border-[#9E989D]/20 sticky top-20 transition-all duration-300">
            <h2 className="text-2xl font-bold text-[#362B24] mb-4">🧾 Current Quote</h2>

            {/* Customer name */}
            <div className="mb-4">
              <label className="block text-[#362B24] font-medium mb-1">Customer name</label>
              <input
                type="text"
                value={customer}
                onChange={(e) => setCustomer(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-white border border-[#9E989D] focus:outline-none focus:ring-2 focus:ring-[#2EABE0] text-[#362B24] transition-all duration-200"
                placeholder="e.g. John Smith"
              />
            </div>

            {/* Quick add product search */}
            <div className="mb-6 p-3 bg-[#D8E0E0]/30 rounded-xl border border-[#9E989D]/20 transition-all">
              <label className="block text-[#362B24] font-medium mb-1 text-sm">➕ Quick add product</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search and add product..."
                  value={productSearch}
                  onChange={(e) => {
                    setProductSearch(e.target.value);
                    setShowDropdown(true);
                  }}
                  onFocus={() => setShowDropdown(true)}
                  className="w-full px-3 py-1.5 rounded-lg bg-white border border-[#9E989D] focus:outline-none focus:ring-2 focus:ring-[#2EABE0] text-[#362B24] text-sm transition-all"
                />
                {showDropdown && productSearch.length > 0 && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-[#9E989D] rounded-lg shadow-lg max-h-48 overflow-y-auto transition-all">
                    {filteredProducts.length === 0 ? (
                      <div className="p-2 text-[#9E989D] text-sm">No products found</div>
                    ) : (
                      filteredProducts.map((product, idx) => (
                        <div
                          key={idx}
                          className="p-2 hover:bg-[#D8E0E0] cursor-pointer flex justify-between items-center border-b border-[#9E989D]/20 text-sm transition-colors duration-150"
                          onClick={() => handleSelectProduct(product)}
                        >
                          <span className="text-[#362B24]">{product.name}</span>
                          <span className="text-xs text-[#4E4B7C]">${product.price}/{product.unit}</span>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Items list with both Qty and Feet columns */}
            <div className="overflow-x-auto max-h-96 overflow-y-auto">
              {quoteItems.length === 0 ? (
                <div className="text-center py-8 text-[#9E989D] bg-[#D8E0E0]/30 rounded-xl transition-all">
                  <p>No items added yet.</p>
                  <p className="text-sm">Click "Add" on any product from the catalog or use quick search.</p>
                </div>
              ) : (
                <table className="w-full text-[#362B24] text-sm border border-[#9E989D]/40 rounded-lg bg-white/50">
                  <thead className="bg-[#4E4B7C]/10 sticky top-0">
                    <tr>
                      <th className="p-2 text-left">Product</th>
                      <th className="p-2">Qty</th>
                      <th className="p-2">Feet</th>
                      <th className="p-2">Coats</th>
                      <th className="p-2">Unit</th>
                      <th className="p-2">Subtotal</th>
                      <th className="p-2"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {quoteItems.map(item => (
                      <tr key={item.id} className="border-t border-[#9E989D]/20 transition-all hover:bg-[#D8E0E0]/20">
                        <td className="p-2">
                          {item.productName}
                          <div className="text-[10px] text-[#9E989D]">{item.unit}</div>
                        </td>
                        {/* Qty column: enabled only for non-measure items */}
                        <td className="p-2">
                          <input
                            type="number"
                            min="0"
                            step="1"
                            value={item.quantity}
                            onChange={(e) => updateItem(item.id, 'quantity', e.target.value)}
                            disabled={item.usesMeasure}
                            className={`w-16 px-1 py-0.5 rounded border text-center text-sm transition-all focus:ring-1 focus:ring-[#2EABE0] ${
                              item.usesMeasure
                                ? 'bg-gray-100 text-gray-400 border-gray-300 cursor-not-allowed'
                                : 'bg-white border-[#9E989D]'
                            }`}
                          />
                        </td>
                        {/* Feet column: enabled only for measure-based items */}
                        <td className="p-2">
                          <input
                            type="number"
                            min="0"
                            step="any"
                            value={item.feet}
                            onChange={(e) => updateItem(item.id, 'feet', e.target.value)}
                            disabled={!item.usesMeasure}
                            className={`w-20 px-1 py-0.5 rounded border text-center text-sm transition-all focus:ring-1 focus:ring-[#2EABE0] ${
                              !item.usesMeasure
                                ? 'bg-gray-100 text-gray-400 border-gray-300 cursor-not-allowed'
                                : 'bg-white border-[#9E989D]'
                            }`}
                            placeholder="feet"
                          />
                        </td>
                        <td className="p-2">
                          <input
                            type="number"
                            min="1"
                            step="1"
                            value={item.coats}
                            onChange={(e) => updateItem(item.id, 'coats', e.target.value)}
                            className="w-16 px-1 py-0.5 rounded border border-[#9E989D] bg-white text-center text-sm transition-all focus:ring-1 focus:ring-[#2EABE0]"
                          />
                        </td>
                        <td className="p-2">${item.basePrice.toFixed(2)}</td>
                        <td className="p-2 font-semibold text-[#4E4B7C]">${item.subtotal.toFixed(2)}</td>
                        <td className="p-2">
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-[#F16F65] hover:text-red-700 transition-colors duration-200"
                          >
                            ❌
                          </button>
                        </td>
                      </tr>
                    ))}
                    <tr className="border-t border-[#9E989D]/30 font-bold bg-[#D8E0E0]/30">
                      <td colSpan="5" className="p-2 text-right">TOTAL</td>
                      <td className="p-2 text-lg text-[#8DC541]">${total.toFixed(2)}</td>
                      <td></td>
                    </tr>
                  </tbody>
                </table>
              )}
            </div>

            <div className="mt-4 flex gap-3 flex-wrap">
              <button
                onClick={saveQuote}
                disabled={quoteItems.length === 0 || !customer.trim()}
                className="bg-blue-500 hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed px-5 py-2 rounded-lg text-white hover:text-blue-500 font-bold shadow-md transition-all duration-200"
              >
                Save Quote 💾
              </button>
              <button
                onClick={() => {
                  setQuoteItems([]);
                  setCustomer('');
                }}
                className="bg-[#F16F65] hover:bg-[#F16F65]/80 px-4 py-2 rounded-lg text-white shadow transition-all duration-200"
              >
                Clear Quote
              </button>
            </div>

            <div className="mt-3 text-xs text-[#9E989D] border-t border-[#9E989D]/30 pt-2">
              💡 Subtotal = Base Price × (Qty or Feet) × Coats.  
              For "each/job" items, use Qty. For PSF/PLF items, use Feet.
            </div>
          </div>
        </div>

        {/* LEFT COLUMN (second on mobile): Product Catalog */}
        <div className="lg:w-1/2">
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-md border border-[#9E989D]/20 transition-all duration-300">
            <h2 className="text-2xl font-bold text-[#362B24] mb-2">📦 Product Catalog</h2>
            <div className="relative mb-4">
              <input
                type="text"
                placeholder="🔍 Search products in catalog..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-[#9E989D] bg-white text-[#362B24] focus:outline-none focus:ring-2 focus:ring-[#2EABE0] transition-all"
              />
            </div>

            {filteredCategories.length === 0 ? (
              <div className="bg-[#D8E0E0]/50 rounded-xl p-8 text-center text-[#9E989D] transition-all">
                No products match "{searchTerm}"
              </div>
            ) : (
              filteredCategories.map((category, idx) => (
                <div key={idx} className="mb-6">
                  <h3 className="text-lg font-bold text-white bg-blue-500 inline-block px-3 py-1 rounded-full mb-3 shadow-md text-sm transition-all">
                    {category.name}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {category.items.map((item, i) => (
                      <div
                        key={i}
                        className="bg-[#D8E0E0] rounded-xl p-3 shadow-sm border border-[#9E989D]/30 hover:shadow-md transition-all duration-200 transform hover:-translate-y-0.5"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-semibold text-[#362B24] text-sm">{item.name}</p>
                            <p className="text-xs text-[#9E989D]">
                              ${item.price.toFixed(2)} / {item.unit}
                            </p>
                            {item.note && <p className="text-xs text-[#4E4B7C] mt-1">📌 {item.note}</p>}
                          </div>
                          <button
                            onClick={() => addItemToQuote(item)}
                            className="bg-blue-500 hover:bg-white/80 text-white hover:text-blue-500 transition-all duration-200 text-xs px-2 py-1 rounded-lg shadow"
                          >
                            + Add
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;