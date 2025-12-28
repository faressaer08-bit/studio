
"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { NasserusdtIcon } from './icons';

const Circle = ({ onClick, isExpanding }: { onClick: () => void; isExpanding: boolean }) => {
  return (
    <motion.div
      className="relative cursor-pointer"
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        className="w-[250px] h-[250px] rounded-full bg-gradient-to-br from-primary to-blue-700 flex items-center justify-center shadow-2xl border-4 border-white"
        animate={{
          scale: isExpanding ? 50 : 1,
        }}
        transition={{ duration: 1, ease: "easeInOut" }}
      >
        <motion.div
          className="text-white"
          animate={{ opacity: isExpanding ? 0 : 1 }}
        >
          <NasserusdtIcon className="w-24 h-24" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default function LandingView({ onComplete }: { onComplete: () => void }) {
  const [isExpanding, setIsExpanding] = useState(false);
  const [placesLeft, setPlacesLeft] = useState(800);

  useEffect(() => {
    const startDate = new Date('2024-07-20'); 
    const today = new Date();
    const daysPassed = Math.floor((today.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
    const initialPlaces = 850;
    const decreaseRate = 2;
    const currentPlaces = Math.max(0, initialPlaces - (daysPassed * decreaseRate) - Math.floor(Math.random() * 5));
    setPlacesLeft(currentPlaces);
  }, []);

  const handleCircleClick = () => {
    setIsExpanding(true);
    setTimeout(() => {
      onComplete();
    }, 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col items-center justify-center px-4"
    >
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-6xl md:text-8xl font-bold text-primary mb-4 text-center"
      >
        NASSERUSDT
      </motion.h1>
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-yellow-400 text-gray-900 font-bold text-xl py-2 px-6 rounded-full shadow-lg mb-8"
      >
        تبقى {placesLeft} أماكن فقط للانضمام إلينا!
      </motion.div>
      <motion.p
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-2xl text-gray-700 mb-12 text-center"
      >
        انقر للبدء
      </motion.p>
      <Circle onClick={handleCircleClick} isExpanding={isExpanding} />
    </motion.div>
  );
}
