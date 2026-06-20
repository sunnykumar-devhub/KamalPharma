'use client';
import React from 'react';
import { Activity, UserCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const Features = () => {
  return (
    <section className="relative z-20 -mt-24 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 shadow-[0_20px_50px_rgba(122,62,157,0.3)] rounded-[3rem] overflow-hidden">
        {/* Card 1: Medicine */}
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="bg-[#7A3E9D] p-12 text-white border-r border-white/10 text-center"
        >
          <div className="flex justify-center mb-6">
            <Activity size={56} className="text-white drop-shadow-lg" />
          </div>
          <h3 className="text-2xl font-black mb-4 uppercase tracking-tighter">Medicine</h3>
          <p className="text-white/90 text-xs mb-8 leading-relaxed font-medium">
            Professional medication management and quality pharmaceuticals for your health.
          </p>
          <a 
            href="https://wa.me/919570001222" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-xs font-black uppercase tracking-[0.2em] border-b-2 border-white pb-1 hover:text-secondary transition-colors inline-block"
          >
            Connect over WhatsApp →
          </a>
        </motion.div>

        {/* Card 2: Consultation */}
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="bg-[#5E2F7A] p-12 text-white text-center"
        >
          <div className="flex justify-center mb-6">
            <UserCheck size={56} className="text-white drop-shadow-lg" />
          </div>
          <h3 className="text-2xl font-black mb-4 uppercase tracking-tighter">Consultation</h3>
          <p className="text-white/90 text-xs mb-8 leading-relaxed font-medium">
            Expert medical advice from our professional pharmacists and staff.
          </p>
          <Link 
            href="/contact" 
            className="text-xs font-black uppercase tracking-[0.2em] border-b-2 border-white pb-1 hover:text-secondary transition-colors inline-block"
          >
            Contact Us →
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
