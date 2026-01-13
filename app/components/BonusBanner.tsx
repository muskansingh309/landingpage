import React from 'react';
import Image from 'next/image';

const BonusBanner = () => {
  return (
    <section className="relative w-full py-[120px] bg-gradient-to-b from-white to-sky-50 flex justify-center items-center overflow-hidden">
      {/* Container with glowing effect */}
      <div className="relative group max-w-[1200px] w-full px-5">
        {/* The main blue glow backdrop */}
        <div 
          className="absolute inset-0 bg-sky-400 opacity-20 blur-[100px] rounded-full scale-75 pointer-events-none"
        />
        
        {/* The Card */}
        <div className="relative z-10 w-full min-h-[440px] bg-white border border-sky-100 rounded-[24px] overflow-hidden flex flex-col md:flex-row items-center justify-between p-10 md:p-16 shadow-xl shadow-sky-100/50">
          
          {/* Content side */}
          <div className="flex-1 z-20 text-left max-w-[500px]">
            <h2 className="text-gray-900 font-bold leading-[1.1] mb-4">
              <span className="block text-[48px] md:text-[64px]">Bonus</span>
              <span className="block text-[48px] md:text-[64px] text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-blue-600">up to 100%</span>
            </h2>
            
            <p className="text-[18px] md:text-[20px] text-gray-600 font-normal leading-relaxed mb-10 max-w-[380px]">
              Supercharge your funds with a deposit bonus, and unlock a withdrawable reward
            </p>
            
            <a 
              href="#"
              className="inline-flex items-center justify-center px-10 py-4 bg-gradient-to-r from-sky-500 to-blue-600 text-white font-semibold text-[16px] rounded-full hover:shadow-[0_0_20px_rgba(56,189,248,0.4)] transition-all duration-300 transform hover:scale-105 active:scale-95"
            >
              Claim now
              <svg className="ml-2 w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14m-7-7 7 7-7 7" />
              </svg>
            </a>
          </div>

          {/* Visual side with 3D Assets */}
          <div className="relative flex-1 flex justify-center items-center mt-12 md:mt-0 h-[300px] md:h-full w-full">
            <div className="relative w-full h-full min-h-[350px]">
              <Image
                src="https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=1000&auto=format&fit=crop"
                alt="Bonus 3D Illustration"
                fill
                className="object-contain object-center md:object-right opacity-80"
                priority
              />
            </div>
            
            {/* Additional floating glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-sky-400 opacity-10 blur-[120px] rounded-full pointer-events-none" />
          </div>

          {/* Close Icon */}
          <button className="absolute top-6 right-6 text-gray-300 hover:text-gray-500 transition-colors">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Outer card glow ornaments */}
        <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-sky-400 opacity-20 blur-[80px] rounded-full pointer-events-none" />
        <div className="absolute -top-10 -left-10 w-64 h-64 bg-blue-400 opacity-10 blur-[80px] rounded-full pointer-events-none" />
      </div>
    </section>
  );
};

export default BonusBanner;
