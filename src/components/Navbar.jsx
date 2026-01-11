import React, { useState } from 'react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50 px-6 py-3 flex justify-between items-center border-b border-orange-100">
      <div 
        onClick={() => scrollToSection('home')}
        className="text-2xl font-serif font-bold text-red-800 cursor-pointer flex items-center gap-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-amber-500">
          <path fillRule="evenodd" d="M19.916 4.626a.75.75 0 01.208 1.04l-9 13.5a.75.75 0 01-1.154.114l-6-6a.75.75 0 011.06-1.06l5.353 5.353 8.493-12.739a.75.75 0 011.04-.208z" clipRule="evenodd" />
        </svg> S & P
      </div>
      
      {/* Desktop Menu */}
      <div className="hidden md:flex gap-8 text-stone-800 font-medium font-serif">
        <button onClick={() => scrollToSection('home')} className="hover:text-red-600 transition-colors">Home</button>
        <button onClick={() => scrollToSection('couple')} className="hover:text-red-600 transition-colors">Couple</button>
        <button onClick={() => scrollToSection('events')} className="hover:text-red-600 transition-colors">Events</button>
        <button onClick={() => scrollToSection('venue')} className="hover:text-red-600 transition-colors">Venue</button>
      </div>

      {/* Mobile Menu Button */}
      <button className="md:hidden text-2xl text-red-800" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? '✕' : '☰'}
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-xl border-t border-orange-100 flex flex-col items-center py-6 gap-6 md:hidden font-serif text-lg">
           <button onClick={() => scrollToSection('home')}>Home</button>
           <button onClick={() => scrollToSection('couple')}>Couple</button>
           <button onClick={() => scrollToSection('events')}>Events</button>
           <button onClick={() => scrollToSection('venue')}>Venue</button>
        </div>
      )}
    </nav>
  )
}

export default Navbar
