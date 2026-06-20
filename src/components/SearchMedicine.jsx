'use client';
import React from 'react';
import { Search, Filter, Pill, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const SearchMedicine = () => {
  return (
    <section className="section-padding bg-white">
      <div className="bg-gradient-to-br from-[#7A3E9D] to-[#3B1E4D] rounded-[4rem] p-12 lg:p-20 relative overflow-hidden shadow-2xl">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-5 blur-[100px]"></div>
        
        <div className="relative z-10 flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 text-center lg:text-left">
            <h2 className="text-4xl lg:text-6xl font-black text-white mb-6 leading-tight">
              Explore Our <br /> Generic Medicines
            </h2>
            <p className="text-white/80 text-sm mb-10 max-w-lg leading-relaxed">
              We offer high-quality generic medications at affordable prices. 
              Find the essential pharmaceuticals you need for your daily healthcare.
            </p>
          </div>

          <div className="flex-1 grid grid-cols-2 gap-4">
            {['Paracetamol', 'Ibuprofen', 'Cetirizine', 'Amoxicillin'].map((cat, i) => (
              <motion.a 
                key={i}
                href={`https://wa.me/919570001222?text=Hi,%20I%20am%20interested%20in%20buying%20${cat}.%20Is%20it%20available?`}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-3xl cursor-pointer group block"
              >
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-[#7A3E9D] mb-6 group-hover:bg-[#7A3E9D] group-hover:text-white transition-all">
                  <Pill size={24} />
                </div>
                <h4 className="text-white font-black text-lg mb-2">{cat}</h4>
                <div className="flex items-center text-white/60 text-[10px] font-bold tracking-widest uppercase">
                  Explore <ChevronRight size={14} />
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SearchMedicine;
