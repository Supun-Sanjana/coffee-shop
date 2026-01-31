'use client'

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { menuItems } from '@/app/data/menu';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';

const ProductPage = () => {
  const params = useParams();
  const id = parseInt(params.id as string);
  const product = menuItems.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50">
        <div className="text-center">
          <h1 className="text-4xl font-serif font-bold text-amber-950 mb-4">Product Not Found</h1>
          <Link href="/" className="text-amber-600 hover:underline">Return Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-stone-50 min-h-screen">
      <Navbar />
      
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav className="flex mb-8 text-sm font-medium text-stone-500 max-w-5xl mx-auto">
            <Link href="/" className="hover:text-amber-700 transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/menu" className="hover:text-amber-700 transition-colors">Menu</Link>
            <span className="mx-2">/</span>
            <span className="text-amber-900">{product.name}</span>
          </nav>

          <div className="bg-white rounded-3xl shadow-xl overflow-hidden max-w-5xl mx-auto border border-stone-100">
            <div className="flex flex-col md:flex-row">
              {/* Product Image */}
              <div className="w-full md:w-1/2 relative h-[300px] sm:h-[400px] md:min-h-[500px]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  style={{ objectFit: 'cover' }}
                  priority
                />
              </div>

              {/* Product Info */}
              <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-bold uppercase tracking-widest">
                    {product.category}
                  </span>
                </div>
                
                <h1 className="text-4xl md:text-5xl font-serif font-bold text-amber-950 mb-4">
                  {product.name}
                </h1>
                
                <p className="text-2xl font-bold text-amber-700 mb-6">
                  {product.price}
                </p>
                
                <div className="prose prose-stone mb-8">
                  <p className="text-stone-600 leading-relaxed text-lg">
                    {product.longDescription}
                  </p>
                </div>

                <div className="bg-stone-50 rounded-2xl p-6 mb-8">
                  <h3 className="text-sm font-bold text-stone-400 uppercase tracking-widest mb-3">
                    Nutritional Info
                  </h3>
                  <p className="text-stone-700 font-medium">
                    {product.nutritional}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="w-full sm:flex-1 px-8 py-4 bg-amber-800 text-white rounded-xl font-bold hover:bg-amber-900 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 active:scale-95">
                    Add to Cart
                  </button>
                  <Link 
                    href="/#menu"
                    className="w-full sm:flex-1 px-8 py-4 bg-stone-100 text-stone-800 rounded-xl font-bold hover:bg-stone-200 transition-all text-center"
                  >
                    Back to Menu
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products Placeholder */}
          <div className="mt-20">
            <h2 className="text-2xl font-serif font-bold text-amber-950 mb-8 text-center">You Might Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {menuItems.filter(p => p.id !== id).slice(0, 3).map(item => (
                <Link key={item.id} href={`/product/${item.id}`} className="group">
                  <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative h-40">
                      <Image src={item.image} alt={item.name} fill style={{ objectFit: 'cover' }} />
                    </div>
                    <div className="p-4">
                      <h4 className="font-bold text-amber-900 group-hover:text-amber-600 transition-colors">{item.name}</h4>
                      <p className="text-amber-700 font-bold">{item.price}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductPage;
