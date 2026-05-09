import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [quotes, setQuotes] = useState(() => {
    const saved = localStorage.getItem('quotes');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('quotes', JSON.stringify(quotes));
  }, [quotes]);

  const addQuote = (quote) => {
    const newQuote = {
      id: Date.now(),
      ...quote,
      date: new Date().toISOString().slice(0, 10)
    };
    setQuotes(prev => [newQuote, ...prev]);
  };

  const deleteQuote = (id) => {
    setQuotes(prev => prev.filter(q => q.id !== id));
  };

  return (
    <AppContext.Provider value={{ quotes, addQuote, deleteQuote }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);