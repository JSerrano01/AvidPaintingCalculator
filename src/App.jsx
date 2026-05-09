import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Header from './components/Header';
import ProductsPage from './pages/ProductsPage';
// import NewQuotePage from './pages/NewQuotePage';
import QuotesPage from './pages/QuotesPage';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-white">
          <Header />
          <Routes>
            <Route path="/" element={<ProductsPage />} />
            {/* <Route path="/new-quote" element={<NewQuotePage />} /> */}
            <Route path="/quotes" element={<QuotesPage />} />
          </Routes>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;