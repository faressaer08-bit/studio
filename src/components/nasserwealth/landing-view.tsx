
"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';
import ReviewsCarousel from './reviews-carousel';

const Circle = ({ onClick }: { onClick: () => void;}) => {
  return (
    <motion.div
      className="relative cursor-pointer"
      onClick={onClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    >
      <motion.div
        className="w-[250px] h-[250px] rounded-full bg-gradient-to-br from-primary to-blue-700 flex items-center justify-center shadow-2xl shadow-primary/50 overflow-hidden"
      >
        <motion.div
          className="text-white w-full h-full flex items-center justify-center relative"
        >
          <Image src="https://i.postimg.cc/gjCsyq9G/photo_2025_11_28_21_43_52.jpg" alt="Nasserusdt Logo" fill style={{objectFit: 'cover'}} />
        </motion.div>
      </motion.div>
    </motion.div>
  );
};


export default function LandingView({ onComplete }: { onComplete: () => void }) {

  const handleCircleClick = () => {
    onComplete();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col items-center justify-center px-4 py-12 gap-12"
    >
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-6xl md:text-8xl font-black tracking-wider text-white mb-4 text-center"
        style={{ letterSpacing: '0.1em' }}
      >
        NASSERUSDT
      </motion.h1>
      
      <Circle onClick={handleCircleClick} />

      <div className="w-full max-w-6xl mt-20 overflow-hidden">
         <h2 className="text-5xl font-bold text-primary text-center mb-12">تقييمات المستخدمين</h2>
         <ReviewsCarousel />
      </div>
    </motion.div>
  );
}
