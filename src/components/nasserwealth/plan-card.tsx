
"use client";

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Plan, Game, AuthData } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

interface PlanCardProps {
    plan: Plan;
    title: string;
    priceDZD: string;
    priceUSDT: string;
    selectedPlan: Plan;
    onSelect: (plan: Plan) => void;
    isPopular?: boolean;
    game: Game;
    authData: AuthData;
}

export default function PlanCard({ plan, title, priceDZD, priceUSDT, selectedPlan, onSelect, isPopular = false }: PlanCardProps) {
    
    const profit = {
        '1hour': { dzd: '50,000', usdt: '180' },
        '2hours': { dzd: '100,000', usdt: '400' }
    };

    const currentProfit = profit[plan] || { dzd: 'N/A', usdt: 'N/A'};

    return (
        <motion.div whileHover={{ scale: 1.05, y: -10 }} whileTap={{ scale: 0.95 }} className="relative">
            <Button
                onClick={() => onSelect(plan)}
                variant="outline"
                className={`h-auto w-full flex-col relative bg-background rounded-3xl p-6 sm:p-10 shadow-xl transition-all ${selectedPlan === plan ? 'ring-2 md:ring-4 ring-primary' : ''}`}
            >
                {isPopular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-blue-800 text-white px-4 py-1 sm:px-6 sm:py-2 rounded-full text-xs sm:text-sm font-bold shadow-lg flex items-center gap-1">
                        <Star className="w-4 h-4" /> الأكثر طلباً
                    </div>
                )}
                <h3 className={`text-2xl sm:text-3xl font-bold text-white mb-6 ${isPopular ? 'mt-4' : ''}`}>{title}</h3>
                <div className="w-full space-y-4 mb-6 text-right">
                    <div>
                        <div className="text-xl sm:text-2xl font-bold text-primary">{priceDZD} دج</div>
                        <div className="text-gray-400">أو {priceUSDT} USDT</div>
                    </div>
                    <div className="border-t-2 border-gray-700 pt-4">
                        <div className="text-green-500 font-bold text-lg sm:text-xl mb-2">الربح المتوقع:</div>
                        <div>
                            <div className="text-xl sm:text-2xl font-bold text-green-500">{currentProfit.dzd} دج</div>
                            <div className="text-gray-400">
                                أو {currentProfit.usdt} USDT
                            </div>
                        </div>
                    </div>
                </div>
                 {isPopular && (
                    <div className="bg-green-900/50 border-2 border-green-500 rounded-xl p-3 text-green-400 font-bold text-center w-full">
                        أكثر أماناً ✓
                    </div>
                )}
            </Button>
        </motion.div>
    );
}
