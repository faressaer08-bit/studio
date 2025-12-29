
"use client";

import { motion } from 'framer-motion';
import { Loader, Phone, Instagram, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function ConfirmationView({ onComplete }: { onComplete: () => void }) {
    const [timeLeft, setTimeLeft] = useState(10 * 60); // 10 minutes in seconds
    const [isComplete, setIsComplete] = useState(false);

    useEffect(() => {
        if (timeLeft === 0) {
            setIsComplete(true);
            onComplete();
            return;
        }

        const timer = setInterval(() => {
            setTimeLeft(prevTime => prevTime - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft, onComplete]);

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex items-center justify-center p-4"
        >
            <div className="max-w-2xl w-full text-center bg-secondary p-6 sm:p-12 rounded-3xl shadow-2xl">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    className="mb-8 inline-block"
                >
                    <Loader className="w-16 h-16 sm:w-24 sm:h-24 text-primary" />
                </motion.div>

                <h2 className="text-3xl sm:text-5xl font-bold text-white mb-6">جاري تأكيد الدفع...</h2>

                <p className="text-base sm:text-lg text-gray-300 mb-6 max-w-md mx-auto">
                    سيتم مراجعة طلبك والتحقق من عملية الدفع. سيتم تفعيل حسابك قريباً.
                </p>
                
                <div className="text-4xl sm:text-6xl font-bold text-primary font-mono mb-10">
                    {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                </div>


                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: isComplete ? 1 : 0, y: isComplete ? 0 : 20 }}
                    transition={{ delay: isComplete ? 0 : 1 }}
                >
                     <Button onClick={onComplete} disabled={!isComplete} className="py-3 sm:py-4 h-auto rounded-xl font-bold text-base sm:text-lg shadow-lg">
                        بدء اللعب <ArrowRight />
                    </Button>
                </motion.div>


                <div className="bg-background/50 rounded-2xl p-4 sm:p-8 border border-border mt-10">
                    <h3 className="text-xl sm:text-2xl font-bold text-primary mb-6">هل تواجه مشكلة؟</h3>
                    <p className="text-gray-400 mb-6">إذا واجهتك أي مشكلة أو كان لديك استفسار، تواصل معنا عبر:</p>
                    <div className="flex flex-col md:flex-row justify-center items-center gap-6">
                        <Link href="https://www.instagram.com/nasserusdt/" passHref target="_blank">
                             <Button variant="outline" className="w-full md:w-auto h-auto py-3 px-6 text-base sm:text-lg font-semibold border-2 border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white">
                                <Instagram className="w-5 h-5 sm:w-6 sm:h-6 ml-2" />
                                انستغرام
                            </Button>
                        </Link>
                         <div className="flex items-center gap-3 bg-green-500/10 border-2 border-green-500 rounded-xl px-4 sm:px-6 py-3">
                            <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-green-400" />
                            <span className="text-base sm:text-lg font-bold text-white tracking-widest">0772269762</span>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
