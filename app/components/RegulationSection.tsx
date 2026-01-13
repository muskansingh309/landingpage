import React from 'react';
import Image from 'next/image';

const RegulationSection = () => {
  const backgroundImage = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/0ddf5541-e374-4f7a-8976-6e124e0f8b6b-olymptrade-com/assets/images/regulation_bg_tablet-13.png";
  const regulationLogos = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/0ddf5541-e374-4f7a-8976-6e124e0f8b6b-olymptrade-com/assets/icons/regulation_icons-7.png";

  return (
    <section className="relative w-full overflow-hidden bg-white py-[120px]">
      {/* Background World Map Image */}
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-20 pointer-events-none">
        <div className="relative w-full h-full max-w-[1440px]">
          <Image
            src={backgroundImage}
            alt="World Map Background"
            fill
            className="object-contain"
            priority
          />
        </div>
      </div>

      <div className="container relative z-10 mx-auto px-5 text-center">
        {/* Section Heading */}
        <h2 className="mx-auto mt-0 mb-8 max-w-[800px] text-[48px] font-semibold leading-[1.2] tracking-[-0.01em] text-gray-900">
          Uptrender is a licensed and regulated online broker
        </h2>

        {/* Regulation Logos Container */}
        <div className="flex flex-col items-center justify-center gap-6">
          <div className="relative h-[48px] w-full max-w-[500px]">
            <Image
              src={regulationLogos}
              alt="Financial Authority Logos"
              fill
              className="object-contain"
            />
          </div>

          {/* Learn More Link */}
          <a
            href="#"
            className="flex items-center gap-1.5 text-[16px] font-medium text-sky-500 transition-opacity hover:opacity-80"
          >
            Learn more
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mt-0.5"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </a>
        </div>
      </div>

      {/* Subtle Blue Glow Effect */}
      <div className="absolute -bottom-1/2 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-sky-400/10 blur-[120px] pointer-events-none"></div>
    </section>
  );
};

export default RegulationSection;
