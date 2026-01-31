'use client'
// app/components/Hero.tsx
import React from 'react';
import Image from 'next/image';

const Hero = () => {
  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden bg-black">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-image.png"
          alt="Artisan Coffee"
          fill
          style={{ objectFit: 'cover' }}
          quality={100}
          priority
          className="opacity-70"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/60 via-transparent to-black/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-4 animate-fade-in-up drop-shadow-lg font-serif">
          Freshly Brewed Coffee, <br className="hidden sm:block" />
          <span className="text-amber-500">Made with Love</span>
        </h1>
        <p className="mt-4 text-xl sm:text-2xl text-gray-200 max-w-3xl mx-auto drop-shadow-md font-light">
          Experience the warmth and aroma of authentic artisan coffee.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-4 sm:px-0">
          <a 
            href="https://maps.google.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-3 bg-amber-600 hover:bg-amber-700 text-white text-lg font-semibold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-amber-600/50 flex items-center justify-center"
          >
            Visit us
          </a>
          <a 
            href="#menu"
            className="w-full sm:w-auto px-8 py-3 bg-transparent border-2 border-white hover:bg-white/10 text-white text-lg font-semibold rounded-full transition-all duration-300 backdrop-blur-sm flex items-center justify-center"
          >
            Our Menu
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
