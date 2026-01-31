'use client'
import React from 'react';
import Image from 'next/image';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const About = () => {
  const { ref: imgRef, isVisible: imgVisible } = useScrollAnimation();
  const { ref: textRef, isVisible: textVisible } = useScrollAnimation();

  return (
    <section id="about" className="py-10 px-3 sm:px-6 lg:px-8 bg-white overflow-hidden flex flex-col justify-center items-center sm:flex-row">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-20 w-full">

          {/* Image */}
          <div
            ref={imgRef}
            className={`sm:ml-0 ml-26 w-full  h-64 sm:h-80 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl animate-on-scroll fade-in-left ${imgVisible ? 'is-visible' : ''}`}
          >
            <Image
              src="/about-interior.png"
              alt="Cozy Cafe Interior"
              fill
              style={{ objectFit: 'cover' }}
              className="hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* Text */}
          <div
            ref={textRef}
            className={`mx-auto w-full text-center`}
          >
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-amber-950 mb-6">
              More Than Just a <span className="text-amber-600">Coffee Shop</span>
            </h2>
            <p className="text-lg text-stone-700 mb-6 leading-relaxed">
              At BrewHaven, we believe that coffee is an art form. Founded in 2010 by barista champion Elena Rossi, our mission has always been to serve the perfect cup in a space that feels like home.
            </p>
            <p className="text-lg text-stone-700 mb-8 leading-relaxed">
              We source our beans directly from sustainable farms and roast them in small batches to preserve their unique flavor profiles. Whether you're here for a quick morning pick-me-up or a long afternoon of reading, you're part of our family.
            </p>
            <button className="px-8 py-3 border-2 border-amber-900 text-amber-900 font-semibold rounded-full hover:bg-amber-900 hover:text-white transition-colors duration-300">
              Read Our Story
            </button>
          </div>

        </div>

      </div>
    </section >
  );
};

export default About;
