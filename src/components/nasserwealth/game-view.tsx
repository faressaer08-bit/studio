
"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import type { Game } from '@/lib/types';

export default function GameView({ onGameSelect }: { onGameSelect: (game: Game) => void }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex items-center justify-center px-4 py-12"
        >
            <div className="max-w-4xl w-full">
                <h2 className="text-4xl md:text-5xl font-bold text-primary text-center mb-12">اختر اللعبة</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <motion.div
                        whileHover={{ scale: 1.05, y: -10 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Button
                            onClick={() => onGameSelect('apples')}
                            className="bg-background rounded-3xl p-6 sm:p-12 shadow-2xl text-center hover:shadow-3xl transition-all border-4 border-transparent hover:border-primary h-auto w-full flex-col"
                            variant="outline"
                        >
                            <div className="w-full h-48 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center mb-6 relative overflow-hidden">
                               <Image src="https://i.postimg.cc/fyT9p8dp/Capture_d_%C3%A9cran_2025_12_28_234227.jpg" alt="Apple of Fortune" fill style={{objectFit: 'cover'}} />
                            </div>
                            <h3 className="text-2xl sm:text-3xl font-bold text-white">تفاح الحظ</h3>
                            <p className="text-gray-400 mt-2">Apple of Fortune</p>
                        </Button>
                    </motion.div>

                    <motion.div
                        whileHover={{ scale: 1.05, y: -10 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Button
                            onClick={() => onGameSelect('crash')}
                            className="bg-background rounded-3xl p-6 sm:p-12 shadow-2xl text-center hover:shadow-3xl transition-all border-4 border-transparent hover:border-primary h-auto w-full flex-col"
                            variant="outline"
                        >
                             <div className="w-full h-48 bg-gradient-to-br from-yellow-400 to-orange-600 rounded-2xl flex items-center justify-center mb-6 relative overflow-hidden">
                                <Image src="https://i.postimg.cc/prcT3qWk/blog_crash_1xbet_interlinking_comparison_AO.webp" alt="Crash Game" fill style={{objectFit: 'cover'}} />
                            </div>
                            <h3 className="text-2xl sm:text-3xl font-bold text-white">كراش</h3>
                            <p className="text-gray-400 mt-2">Crash</p>
                        </Button>
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
}
