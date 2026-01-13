import React from 'react';
import Image from 'next/image';

const ConfidentTrading = () => {
  return (
    <section className="bg-white py-[120px] px-5 sm:px-10 lg:px-20">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-[60px]">
          <h2 className="text-[48px] font-semibold leading-[1.2] tracking-[-0.01em] text-gray-900">
            On your way<br />
            <span className="text-gray-900">to confident trading</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 24/7 Support Card */}
          <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-[24px] overflow-hidden flex flex-col items-center relative min-h-[520px] pt-[60px] border border-sky-100">
            <div className="text-center px-10 mb-8 max-w-[340px] z-10">
              <h3 className="text-[24px] font-medium leading-[1.4] text-gray-900 mb-2">
                24/7 support<br />
                in your language
              </h3>
            </div>
            <div className="absolute inset-0 w-full h-full mt-auto flex items-end justify-center pointer-events-none">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/0ddf5541-e374-4f7a-8976-6e124e0f8b6b-olymptrade-com/assets/images/confident_support_bg-14.png"
                alt="24/7 Support background"
                width={590}
                height={460}
                className="object-contain object-bottom"
              />
            </div>
          </div>

          {/* Trading Signals Card */}
          <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-[24px] overflow-hidden flex flex-col items-center relative min-h-[520px] pt-[60px] border border-sky-100">
            <div className="text-center px-10 mb-8 max-w-[340px] z-10">
              <h3 className="text-[24px] font-medium leading-[1.4] text-gray-900 mb-2">
                Trading signals<span className="text-gray-500"> help you notice profitable trends</span>
              </h3>
            </div>
            <div className="flex-1 w-full bg-gradient-to-br from-sky-100/50 to-blue-100/50 flex items-center justify-center">
               <div className="w-[80%] h-[60%] border border-sky-200 rounded-xl bg-gradient-to-br from-white/80 to-sky-50/50 shadow-lg"></div>
            </div>
          </div>

          {/* Strategies Card */}
          <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-[24px] overflow-hidden flex flex-col items-center relative min-h-[520px] pt-[60px] border border-sky-100">
            <div className="text-center px-10 mb-8 max-w-[340px] z-10">
              <h3 className="text-[24px] font-medium leading-[1.4] text-gray-900 mb-4">
                Ready-to-use<br />
                trading strategies
              </h3>
              <a href="#" className="text-sky-500 text-[16px] font-semibold flex items-center justify-center gap-1 hover:brightness-110 transition-all">
                Try for free
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
            <div className="absolute inset-0 w-full h-full flex items-end justify-center pointer-events-none">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/0ddf5541-e374-4f7a-8976-6e124e0f8b6b-olymptrade-com/assets/images/confident_strategies_bg-15.png"
                alt="Trading strategies background"
                width={590}
                height={380}
                className="object-contain object-bottom"
              />
            </div>
          </div>

          {/* Learning Materials Card */}
          <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-[24px] overflow-hidden flex flex-col relative min-h-[520px] pt-[60px] border border-sky-100">
            <div className="text-center px-10 mb-8 z-10">
              <h3 className="text-[24px] font-medium leading-[1.4] text-gray-900 mb-4">
                In-app learning materials<br />
                and <span className="inline-flex items-center gap-1"><span className="text-red-600">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24" className="inline"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                </span> Youtube tutorials</span>
              </h3>
              <a href="#" className="text-sky-500 text-[16px] font-semibold flex items-center justify-center gap-1 hover:brightness-110 transition-all">
                Start learning
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
            
            <div className="mt-auto px-4 pb-4">
              <div className="flex gap-3 justify-center">
                <div className="w-[170px] aspect-[16/9] rounded-[16px] overflow-hidden border border-sky-200 relative group cursor-pointer shadow-md">
                  <Image
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/0ddf5541-e374-4f7a-8976-6e124e0f8b6b-olymptrade-com/assets/images/yt_preview_1-18.jpg"
                    alt="YouTube tutorial 1"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/0 transition-colors">
                     <div className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center shadow-lg">
                        <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-sky-500 border-b-[6px] border-b-transparent ml-1"></div>
                     </div>
                  </div>
                </div>
                <div className="w-[170px] aspect-[16/9] rounded-[16px] overflow-hidden border border-sky-200 relative group cursor-pointer translate-y-[-10px] shadow-md">
                  <Image
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/0ddf5541-e374-4f7a-8976-6e124e0f8b6b-olymptrade-com/assets/images/yt_preview_2-16.jpg"
                    alt="YouTube tutorial 2"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/0 transition-colors">
                     <div className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center shadow-lg">
                        <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-sky-500 border-b-[6px] border-b-transparent ml-1"></div>
                     </div>
                  </div>
                </div>
                <div className="w-[170px] aspect-[16/9] rounded-[16px] overflow-hidden border border-sky-200 relative group cursor-pointer shadow-md">
                  <Image
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/0ddf5541-e374-4f7a-8976-6e124e0f8b6b-olymptrade-com/assets/images/yt_preview_3-17.jpg"
                    alt="YouTube tutorial 3"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/0 transition-colors">
                     <div className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center shadow-lg">
                        <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-sky-500 border-b-[6px] border-b-transparent ml-1"></div>
                     </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConfidentTrading;
