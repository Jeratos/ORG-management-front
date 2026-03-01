"use client";

import { useState } from "react";
import Link from "next/link";
import { FiMenu, FiX } from "react-icons/fi";
import StarBorder from './StarBorder'
  


export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-linear-to-bl from-gray-950  to-purple-700 shadow-2xl rounded-b-2xl">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-3 px-5">
        
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl md:text-3xl font-bold text-white active:scale-95 transition-transform duration-150"
        >
          ORG Management
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-6">
          {["About", "Services", "Contact"].map((item) => (
            <li
              key={item}
              className="text-lg text-white font-light cursor-pointer 
              hover:scale-105 hover:shadow-lg
              active:scale-95
              transition-all duration-200"
            >
              {item}
            </li>
          ))}
        </ul>

        {/* Desktop Auth */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/auth/login"
            className="text-white text-lg active:scale-95 transition-transform duration-150"
          >
            Login
          </Link>

          <Link
            href="/auth/register"
            className=""
          >
          <StarBorder
  as="button"
  className=""
  color="white"
  speed="6s"
>
get started
</StarBorder>

          </Link>
        </div>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white text-2xl active:scale-90 transition-transform duration-150"
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col items-center gap-4 py-4 bg-gray-800 text-white">
          {["About", "Services", "Contact"].map((item) => (
            <p
              key={item}
              className="text-lg cursor-pointer
              hover:scale-105
              active:scale-95
              transition-all duration-200"
            >
              {item}
            </p>
          ))}

        

          <Link
            href="/auth/login"
            className="bg-white text-black px-4 py-2 rounded-lg
            active:scale-95
            transition-all duration-200"
          >
            Register
          </Link>
          
        </div>
      </div>
    </header>
  );
}