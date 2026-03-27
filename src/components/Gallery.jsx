import { motion } from 'framer-motion';

export default function Gallery() {
  const images = [
    { id: 1, rotation: -3, bubbleText: "Top Scorer!" },
    { id: 2, rotation: 2, bubbleText: "Great Job!" },
    { id: 3, rotation: -2, bubbleText: "Awesome!" },
    { id: 4, rotation: 4, bubbleText: "Super!" },
  ];

  return (
    <section id="gallery" className="py-24 relative overflow-hidden bg-[#FFD100]">
      {/* Comic Burst Background */}
      <div className="absolute inset-0 z-0 opacity-20" style={{
        backgroundImage: `repeating-conic-gradient(from 0deg, transparent 0deg 15deg, #000 15deg 30deg)`
      }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            className="inline-block relative"
          >
            <h2 className="text-5xl md:text-6xl font-black text-white italic tracking-wider" style={{ textShadow: '4px 4px 0px #000, -2px -2px 0px #000, 2px -2px 0px #000, -2px 2px 0px #000, 2px 2px 0px #000' }}>
              STUDENTS GALLERY!
            </h2>
            {/* Comic burst accents */}
            <div className="absolute -top-6 -right-8 w-12 h-12 bg-red-500 rounded-full border-4 border-black border-dashed animate-spin-slow"></div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8 mt-12">
          {images.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 50, rotate: index % 2 === 0 ? -10 : 10 }}
              whileInView={{ opacity: 1, y: 0, rotate: item.rotation }}
              viewport={{ once: true }}
              transition={{ type: "spring", bounce: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, rotate: 0 }}
              className="relative group cursor-pointer"
            >
              {/* The Photo Frame - Comic Style (Thick borders with sharp block shadows) */}
              <div className="bg-white border-4 border-black p-3 pb-12 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-transform">
                <div className="bg-gray-200 aspect-square border-4 border-black relative overflow-hidden flex items-center justify-center">
                  <span className="text-black/30 font-bold text-xl">Photo {item.id}</span>
                  {/* Comic Action lines overlay inside photo */}
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPjxyZWN0IHdpZHRoPSI4IiBoZWlnaHQ9IjgiIGZpbGw9IiNmZmYiPjwvbcmVjdD48cGF0aCBkPSJNMCAwTDggOFpNOCAwTDAgOFoiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLXdpZHRoPSIxIiBvcGFjaXR5PSIwLjEiLz48L3N2Zz4=')]"></div>
                </div>
              </div>

              {/* The Orange Speech Bubble Overlay */}
              <div className="absolute -top-6 -right-4 md:-right-6 z-20">
                <div className="relative">
                   <div className="bg-[#FF5500] border-4 border-black text-white font-black px-4 py-2 text-lg lg:text-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rotate-3">
                     {item.bubbleText}
                   </div>
                   {/* Speech bubble pointer */}
                   <div className="absolute -bottom-3 left-4 w-6 h-6 bg-[#FF5500] border-r-4 border-b-4 border-black" style={{ clipPath: 'polygon(100% 0, 0 100%, 100% 100%)' }}></div>
                </div>
              </div>

              {/* Decorative graphic elements around the card */}
              <div className="absolute -bottom-4 -left-4 w-8 h-8 text-black opacity-0 group-hover:opacity-100 transition-opacity">
                <svg viewBox="0 0 100 100" fill="currentColor">
                  <path d="M50 0 L60 40 L100 50 L60 60 L50 100 L40 60 L0 50 L40 40 Z" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
