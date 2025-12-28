
"use client";

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, animate } from 'framer-motion';
import Image from 'next/image';

// Configuration for the countdown
const CONFIG = {
    startingPlaces: 800,
    minimumPlaces: 5,
    decreaseInterval: 45000, // 45 seconds in milliseconds
    decreaseAmount: 1,
};

const Circle = ({ onClick, isExpanding }: { onClick: () => void; isExpanding: boolean }) => {
  return (
    <motion.div
      className="relative cursor-pointer"
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        className="w-[250px] h-[250px] rounded-full bg-gradient-to-br from-primary to-blue-700 flex items-center justify-center shadow-2xl border-4 border-white overflow-hidden"
        animate={{
          scale: isExpanding ? 50 : 1,
        }}
        transition={{ duration: 1, ease: "easeInOut" }}
      >
        <motion.div
          className="text-white p-8 w-full h-full flex items-center justify-center"
          animate={{ opacity: isExpanding ? 0 : 1 }}
        >
          <Image src="https://i.postimg.cc/D4c1nGyN/photo-2025-11-28-21-43-52.jpg" alt="Nasserusdt Logo" width={200} height={200} className="object-contain" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

const Counter = ({ to }: { to: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const previousValue = useRef<number | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const from = previousValue.current ?? to;
    
    // Only animate if the value has changed
    if (from !== to) {
        const controls = animate(from, to, {
          duration: 1.5,
          ease: "easeInOut",
          onUpdate(value) {
            node.textContent = Math.round(value).toString();
          },
        });
        // Store the new value for the next render
        previousValue.current = to;
        return () => controls.stop();
    } else {
        // If the value hasn't changed, just set the text content
        node.textContent = to.toString();
    }
  }, [to]);

  return <div ref={ref} />;
}

export default function LandingView({ onComplete }: { onComplete: () => void }) {
  const [isExpanding, setIsExpanding] = useState(false);
  const [placesLeft, setPlacesLeft] = useState(CONFIG.startingPlaces);

  useEffect(() => {
    const getInitialTime = (): number => {
      const storedTime = localStorage.getItem('countdownStartTime');
      if (storedTime) {
        return parseInt(storedTime, 10);
      }
      const newTime = Date.now();
      localStorage.setItem('countdownStartTime', newTime.toString());
      return newTime;
    };

    const initialTime = getInitialTime();

    const calculatePlaces = () => {
      const timePassed = Date.now() - initialTime;
      const intervalsPassed = Math.floor(timePassed / CONFIG.decreaseInterval);
      const placesDecreased = intervalsPassed * CONFIG.decreaseAmount;
      const currentPlaces = Math.max(CONFIG.minimumPlaces, CONFIG.startingPlaces - placesDecreased);
      setPlacesLeft(currentPlaces);
    };

    calculatePlaces(); // Initial calculation
    const interval = setInterval(calculatePlaces, CONFIG.decreaseInterval); 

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
        className="text-6xl md:text-8xl font-headline text-primary mb-4 text-center"
      >
        NASSERUSDT
      </motion.h1>
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-primary text-primary-foreground font-bold text-xl py-2 px-6 rounded-xl shadow-lg mb-12 flex flex-col items-center justify-center h-20"
      >
        <div className="text-sm font-headline">المقاعد المتبقية</div>
        <div className="text-3xl font-headline">
            <Counter to={placesLeft} />
        </div>
      </motion.div>
      <Circle onClick={handleCircleClick} isExpanding={isExpanding} />
    </motion.div>
  );
}
