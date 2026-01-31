"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "Home", href: "#hero" },
  { name: "Menu", href: "#menu" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  // Handle Scroll Transparency
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock Body Scroll when Mobile Menu is Open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [mobileMenuOpen]);

  // Smooth Scroll Handler
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false); 

    const targetId = href.replace("#", "");
    const elem = document.getElementById(targetId);
    
    if (elem) {
      const headerOffset = 80;
      const elementPosition = elem.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b border-transparent ${
        scrolled || mobileMenuOpen || !isHome
          ? "bg-amber-950/90 backdrop-blur-md shadow-lg py-3 border-amber-900/30"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Logo */}
        <Link 
          href="/" 
          className="z-10 text-2xl font-bold text-white tracking-widest uppercase relative"
          onClick={() => setMobileMenuOpen(false)}
        >
          Brew<span className="text-amber-500">Haven</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="group relative text-white hover:text-amber-400 transition-colors duration-200 text-sm font-medium uppercase tracking-wider"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
          
          <a 
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-amber-600/30 transform hover:-translate-y-0.5"
          >
            Visit us
          </a>
        </div>

        {/* Mobile Menu Button (Hamburger/Close) */}
        {/* DYNAMIC COLOR: White when closed, Dark when open (to see against white drawer) */}
        <div className="md:hidden z-60 relative">
          <button 
            aria-label="Toggle Menu"
            className={`p-2 focus:outline-none transition-colors duration-300 ${
              mobileMenuOpen ? "text-stone-800 hover:text-amber-600" : "text-white hover:text-amber-500"
            }`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu Backdrop */}
        <div 
          className={`fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden z-40 ${
            mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
          onClick={() => setMobileMenuOpen(false)}
        />

        {/* Mobile Menu Drawer - Solid White, Full Height */}
        <div 
          className={`fixed top-0 right-0 h-screen w-4/5 max-w-sm z-50 shadow-2xl bg-white border-l border-stone-200 transform transition-transform duration-500 cubic-bezier(0.16, 1, 0.3, 1) md:hidden ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex flex-col h-full pt-28 px-8 pb-8">
            <div className="flex flex-col space-y-6 items-center justify-center grow">
              {navLinks.map((link, index) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  // CHANGED: Dark text for white background
                  className="text-2xl text-stone-800 hover:text-amber-600 font-serif font-bold transition-all duration-300 transform"
                  style={{ 
                    transitionDelay: `${mobileMenuOpen ? index * 100 : 0}ms`,
                    opacity: mobileMenuOpen ? 1 : 0,
                    transform: mobileMenuOpen ? 'translateX(0)' : 'translateX(20px)'
                  }}
                >
                  {link.name}
                </a>
              ))}
              
              <a 
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 px-10 py-3 bg-amber-600 hover:bg-amber-700 text-white text-lg font-semibold rounded-full transition-all duration-300 shadow-lg w-full flex items-center justify-center"
                style={{ 
                  transitionDelay: `${mobileMenuOpen ? navLinks.length * 100 : 0}ms`,
                  opacity: mobileMenuOpen ? 1 : 0,
                }}
              >
                Visit us
              </a>
            </div>
            
            {/* CHANGED: Footer text colors for white background */}
            <div className="text-center border-t border-stone-200 pt-8">
              <p className="mb-4 uppercase tracking-widest text-[10px] font-semibold text-stone-400">Follow Us</p>
              <div className="flex justify-center space-x-8">
                {['IG', 'FB', 'TW'].map((social) => (
                  <a key={social} href="#" className="text-stone-400 hover:text-amber-600 transition-colors font-medium">
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;