// import { useState, useEffect } from 'react';
// import { useApp } from '../context/AppContext';
// import { useNavigate } from 'react-router-dom';

// const NewQuotePage = () => {
//   const { addQuote } = useApp();
//   const navigate = useNavigate();
//   const [customer, setCustomer] = useState('');
//   const [quoteItems, setQuoteItems] = useState([]);

//   useEffect(() => {
//     const pending = sessionStorage.getItem('pendingProduct');
//     if (pending) {
//       const product = JSON.parse(pending);
//       addItemToQuote(product);
//       sessionStorage.removeItem('pendingProduct');
//     }
//   }, []);

//   const addItemToQuote = (product) => {
//     const newItem = {
//       id: Date.now() + Math.random(),
//       productName: product.name,
//       basePrice: product.price,
//       unit: product.unit,
//       quantity: 1,
//       coats: 1,
//       subtotal: product.price * 1 * 1
//     };
//     setQuoteItems(prev => [...prev, newItem]);
//   };

//   const updateItem = (id, field, value) => {
//     setQuoteItems(prev => prev.map(item => {
//       if (item.id !== id) return item;
//       const updated = { ...item, [field]: parseFloat(value) || 0 };
//       updated.subtotal = updated.basePrice * updated.quantity * updated.coats;
//       return updated;
//     }));
//   };

//   const removeItem = (id) => {
//     setQuoteItems(prev => prev.filter(item => item.id !== id));
//   };

//   const total = quoteItems.reduce((sum, item) => sum + item.subtotal, 0);

//   const saveQuote = () => {
//     if (!customer.trim() || quoteItems.length === 0) {
//       alert('Please enter customer name and add at least one item');
//       return;
//     }
//     addQuote({
//       customer: customer.trim(),
//       items: quoteItems,
//       total
//     });
//     setCustomer('');
//     setQuoteItems([]);
//     navigate('/quotes');
//   };

//   return (
//     <div className="container mx-auto px-4 py-8">
//       <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 mb-8 shadow-md border border-[#9E989D]/20">
//         <h2 className="text-2xl font-bold text-[#362B24] mb-4">✏️ New Quote</h2>

//         <div className="mb-6">
//           <label className="block text-[#362B24] font-medium mb-1">Customer name</label>
//           <input
//             type="text"
//             value={customer}
//             onChange={(e) => setCustomer(e.target.value)}
//             className="w-full md:w-1/2 px-4 py-2 rounded-lg bg-white border border-[#9E989D] focus:outline-none focus:ring-2 focus:ring-[#2EABE0] text-[#362B24]"
//             placeholder="e.g. John Smith"
//           />
//         </div>

//         <div className="overflow-x-auto">
//           {quoteItems.length === 0 ? (
//             <div className="text-center py-8 text-[#9E989D] bg-[#D8E0E0]/30 rounded-xl">
//               <p>No items added yet.</p>
//               <p className="text-sm">Go to the <span className="text-[#4E4B7C] font-semibold">Catalog</span> and click "Add" on any product.</p>
//             </div>
//           ) : (
//             <table className="w-full text-[#362B24] border border-[#9E989D]/40 rounded-lg bg-white/50">
//               <thead className="bg-[#4E4B7C]/10">
//                 <tr>
//                   <th className="p-3 text-left">Product</th>
//                   <th className="p-3">Qty</th>
//                   <th className="p-3">Coats</th>
//                   <th className="p-3">Unit price</th>
//                   <th className="p-3">Subtotal</th>
//                   <th className="p-3"></th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {quoteItems.map(item => (
//                   <tr key={item.id} className="border-t border-[#9E989D]/20">
//                     <td className="p-3">
//                       {item.productName}
//                       <div className="text-xs text-[#9E989D]">{item.unit}</div>
//                     </td>
//                     <td className="p-3">
//                       <input
//                         type="number"
//                         min="0"
//                         step="1"
//                         value={item.quantity}
//                         onChange={(e) => updateItem(item.id, 'quantity', e.target.value)}
//                         className="w-20 px-2 py-1 rounded border border-[#9E989D] bg-white text-center"
//                       />
//                     </td>
//                     <td className="p-3">
//                       <input
//                         type="number"
//                         min="1"
//                         step="1"
//                         value={item.coats}
//                         onChange={(e) => updateItem(item.id, 'coats', e.target.value)}
//                         className="w-20 px-2 py-1 rounded border border-[#9E989D] bg-white text-center"
//                       />
//                       <div className="text-[10px] text-[#9E989D]">multiplier</div>
//                     </td>
//                     <td className="p-3">${item.basePrice.toFixed(2)}</td>
//                     <td className="p-3 font-semibold text-[#4E4B7C]">${item.subtotal.toFixed(2)}</td>
//                     <td className="p-3">
//                       <button onClick={() => removeItem(item.id)} className="text-[#F16F65] hover:text-red-700">
//                         ❌
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//                 <tr className="border-t border-[#9E989D]/30 font-bold bg-[#D8E0E0]/30">
//                   <td colSpan="4" className="p-3 text-right text-lg">TOTAL</td>
//                   <td className="p-3 text-xl text-[#8DC541]">${total.toFixed(2)}</td>
//                   <td></td>
//                 </tr>
//               </tbody>
//             </table>
//           )}
//         </div>

//         <div className="mt-6 flex gap-4 flex-wrap">
//           <button
//             onClick={saveQuote}
//             disabled={quoteItems.length === 0 || !customer.trim()}
//             className="bg-[#8DC541] hover:bg-[#8DC541]/80 disabled:opacity-50 disabled:cursor-not-allowed px-8 py-2 rounded-lg text-white font-bold text-lg transition shadow-md"
//           >
//             Save Quote 💾
//           </button>
//           <button
//             onClick={() => navigate('/')}
//             className="bg-[#F16F65] hover:bg-[#F16F65]/80 px-6 py-2 rounded-lg text-white font-medium shadow"
//           >
//             Back to Catalog
//           </button>
//         </div>

//         <div className="mt-4 text-xs text-[#9E989D] border-t border-[#9E989D]/30 pt-3">
//           💡 <strong className="text-[#362B24]">How it works:</strong> Subtotal = Base Price × Quantity × Coats.  
//           For staining or multi‑coat jobs, simply increase the "Coats" number.
//         </div>
//       </div>
//     </div>
//   );
// };

// export default NewQuotePage;