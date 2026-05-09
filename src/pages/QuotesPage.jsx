import { useApp } from '../context/AppContext';
import QuoteCard from '../components/QuoteCard';

const QuotesPage = () => {
  const { quotes, deleteQuote } = useApp();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 mb-6 shadow-md border border-[#9E989D]/20">
        <h2 className="text-2xl font-bold text-[#362B24]">📋 Quote History</h2>
        <p className="text-[#9E989D]">{quotes.length} saved quote(s)</p>
      </div>

      {quotes.length === 0 ? (
        <div className="bg-[#D8E0E0]/50 rounded-xl p-8 text-center text-[#9E989D] shadow">
          No quotes yet. Start by creating a new quote.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quotes.map(quote => (
            <QuoteCard key={quote.id} quote={quote} onDelete={deleteQuote} />
          ))}
        </div>
      )}
    </div>
  );
};

export default QuotesPage;