import React, { useState } from "react";
import { FaHospitalAlt } from "react-icons/fa"; // Project Icon
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 ">
          <FaHospitalAlt size={28} />
          <span className="text-xl font-semibold">Hospital Alert Hub</span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-lg">
          <li><Link to="/" className="hover:text-gray-200">Home</Link></li>
          <li><Link to="/about" className="hover:text-gray-200">About</Link></li>
          <li><Link to="/contact" className="hover:text-gray-200">Contact</Link></li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="block md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <ul className="md:hidden bg-blue-500 text-white text-lg px-5 pb-3 space-y-2">
          <li><Link to="/" className="block py-1" onClick={() => setOpen(false)}>Home</Link></li>
          <li><Link to="/about" className="block py-1" onClick={() => setOpen(false)}>About</Link></li>
          <li><Link to="/contact" className="block py-1" onClick={() => setOpen(false)}>Contact</Link></li>
        </ul>
      )}
    </nav>
  );
}
