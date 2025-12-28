
"use client";

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { reviews } from '@/lib/reviews';
import { Card, CardContent } from '@/components/ui/card';

export default function ReviewsCarousel() {
    const extendedReviews = [...reviews, ...reviews, ...reviews];
    
    return (
        <div className="overflow-hidden w-full">
            <motion.div
                className="flex gap-6"
                animate={{ x: ['0%', '-100%'] }}
                transition={{
                    x: {
                        duration: 60,
                        repeat: Infinity,
                        repeatType: 'loop',
                        ease: 'linear',
                    },
                }}
            >
                {extendedReviews.map((review, i) => (
                    <Card key={i} className="min-w-[350px] rounded-2xl shadow-xl bg-secondary">
                        <CardContent className="p-6">
                            <div className="flex items-center gap-1 mb-3">
                                {[...Array(review.rating)].map((_, j) => (
                                    <Star key={j} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                                ))}
                            </div>
                            <p className="text-white font-semibold mb-2">{review.name}</p>
                            <p className="text-gray-300">{review.text}</p>
                        </CardContent>
                    </Card>
                ))}
            </motion.div>
        </div>
    );
}
