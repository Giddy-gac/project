
import companyLogo from "./../NAVBAR/company-logo.png";
import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar () {
  const [menuOpen, setMenuOpen] =useState(false);

  return (
    <nav className="bg-white p-4">
        <div className="container mx-auto flex justify-between items-center">
          {/* <div className="flex text-black text-lg font-bold">
            
            Baloat Logistic
          </div> */}
          <div className="flex flex-col items-start md:items-center cursor-pointer">
                    <img src={companyLogo} alt="Logo" className="w-12 h-12 mb-1" />
                    <span className="font-bold text-lg">Logistic Co.</span>
          </div>
          
          {/* Hamburger button */}
          


          <button 
            className="md:hidden text-gray-300 focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {/* <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
              d="M4 6h16M4 12h16M4 18h16" />
            </svg> */}
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M4 6h16M4 12h16M4 18h16" 
                  />
              </svg>

          </button>


          {/* link */}
          <div className={`flex-col md:flex md:flex-row md:space-x-4 absolute md:static top-16 left-0 w-full md:w-auto font-semibold text-2xl bg-white md:bg-transparent transition-all duration-200 ease-in z-10 ${menuOpen ? 'flex' : 'hidden'}`}>
            {/* <Link to="/" className="block px-2 text-black hover:bg-black hover:text-white hover:rounded hover:underline-offset-4" onClick={() => setMenuOpen(false)}>Home</Link> */}
            <Link to="/" className="block px-2 text-black hover:rounded hover:underline" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to="/about" className="block px-2 text-black hover:rounded hover:underline">About Us</Link>
            <Link to="/service" className="">Service</Link>
            <Link to="/tracking" className="">Tracking</Link>
            <Link to="/contact" className="">Contact</Link>
            <Link to="/login" className=""><button>Login</button></Link>
          </div>
        </div>
    </nav>
  )
}

export default Navbar;