import { Link } from 'react-router-dom';
import LogoAP from "../assets/LogoAP.png";

const Header = () => {
  return (
    <header className="bg-blue-500 backdrop-blur-md shadow-lg border-b border-[#FAEF0E]/30">
      <div className="container mx-auto px-4 py-4 flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center font-bold text-white text-xl shadow-md">
            <div className="w-10 h-10 bg-whtie rounded-full flex items-center justify-center font-bold text-white text-xl shadow-md">
              <img
                src={LogoAP}
                alt="Logo"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </div>
          <h1 className="text-xl md:text-2xl font-bold text-white">
            Avid<span className="text-black">Panting</span>
          </h1>
        </div>

        <nav className="flex gap-4 text-white">
          <Link to="/" className="hover:text-[#FAEF0E] transition font-medium">Catalog</Link>
          {/* <Link to="/new-quote" className="hover:text-[#FAEF0E] transition font-medium">New Quote</Link> */}
          <Link to="/quotes" className="hover:text-[#FAEF0E] transition font-medium">History</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;