const QuoteCard = ({ quote, onDelete }) => {
  return (
    <div className="bg-[#D8E0E0] rounded-2xl shadow-lg overflow-hidden border border-[#9E989D]/30 transition-transform hover:scale-[1.02]">
      <div className="p-5">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-bold text-[#362B24] mb-1">{quote.customer}</h3>
            <p className="text-[#9E989D] text-sm">📅 {quote.date}</p>
          </div>
          <button
            onClick={() => onDelete(quote.id)}
            className="text-[#F16F65] hover:text-red-700 transition"
            aria-label="Delete"
          >
            🗑️
          </button>
        </div>

        <div className="my-3">
          <p className="text-[#9E989D] text-sm">Total items: {quote.items.length}</p>
          <p className="text-3xl font-bold text-[#4E4B7C] mt-1">${quote.total.toFixed(2)}</p>
        </div>

        <details className="text-sm text-[#362B24] border-t border-[#9E989D]/30 pt-2 mt-2">
          <summary className="cursor-pointer hover:text-[#4E4B7C] font-medium">View details</summary>
          <div className="mt-2 space-y-1">
            {quote.items.map((item, idx) => (
              <div key={idx} className="flex justify-between">
                <span>{item.productName}</span>
                <span className="font-mono">${item.subtotal.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </details>
      </div>
    </div>
  );
};

export default QuoteCard;