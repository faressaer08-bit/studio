
"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
    // This value would ideally be stored server-side to be consistent for all users.
    // For this example, we'll use localStorage to persist it across reloads for a single user.
    const startTime = localStorage.getItem('countdownStartTime');
    const startPlaces = 800;
    const decreaseRatePerHour = 3;

    let initialTime;
    if (startTime) {
      initialTime = new Date(parseInt(startTime, 10));
    } else {
      initialTime = new Date();
      localStorage.setItem('countdownStartTime', initialTime.getTime().toString());
    }

    const calculatePlaces = () => {
      const now = new Date();
      // Use floating point for hours to get more precise countdown
      const hoursPassed = (now.getTime() - initialTime.getTime()) / (1000 * 60 * 60);
      const placesDecreased = Math.floor(hoursPassed * decreaseRatePerHour);
      const currentPlaces = Math.max(0, startPlaces - placesDecreased);
      setPlacesLeft(currentPlaces);
    };

    calculatePlaces();
    // Update every second to make the countdown feel more responsive, 
    // even though the value only changes significantly every 20 minutes (for 1 place)
    const interval = setInterval(calculatePlaces, 1000 * 60); // Update every minute for better performance

    return () => clearInterval(interval);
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
        transition={{ delay: 0.2 }}
        className="bg-yellow-400 text-gray-900 font-bold text-xl py-2 px-6 rounded-full shadow-lg mb-12 flex flex-col items-center"
      >
        <span>تبقى أماكن فقط للانضمام إلينا!</span>
        <div className="h-10 overflow-hidden relative w-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={placesLeft}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -30, opacity: 0 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="absolute inset-0 flex items-center justify-center text-2xl font-mono"
            >
              {placesLeft}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
      <Circle onClick={handleCircleClick} isExpanding={isExpanding} />
    </motion.div>
  );
}
