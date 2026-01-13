'use client';

import React from 'react';
import Image from 'next/image';
import { Star, ChevronRight } from 'lucide-react';

const TestimonialsAwards: React.FC = () => {
  return (
    <section className="bg-white text-gray-900 py-[60px] md:py-[120px] overflow-hidden">
      <div className="container mx-auto px-5">
        <div className="grid md:grid-cols-2 gap-12 max-w-[1100px] mx-auto">

          {/* Left - Reviews */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-sky-500 text-sky-500" />
                ))}
              </div>
              <span className="text-[14px] text-gray-500">2150 Reviews</span>
            </div>

            <h3 className="text-[32px] md:text-[40px] font-semibold leading-[1.2] tracking-tight mb-6 text-gray-900">
              Trusted by traders<br />
              worldwide
            </h3>

            <div className="space-y-4">
              {/* Review Card 1 */}
              <div className="bg-gradient-to-br from-sky-50 to-blue-50 border border-sky-100 p-6 rounded-2xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-sky-200 flex items-center justify-center text-[14px] font-semibold text-sky-700">A</div>
                  <div>
                    <p className="text-gray-900 font-medium">Amanda K.</p>
                    <p className="text-[12px] text-gray-400">Verified User</p>
                  </div>
                </div>
                <p className="text-gray-600 text-[14px] leading-relaxed">
                  "This platform has been a game-changer for my trading journey. The interface is intuitive, and the educational resources helped me understand the market better."
                </p>
              </div>

              {/* Review Card 2 */}
              <div className="bg-gradient-to-br from-sky-50 to-blue-50 border border-sky-100 p-6 rounded-2xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-blue-200 flex items-center justify-center text-[14px] font-semibold text-blue-700">M</div>
                  <div>
                    <p className="text-gray-900 font-medium">Michael R.</p>
                    <p className="text-[12px] text-gray-400">Verified User</p>
                  </div>
                </div>
                <p className="text-gray-600 text-[14px] leading-relaxed">
                  "Fast withdrawals and excellent customer support. I've been using it for 3 years and never had any issues."
                </p>
              </div>
            </div>

            <a
              href="#"
              className="text-sky-500 hover:text-sky-600 transition-colors flex items-center gap-1 text-[14px] font-medium mt-6"
            >
              See all reviews <ChevronRight className="w-4 h-4" />
            </a>
          </div>

          {/* Right - Awards */}
          <div>
            <h3 className="text-[32px] md:text-[40px] font-semibold leading-[1.2] tracking-tight mb-8 text-gray-900">
              Award-winning<br />
              platform
            </h3>

            <div className="grid grid-cols-2 gap-6">
              {/* Award 1 */}
              <div className="bg-gradient-to-br from-sky-50 to-blue-50 border border-sky-100 p-6 rounded-2xl flex flex-col items-center text-center">
                <div className="w-16 h-16 mb-4 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center">
                    <span className="text-white text-[20px] font-bold">★</span>
                  </div>
                </div>
                <p className="text-[12px] text-gray-500 mb-1">2024</p>
                <p className="text-[14px] font-medium text-gray-900">Best Trading Platform</p>
              </div>

              {/* Award 2 */}
              <div className="bg-gradient-to-br from-sky-50 to-blue-50 border border-sky-100 p-6 rounded-2xl flex flex-col items-center text-center">
                <div className="w-16 h-16 mb-4 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center">
                    <span className="text-white text-[20px] font-bold">✦</span>
                  </div>
                </div>
                <p className="text-[12px] text-gray-500 mb-1">2023</p>
                <p className="text-[14px] font-medium text-gray-900">Innovation Award</p>
              </div>

              {/* Award 3 */}
              <div className="bg-gradient-to-br from-sky-50 to-blue-50 border border-sky-100 p-6 rounded-2xl flex flex-col items-center text-center">
                <div className="w-16 h-16 mb-4 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-400 to-sky-500 flex items-center justify-center">
                    <span className="text-white text-[20px] font-bold">◆</span>
                  </div>
                </div>
                <p className="text-[12px] text-gray-500 mb-1">2022</p>
                <p className="text-[14px] font-medium text-gray-900">Best Mobile App</p>
              </div>

              {/* Award 4 */}
              <div className="bg-gradient-to-br from-sky-50 to-blue-50 border border-sky-100 p-6 rounded-2xl flex flex-col items-center text-center">
                <div className="w-16 h-16 mb-4 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-sky-400 to-cyan-500 flex items-center justify-center">
                    <span className="text-white text-[20px] font-bold">♦</span>
                  </div>
                </div>
                <p className="text-[12px] text-gray-500 mb-1">2021</p>
                <p className="text-[14px] font-medium text-gray-900">Customer Choice</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsAwards;
