'use client';

import React from 'react';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';

const WithdrawalsExperience: React.FC = () => {
  return (
    <section className="bg-white text-gray-900 py-[60px] md:py-[120px] overflow-hidden">
      <div className="container mx-auto px-5">
        
        {/* Quick withdrawal Section */}
        <div className="relative mb-[120px]">
          {/* Payment Logos Background/Decor */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[1000px] flex flex-wrap justify-center items-center gap-10 md:gap-20 opacity-20 pointer-events-none -z-0">
            <div className="text-[24px] font-bold text-gray-400 flex items-center gap-2">
              BYBIT <span className="text-[14px] bg-gray-400 text-white px-1 rounded-sm">PAY</span>
            </div>
            <div className="text-[24px] font-bold text-gray-400 flex items-center gap-2">
              BINANCE <span className="text-[14px] bg-gray-400 text-white px-1 rounded-sm">PAY</span>
            </div>
            <div className="text-[20px] font-bold text-gray-400 flex items-center gap-2">
              tether <span className="text-[10px] border border-gray-400 rounded-full px-1">USDT (TON)</span>
            </div>
            <div className="text-[20px] font-bold text-gray-400 flex items-center gap-2">
              tether <span className="text-[10px] border border-gray-400 rounded-full px-1">USDT (BEP20)</span>
            </div>
          </div>

          {/* Foreground Title */}
          <div className="relative z-10 text-center flex flex-col items-center">
            <h2 className="text-[32px] md:text-[48px] font-semibold leading-[1.2] tracking-tight mb-4 text-gray-900">
              Quick withdrawal <br />
              with local payment options
            </h2>
            <a 
              href="#" 
              className="text-sky-500 hover:text-sky-600 transition-colors flex items-center gap-1 text-[16px] font-medium"
            >
              Show all 23 <ChevronRight className="w-4 h-4" />
            </a>
          </div>

          {/* Bottom Card Image Reference */}
          <div className="mt-10 flex justify-center opacity-80">
            <div className="relative w-full max-w-[800px] aspect-[16/6]">
               <div className="absolute left-[10%] bottom-0 transform rotate-[-15deg]">
                 <div className="bg-white p-4 rounded-xl border border-sky-100 shadow-xl flex items-center gap-4">
                    <div className="w-10 h-6 bg-gradient-to-r from-sky-400 to-blue-500 rounded-sm"></div>
                    <div>
                      <div className="text-[12px] text-gray-400 uppercase">Bank</div>
                      <div className="text-[14px] font-semibold text-gray-900">Cards</div>
                    </div>
                 </div>
               </div>
               <div className="absolute right-[10%] bottom-5 transform rotate-[10deg]">
                  <div className="bg-white p-4 rounded-xl border border-sky-100 shadow-xl flex items-center gap-4">
                    <div className="w-8 h-8 bg-sky-100 rounded-full flex items-center justify-center font-bold text-[10px] text-sky-600">₮</div>
                    <div>
                      <div className="text-[12px] text-gray-400">tether</div>
                      <div className="text-[14px] font-semibold uppercase text-gray-900">USDT (TRC20)</div>
                    </div>
                 </div>
               </div>
            </div>
          </div>
        </div>

        {/* Smooth trading experience Section */}
        <div className="pt-20">
          <div className="text-center mb-16">
            <h2 className="text-[32px] md:text-[48px] font-semibold tracking-tight text-gray-400">
              Smooth trading experience
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[1000px] mx-auto">
            
            {/* Profitability Card */}
            <div className="bg-gradient-to-br from-sky-50 to-blue-50 border border-sky-100 rounded-[24px] p-10 h-[400px] flex flex-col justify-between overflow-hidden relative group">
              <div className="z-10 text-center">
                <h3 className="text-[20px] font-medium text-gray-900 mb-2">
                  Increased profitability
                </h3>
                <p className="text-[18px] text-gray-500">
                  of up to 93%
                </p>
              </div>
              
              <div className="absolute inset-0 flex items-end justify-center pointer-events-none">
                <Image 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/0ddf5541-e374-4f7a-8976-6e124e0f8b6b-olymptrade-com/assets/images/experience_profit_bg-20.png"
                  alt="Profit percentage 3D render"
                  width={400}
                  height={300}
                  className="object-contain w-full h-auto transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>

            {/* Trading Advice Card */}
            <div className="bg-gradient-to-br from-sky-50 to-blue-50 border border-sky-100 rounded-[24px] p-10 h-[400px] flex flex-col justify-between overflow-hidden relative group">
              <div className="z-10 text-center">
                <h3 className="text-[20px] font-medium text-gray-900 mb-2">
                  Personal trading advice
                </h3>
                <p className="text-[18px] text-gray-500">
                  from experts
                </p>
              </div>

              {/* Background Glow Effect */}
              <div className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-sky-400/10 blur-[100px] rounded-full pointer-events-none"></div>
              
              <div className="mt-8 space-y-4 px-4 z-10 w-full">
                <div className="bg-white p-4 rounded-xl border border-sky-100 shadow-md opacity-80">
                  <div className="w-12 h-2 bg-sky-300 rounded-full mb-2"></div>
                  <div className="w-full h-2 bg-gray-200 rounded-full"></div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-sky-100 shadow-md opacity-60 translate-x-4">
                  <div className="w-12 h-2 bg-sky-300 rounded-full mb-2"></div>
                  <div className="w-2/3 h-2 bg-gray-200 rounded-full"></div>
                </div>
              </div>
            </div>

          </div>

          {/* Small Feature Grid below */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 max-w-[800px] mx-auto mt-20 text-center">
            <div>
              <p className="text-gray-500 text-[16px] mb-1">Deposit just $10 to start trading</p>
            </div>
            <div>
              <p className="text-gray-500 text-[16px] mb-1">24/7 local assets</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WithdrawalsExperience;
