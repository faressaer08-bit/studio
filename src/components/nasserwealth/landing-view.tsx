
"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';
import ReviewsCarousel from './reviews-carousel';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle } from 'lucide-react';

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
        className="w-[200px] h-[200px] sm:w-[250px] sm:h-[250px] rounded-full bg-gradient-to-br from-primary to-blue-700 flex items-center justify-center shadow-2xl shadow-primary/50 overflow-hidden"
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
      className="min-h-screen flex flex-col items-center justify-center px-4 py-12 gap-8 sm:gap-12"
    >
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl md:text-8xl font-black tracking-wider text-white mb-4 text-center"
        style={{ letterSpacing: '0.1em' }}
      >
        NASSERUSDT
      </motion.h1>
      
      <Circle onClick={handleCircleClick} />

      <Alert variant="destructive" className="max-w-2xl bg-destructive/10 border-destructive/50 text-destructive-foreground">
          <AlertTriangle className="h-5 w-5 !text-destructive" />
          <AlertTitle className="font-bold text-lg">تحذير هام</AlertTitle>
          <AlertDescription>
              لا ترسل هذا التطبيق إلى أي شخص آخر، فقد يتوقف عن العمل لجميع المستخدمين إذا قمت بذلك.
          </AlertDescription>
      </Alert>

      <div className="w-full max-w-4xl mt-12 sm:mt-20 text-center">
        <h2 className="text-4xl sm:text-5xl font-bold text-primary mb-8">شاهد كيف يعمل</h2>
        <div className="rounded-2xl overflow-hidden shadow-2xl border-2 border-primary/20 aspect-video">
             <video 
                src="https://videos.pexels.com/video-files/5495252/5495252-hd_1920_1080_25fps.mp4" 
                autoPlay 
                loop 
                muted 
                playsInline 
                className="w-full h-full object-cover"
            />
        </div>
      </div>

      <div className="w-full max-w-6xl mt-12 sm:mt-20 overflow-hidden">
         <h2 className="text-4xl sm:text-5xl font-bold text-primary text-center mb-12">تقييمات المستخدمين</h2>
         <ReviewsCarousel />
      </div>
    </motion.div>
  );
}
