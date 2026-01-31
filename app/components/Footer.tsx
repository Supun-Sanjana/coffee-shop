'use client'
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-12 border-t border-stone-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <span className="text-2xl font-bold tracking-widest uppercase">
              Brew<span className="text-amber-500">Haven</span>
            </span>
          </div>
          
          <div className="flex space-x-6 mb-4 md:mb-0">
            <a href="#" className="text-stone-400 hover:text-white transition-colors">Instagram</a>
            <a href="#" className="text-stone-400 hover:text-white transition-colors">Twitter</a>
            <a href="#" className="text-stone-400 hover:text-white transition-colors">Facebook</a>
          </div>

          <div className="text-stone-500 text-sm">
            &copy; {new Date().getFullYear()} BrewHaven. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
