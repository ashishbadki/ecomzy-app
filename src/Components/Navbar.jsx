import React from 'react'
import { NavLink } from 'react-router-dom'
import { IoCart } from "react-icons/io5";
import { useSelector } from 'react-redux';
import EcommLogo from '../assets/EcommLogo.jpeg'
import EcommLogoAlt from '../assets/EcommLogoAlt.svg'

function Navbar() {
  const { cart } = useSelector((state) => state);

  // show total quantity in cart (sum of qty if present)
  const totalQty = cart.reduce((s, it) => s + (it.qty || 1), 0);

  return (
    <header className="w-full bg-gradient-to-r from-teal-700 via-cyan-600 to-sky-600 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-4">
          {/* small matching badge/logo */}
          <img src={EcommLogoAlt} alt="alt-logo" className="w-24 h-auto hidden sm:block" />
        </NavLink>

        <nav className="flex items-center gap-8">
          <NavLink to="/" className="text-white text-lg font-medium hover:text-sky-200 transition-colors">
            Home
          </NavLink>

          <NavLink to="/cart" className="relative flex items-center">
            <IoCart className="w-7 h-7 text-white hover:text-sky-200 transition-colors" />
            {totalQty > 0 && (
              <span className="absolute -top-2 -right-3 bg-rose-500 text-xs w-6 h-6 flex justify-center items-center rounded-full text-white font-semibold shadow-md">{totalQty}</span>
            )}
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar