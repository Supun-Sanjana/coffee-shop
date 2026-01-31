'use client'

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { menuItems } from '../data/menu';

const MenuPage = () => {
  const categories = Array.from(new Set(menuItems.map(item => item.category)));

  return (
    <div className="bg-stone-50 min-h-screen">
      <Navbar />
      
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-amber-950 mb-4">Our Full Menu</h1>
            <div className="h-1.5 w-24 bg-amber-600 mx-auto rounded-full mb-6"></div>
            <p className="text-stone-600 max-w-2xl mx-auto text-lg">
              Explore our complete selection of artisanal coffees, premium teas, and freshly baked pastries.
            </p>
          </div>

          {categories.map(category => (
            <div key={category} className="mb-20">
              <div className="flex items-center mb-10">
                <h2 className="text-2xl font-serif font-bold text-amber-900 mr-6">{category}</h2>
                <div className="h-px grow bg-stone-200"></div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {menuItems.filter(item => item.category === category).map(item => (
                  <div key={item.id} className="bg-white rounded-3xl shadow-sm border border-stone-100 overflow-hidden hover:shadow-xl transition-all duration-300 group flex flex-col h-full">
                    <div className="relative h-56 w-full">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        style={{ objectFit: 'cover' }}
                        className="group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full shadow-sm">
                        <span className="text-amber-800 font-bold">{item.price}</span>
                      </div>
                    </div>
                    
                    <div className="p-8 grow flex flex-col">
                      <h3 className="text-2xl font-bold text-amber-950 mb-3">{item.name}</h3>
                      <p className="text-stone-500 mb-8 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                      
                      <Link 
                        href={`/product/${item.id}`}
                        className="mt-auto block w-full text-center py-4 bg-stone-50 text-amber-900 font-bold rounded-2xl hover:bg-amber-800 hover:text-white transition-all duration-300 border border-stone-200 hover:border-amber-800"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="bg-amber-950 rounded-[3rem] p-12 text-center text-white mt-20 relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl font-serif font-bold mb-4">Ready to Order?</h2>
              <p className="text-amber-200 mb-8 max-w-xl mx-auto">
                Visit us for the full experience, or order ahead for a quick pickup.
              </p>
              <Link 
                href="/#contact"
                className="inline-block px-10 py-4 bg-amber-600 text-white font-bold rounded-full hover:bg-amber-700 transition-all shadow-lg"
              >
                Contact Us Now
              </Link>
            </div>
           
            {/* Simple decorative element */}
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-amber-900/30 rounded-full blur-3xl"></div>
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-amber-900/40 rounded-full blur-3xl"></div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default MenuPage;
