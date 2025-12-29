
"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, TrendingUp, Lock, ArrowRight, Check, Users } from 'lucide-react';
import ReviewsCarousel from './reviews-carousel';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import type { Casino, AuthData } from '@/lib/types';

const features = [
    { icon: TrendingUp, title: 'تنبؤات دقيقة', color: 'bg-primary' },
    { icon: Shield, title: 'آمن وموثوق', color: 'bg-blue-600' },
    { icon: Zap, title: 'نتائج سريعة', color: 'bg-blue-700' }
];

const SpotsLeftCounter = () => {
    const [spots, setSpots] = useState(800);

    useEffect(() => {
        if (spots <= 0) return;

        const interval = setInterval(() => {
            setSpots(prevSpots => {
                const newSpots = prevSpots - Math.floor(Math.random() * 3 + 1);
                return newSpots > 0 ? newSpots : 0;
            });
        }, Math.random() * 2000 + 1000); // Update every 1-3 seconds

        return () => clearInterval(interval);
    }, [spots]);

    return (
        <div className="mb-6 bg-red-500/10 border border-red-500/50 text-red-400 rounded-xl p-3 text-center">
            <div className="flex items-center justify-center gap-2">
                <Users className="w-5 h-5" />
                <span className="font-bold text-lg">
                    {spots > 0 ? `${spots} مكان متبقي فقط!` : "انتهت الأماكن!"}
                </span>
            </div>
        </div>
    );
};

export default function MainView({ onAuthComplete }: { onAuthComplete: (data: AuthData) => void }) {
    const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
    const [selectedCasino, setSelectedCasino] = useState<Casino>('');
    const [casinoId, setCasinoId] = useState('');
    const [password, setPassword] = useState('');

    const handleContinueToGame = () => {
        if (authMode === 'login' && casinoId && password) {
            onAuthComplete({ casino: selectedCasino || '1xBet', casinoId, password });
        } else if (authMode === 'signup' && casinoId && password && selectedCasino) {
            onAuthComplete({ casino: selectedCasino, casinoId, password });
        }
    };

    const isLoginDisabled = authMode === 'login' && (!casinoId || !password);
    const isSignupDisabled = authMode === 'signup' && (!casinoId || !password || !selectedCasino);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen py-12 sm:py-20 px-4"
        >
            <section className="max-w-6xl mx-auto mb-12 sm:mb-20">
                <h2 className="text-4xl md:text-5xl font-bold text-primary text-center mb-12">المميزات</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <Card className="rounded-2xl p-6 sm:p-8 text-center shadow-xl">
                                <div className={`w-12 h-12 sm:w-16 sm:h-16 ${feature.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                                    <feature.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                                </div>
                                <h3 className="text-lg sm:text-xl font-bold text-white">{feature.title}</h3>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </section>

            <section className="mb-12 sm:mb-20 overflow-hidden">
                <h2 className="text-4xl md:text-5xl font-bold text-primary text-center mb-12">تقييمات المستخدمين</h2>
                <ReviewsCarousel />
            </section>

            <section className="max-w-md mx-auto">
                <Card className="rounded-3xl shadow-2xl">
                    <CardContent className="p-6 sm:p-8">
                        <SpotsLeftCounter />
                        <div className="flex gap-4 mb-8">
                            <Button
                                onClick={() => setAuthMode('login')}
                                variant={authMode === 'login' ? 'default' : 'secondary'}
                                className="flex-1 py-3 h-auto rounded-xl font-bold"
                            >
                                تسجيل الدخول
                            </Button>
                            <Button
                                onClick={() => {
                                    setAuthMode('signup');
                                    setSelectedCasino(''); // Reset casino selection on mode change
                                }}
                                variant={authMode === 'signup' ? 'default' : 'secondary'}
                                className="flex-1 py-3 h-auto rounded-xl font-bold"
                            >
                                إنشاء حساب
                            </Button>
                        </div>

                        <div className="space-y-4">
                             {authMode === 'signup' && (
                                <div>
                                    <label className="block text-white font-semibold mb-2">اختر الكازينو</label>
                                    <div className="space-y-2">
                                        {(['1xBet', 'MelBet', 'LineBet'] as Casino[]).map((casino) => (
                                            <Button
                                                key={casino}
                                                onClick={() => setSelectedCasino(casino)}
                                                variant={selectedCasino === casino ? 'default' : 'secondary'}
                                                className="w-full p-4 h-auto rounded-xl font-bold text-lg justify-between"
                                            >
                                                <span>{casino}</span>
                                                {selectedCasino === casino && <Check className="w-5 h-5" />}
                                            </Button>
                                        ))}
                                    </div>
                                </div>
                             )}

                            <div>
                                <label className="block text-white font-semibold mb-2">معرف الكازينو</label>
                                <div className="relative">
                                    <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <Input
                                        type="text"
                                        value={casinoId}
                                        onChange={(e) => setCasinoId(e.target.value)}
                                        className="w-full pr-12 pl-4 py-3 h-auto border-2 rounded-xl focus:border-primary"
                                        placeholder="أدخل معرف الكازينو"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-white font-semibold mb-2">كلمة المرور</label>
                                <div className="relative">
                                    <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <Input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full pr-12 pl-4 py-3 h-auto border-2 rounded-xl focus:border-primary"
                                        placeholder="أدخل كلمة المرور"
                                    />
                                </div>
                            </div>

                            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                <Button
                                    onClick={handleContinueToGame}
                                    disabled={authMode === 'login' ? isLoginDisabled : isSignupDisabled}
                                    className="w-full py-4 h-auto rounded-xl font-bold text-lg shadow-lg"
                                >
                                    متابعة <ArrowRight />
                                </Button>
                            </motion.div>
                        </div>
                    </CardContent>
                </Card>
            </section>
        </motion.div>
    );
}
