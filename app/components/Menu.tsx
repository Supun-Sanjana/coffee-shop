'use client'

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { menuItems } from '../data/menu';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const FadeIn = ({ children, className, delay = '' }: { children: React.ReactNode, className?: string, delay?: string }) => {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className={`animate-on-scroll fade-in-up ${isVisible ? 'is-visible' : ''} ${delay} ${className || ''}`}
    >
      {children}
    </div>
  );
};

const Menu = () => {
  return (
    <section id="menu" className="py-24 bg-stone-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-amber-950 mb-4">Our Favorites</h2>
          <div className="h-1 w-20 bg-amber-600 mx-auto rounded-full"></div>
          <p className="mt-4 text-stone-600 max-w-2xl mx-auto">
            Discover our most loved beverages and treats, crafted with passion and the finest ingredients.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {menuItems.slice(0, 4).map((item, index) => (
            <FadeIn key={item.id} delay={`delay-${(index % 4) * 100 + 100}`}>
              <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group h-full flex flex-col">
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    style={{ objectFit: 'cover' }}
                    className="group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col grow">
                  <h3 className="text-xl font-bold text-amber-900 mb-2">{item.name}</h3>
                  <p className="text-stone-600 text-sm mb-4 line-clamp-2">{item.description}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-lg font-bold text-amber-700">{item.price}</span>
                    <Link 
                      href={`/product/${item.id}`}
                      className="px-4 py-1.5 bg-amber-100 text-amber-800 rounded-full text-sm font-semibold hover:bg-amber-600 hover:text-white transition-all duration-300"
                    >
                      View
                    </Link>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="text-center">
          <Link 
            href="/menu"
            className="inline-block px-8 py-3 bg-amber-800 text-white rounded-full font-bold hover:bg-amber-900 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            View all products
          </Link>
        </FadeIn>
      </div>
    </section>
  );
};

export default Menu;
