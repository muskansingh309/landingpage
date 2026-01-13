'use client';

import React from 'react';

const GlobalCommunity: React.FC = () => {
  return (
    <section className="bg-gradient-to-b from-white to-sky-50 text-gray-900 py-[60px] md:py-[120px] overflow-hidden">
      <div className="container mx-auto px-5">
        <div className="grid md:grid-cols-2 gap-12 max-w-[1000px] mx-auto items-center">
          
          {/* Left - Text Content */}
          <div className="text-center md:text-left">
            <h2 className="text-[40px] md:text-[56px] font-semibold tracking-tight leading-[1.1] mb-6 text-gray-900">
              Global<br />
              community<br />
              of traders
            </h2>
            <p className="text-gray-500 text-[18px] leading-relaxed max-w-[400px] mx-auto md:mx-0">
              Join a worldwide network of traders
              who rely on our platform for success.
            </p>
          </div>

          {/* Right - Stats */}
          <div className="flex flex-col gap-10 md:gap-16">
            <div className="text-center md:text-right">
              <p className="text-[64px] md:text-[80px] font-semibold leading-none tracking-tighter bg-gradient-to-r from-sky-500 to-blue-500 bg-clip-text text-transparent">
                100
                <span className="text-[32px] md:text-[48px]">+</span>
              </p>
              <p className="text-gray-500 text-[16px] mt-2">countries with verified active traders</p>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-[64px] md:text-[80px] font-semibold leading-none tracking-tighter bg-gradient-to-r from-sky-500 to-blue-500 bg-clip-text text-transparent">
                80M<span className="text-[32px] md:text-[48px]">+</span>
              </p>
              <p className="text-gray-500 text-[16px] mt-2">accounts</p>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-[64px] md:text-[80px] font-semibold leading-none tracking-tighter bg-gradient-to-r from-sky-500 to-blue-500 bg-clip-text text-transparent">
                $45M<span className="text-[32px] md:text-[48px]">+</span>
              </p>
              <p className="text-gray-500 text-[16px] mt-2">paid in bonuses to platform members</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GlobalCommunity;
