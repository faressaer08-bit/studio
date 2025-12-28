"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Plan, Game, AuthData } from '@/lib/types';
import { getIncomeForecast } from '@/app/actions';
import { SmartIncomeForecastingOutput } from '@/ai/flows/smart-income-forecasting';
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

export default function PlanCard({ plan, title, priceDZD, priceUSDT, selectedPlan, onSelect, isPopular = false, game, authData }: PlanCardProps) {
    const [forecast, setForecast] = useState<SmartIncomeForecastingOutput | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchForecast = async () => {
            if (!game || !authData.casino || !authData.casinoId) return;
            
            setIsLoading(true);
            setError(null);

            const result = await getIncomeForecast({
                game,
                subscriptionPeriod: plan === '1hour' ? '1hour' : '2hours',
                casino: authData.casino,
                casinoId: authData.casinoId,
            });

            if (result.success && result.data) {
                setForecast(result.data);
            } else {
                setError(result.error || 'Failed to load forecast.');
            }
            setIsLoading(false);
        };

        fetchForecast();
    }, [game, plan, authData.casino, authData.casinoId]);

    return (
        <motion.div whileHover={{ scale: 1.05, y: -10 }} whileTap={{ scale: 0.95 }} className="relative">
            <Button
                onClick={() => onSelect(plan)}
                variant="outline"
                className={`h-auto w-full flex-col relative bg-white rounded-3xl p-10 shadow-xl transition-all ${selectedPlan === plan ? 'ring-4 ring-primary' : ''}`}
            >
                {isPopular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-blue-800 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg flex items-center gap-1">
                        <Star className="w-4 h-4" /> الأكثر طلباً
                    </div>
                )}
                <h3 className={`text-3xl font-bold text-gray-800 mb-6 ${isPopular ? 'mt-4' : ''}`}>{title}</h3>
                <div className="w-full space-y-4 mb-6 text-right">
                    <div>
                        <div className="text-2xl font-bold text-primary">{priceDZD} دج</div>
                        <div className="text-gray-600">أو {priceUSDT} USDT</div>
                    </div>
                    <div className="border-t-2 border-gray-200 pt-4">
                        <div className="text-green-600 font-bold text-xl mb-2">الربح المتوقع:</div>
                        {isLoading ? (
                            <div className="space-y-2">
                                <Skeleton className="h-8 w-3/4" />
                                <Skeleton className="h-5 w-1/2" />
                            </div>
                        ) : error ? (
                            <div className="text-destructive text-sm">{error}</div>
                        ) : forecast ? (
                           <div>
                             <div className="text-2xl font-bold text-green-600">{forecast.expectedIncome.toLocaleString()} دج</div>
                             <div className="text-gray-600">
                                {forecast.reasons} (ثقة: {forecast.confidenceLevel})
                            </div>
                           </div>
                        ) : null}
                    </div>
                </div>
                 {isPopular && (
                    <div className="bg-green-50 border-2 border-green-500 rounded-xl p-3 text-green-700 font-bold text-center w-full">
                        أكثر أماناً ✓
                    </div>
                )}
            </Button>
        </motion.div>
    );
}
