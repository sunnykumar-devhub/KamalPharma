'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import Image from 'next/image';

const reviews = [
  {
    name: 'Rahul Kumar',
    role: 'Local Resident',
    image: 'https://images.unsplash.com/photo-1624561172888-ac93c696e10c?q=80&w=200&auto=format&fit=crop',
    content: 'Very reliable store on Govind Mitra Road. Almost all medicines are available here. Friendly behavior of staff and owner.',
    stars: 5
  },
  {
    name: 'Amit Singh',
    role: 'Regular Customer',
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?q=80&w=200&auto=format&fit=crop',
    content: 'Best wholesale shop on Govind Mitra Road. The rates are very genuine compared to others in Patna.',
    stars: 5
  },
  {
    name: 'Priyanka Kumari',
    role: "Patient's Daughter",
    image: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=200&auto=format&fit=crop',
    content: 'Genuine medicines and very fast service. They helped me get emergency life-saving drugs on time.',
    stars: 5
  }
];

const Reviews = () => {
  return (
    <section className="section-padding bg-gray-50 overflow-hidden">
      <div className="text-center mb-16">
        <p className="text-[#7A3E9D] font-black uppercase tracking-[0.3em] text-[10px] mb-4">Patient Stories</p>
        <h2 className="text-4xl lg:text-5xl font-black text-[#3B1E4D]">What Our Clients Say</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {reviews.map((review, index) => (
          <motion.div
            key={review.name}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-white p-10 rounded-[3rem] shadow-xl relative group hover:-translate-y-2 transition-all duration-500"
          >
            <div className="absolute top-8 right-10 text-[#F3E8FF] group-hover:text-[#7A3E9D] transition-colors">
              <Quote size={60} fill="currentColor" />
            </div>
            
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-lg border-2 border-[#7A3E9D] relative">
                <Image 
                  src={review.image} 
                  alt={review.name} 
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h4 className="font-black text-[#3B1E4D]">{review.name}</h4>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{review.role}</p>
              </div>
            </div>

            <div className="flex space-x-1 mb-6">
              {[...Array(review.stars)].map((_, i) => (
                <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
              ))}
            </div>

            <p className="text-gray-500 text-xs leading-relaxed italic">
              "{review.content}"
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Reviews;
