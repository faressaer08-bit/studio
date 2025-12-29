
"use client";

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { reviews } from '@/lib/reviews';
import { Card, CardContent } from '@/components/ui/card';

export default function ReviewsCarousel() {
    const extendedReviews = [...reviews, ...reviews, ...reviews];
    
    return (
        <div className="overflow-hidden w-full relative" style={{'--duration': '60s'} as React.CSSProperties}>
             <div className="flex w-max animate-scroll" >
                {extendedReviews.map((review, i) => (
                    <Card key={i} className="min-w-[300px] sm:min-w-[350px] rounded-2xl shadow-xl bg-secondary mx-3">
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
            </div>
        </div>
    );
}
