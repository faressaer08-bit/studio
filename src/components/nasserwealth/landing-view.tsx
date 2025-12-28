
"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const Circle = ({ onClick, isExpanding }: { onClick: () => void; isExpanding: boolean }) => {
  return (
    <motion.div
      className="relative cursor-pointer"
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        className="w-[250px] h-[250px] rounded-full bg-gradient-to-br from-primary to-blue-700 flex items-center justify-center shadow-2xl shadow-primary/50 border-4 border-white overflow-hidden"
        animate={{
          scale: isExpanding ? 50 : 1,
        }}
        transition={{ duration: 1, ease: "easeInOut" }}
      >
        <motion.div
          className="text-white w-full h-full flex items-center justify-center relative"
          animate={{ opacity: isExpanding ? 0 : 1 }}
        >
          <Image src="https://i.postimg.cc/D4c1nGyN/photo-2025-11-28-21-43-52.jpg" alt="Nasserusdt Logo" fill style={{objectFit: 'cover'}} />
        </motion.div>
      </motion.div>
    </motion.div>
  );
};


export default function LandingView({ onComplete }: { onComplete: () => void }) {
  const [isExpanding, setIsExpanding] = useState(false);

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
      className="min-h-screen flex flex-col items-center justify-center px-4 gap-12"
    >
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-6xl md:text-8xl font-alt-headline text-white mb-4 text-center"
      >
        NASSERUSDT
      </motion.h1>
      
      <Circle onClick={handleCircleClick} isExpanding={isExpanding} />
    </motion.div>
  );
}
