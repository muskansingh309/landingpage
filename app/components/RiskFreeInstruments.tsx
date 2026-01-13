import React from 'react';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';

const RiskFreeInstruments = () => {
  return (
    <section className="bg-white py-[120px] overflow-hidden">
      <div className="container mx-auto px-5 lg:max-w-[1240px]">
        {/* Header */}
        <div className="text-center mb-[60px]">
          <h2 className="text-[32px] md:text-[48px] font-semibold tracking-[-0.01em] leading-[1.2] text-gray-900 max-w-[800px] mx-auto">
            Explore trading with risk-free instruments
          </h2>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Demo Account Card (Large Horizontal) */}
          <div className="md:col-span-2 bg-gradient-to-br from-sky-50 to-blue-50 rounded-[24px] overflow-hidden relative group border border-sky-100 min-h-[480px] flex items-center">
            <div className="relative z-10 p-10 md:p-14 w-full md:w-[50%] flex flex-col items-start text-left">
              <h3 className="text-[28px] md:text-[32px] font-medium leading-[1.2] mb-8 text-gray-900">
                Demo account designed for practice
              </h3>
              <a 
                href="#" 
                className="bg-gradient-to-r from-sky-500 to-blue-500 text-white px-8 py-4 rounded-full font-semibold text-[16px] mb-4 hover:shadow-[0_0_20px_rgba(56,189,248,0.4)] transition-all duration-300"
              >
                Try now
              </a>
              <a href="#" className="flex items-center text-gray-500 hover:text-sky-600 transition-colors text-[16px] group/link">
                Learn more <ChevronRight className="ml-1 w-4 h-4 transition-transform group-hover/link:translate-x-1" />
              </a>
            </div>
            <div className="absolute top-0 right-0 w-full h-full md:w-[60%] flex items-center justify-end">
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/0ddf5541-e374-4f7a-8976-6e124e0f8b6b-olymptrade-com/assets/images/instruments_demo_bg-9.png"
                alt="Demo account 3D illustration"
                width={800}
                height={600}
                className="object-contain object-right w-full h-full"
                priority
              />
            </div>
          </div>

          {/* Risk-free trades Small Card */}
          <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-[24px] overflow-hidden relative border border-sky-100 min-h-[440px] flex flex-col">
            <div className="p-10 text-center">
              <h3 className="text-[20px] md:text-[24px] font-medium leading-[1.4] mb-4 text-gray-900">
                Risk-free trades allow you to trade confidently
              </h3>
              <a href="#" className="flex items-center justify-center text-gray-500 hover:text-sky-600 transition-colors text-[16px] group">
                Learn more <ChevronRight className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
            <div className="mt-auto relative w-full h-[240px]">
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/0ddf5541-e374-4f7a-8976-6e124e0f8b6b-olymptrade-com/assets/images/instruments_risk_desk-10.png"
                alt="Risk-free trades"
                fill
                className="object-contain object-bottom p-4"
              />
            </div>
          </div>

          {/* Insured deposits Small Card */}
          <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-[24px] overflow-hidden relative border border-sky-100 min-h-[440px] flex flex-col">
            <div className="p-10 text-center">
              <h3 className="text-[20px] md:text-[24px] font-medium leading-[1.4] mb-4 text-gray-900">
                Insured deposits
              </h3>
              <a href="#" className="flex items-center justify-center text-gray-500 hover:text-sky-600 transition-colors text-[16px] group">
                Learn more <ChevronRight className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
            <div className="mt-auto relative w-full h-[240px] flex justify-center">
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/0ddf5541-e374-4f7a-8976-6e124e0f8b6b-olymptrade-com/assets/images/instruments_deposits_bg-11.png"
                alt="Insured deposits"
                width={300}
                height={200}
                className="object-contain object-bottom"
              />
            </div>
          </div>

          {/* Negative Balance Protection (Large Detailed Card) */}
          <div className="md:col-span-2 bg-gradient-to-br from-sky-50 to-blue-50 rounded-[24px] overflow-hidden relative border border-sky-100 min-h-[480px] flex flex-col items-center">
            <div className="p-10 md:pt-14 md:px-14 text-center max-w-[600px] z-10">
              <h3 className="text-[24px] md:text-[32px] font-medium leading-[1.2] text-gray-900">
                Negative balance protection <span className="inline-flex relative top-[2px] w-12 h-6 bg-sky-100 rounded-full mx-2 items-center"><span className="w-5 h-5 bg-sky-500 rounded-full ml-auto mr-1 shadow-[0_0_8px_rgba(56,189,248,0.6)]"></span></span> so you only risk your trade amount
              </h3>
            </div>
            <div className="mt-auto relative w-full h-[320px]">
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/0ddf5541-e374-4f7a-8976-6e124e0f8b6b-olymptrade-com/assets/images/instruments_protection_bg-12.png"
                alt="Negative balance protection shield"
                fill
                className="object-contain object-bottom pb-4"
              />
            </div>
          </div>
        </div>

        {/* Final Description Section */}
        <div className="mt-24 text-center max-w-[800px] mx-auto px-4">
          <h2 className="text-[28px] md:text-[36px] font-semibold leading-[1.3] text-gray-800 mb-6">
            You choose the amount and duration of your trade
          </h2>
          <p className="text-gray-500 text-[18px] leading-relaxed">
            Open trades starting with as little as $1 with durations as low as 5 seconds
          </p>
        </div>
      </div>
    </section>
  );
};

export default RiskFreeInstruments;
