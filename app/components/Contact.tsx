'use client'
import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Contact = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: infoRef, isVisible: infoVisible } = useScrollAnimation();
  const { ref: formRef, isVisible: formVisible } = useScrollAnimation();

  return (
    <section id="contact" className="py-24 bg-stone-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={headerRef}
          className={`text-center mb-16 animate-on-scroll fade-in-up ${headerVisible ? 'is-visible' : ''}`}
        >
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-4">Visit Us</h2>
          <div className="h-1 w-20 bg-amber-500 mx-auto rounded-full"></div>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Info */}
          <div
            ref={infoRef}
            className={`w-full lg:w-1/3 bg-stone-800 p-8 rounded-2xl shadow-lg animate-on-scroll fade-in-up delay-200 ${infoVisible ? 'is-visible' : ''}`}
          >
            <h3 className="text-2xl font-bold mb-6 text-amber-400">Opening Hours</h3>
            <ul className="space-y-4 mb-8 text-stone-300">
              <li className="flex justify-between">
                <span>Mon - Fri</span>
                <span>7:00 AM - 8:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday</span>
                <span>8:00 AM - 9:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span>8:00 AM - 6:00 PM</span>
              </li>
            </ul>

            <h3 className="text-2xl font-bold mb-6 text-amber-400">Location</h3>
            <p className="text-stone-300 mb-2">123 Espresso Lane</p>
            <p className="text-stone-300 mb-2">Coffee City, CA 90210</p>
            <p className="text-stone-300">(555) 123-4567</p>
          </div>

          {/* Map View */}
          <div
            ref={formRef}
            className={`w-full lg:w-2/3 h-[450px] bg-white rounded-2xl shadow-lg border-4 border-white overflow-hidden animate-on-scroll fade-in-up delay-300 ${formVisible ? 'is-visible' : ''}`}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.715220367!2d-118.401104!3d34.07362!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bc04d6d147ab%3A0xd6c7c37915b44bcc!2sBeverly%20Hills%2C%20CA%2090210!5e0!3m2!1sen!2sus!4v1645821213271!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
