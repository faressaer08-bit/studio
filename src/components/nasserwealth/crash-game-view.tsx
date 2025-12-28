"use client";

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import AppHeader from './app-header';

export default function CrashGameView({ onReset, onGameChange }: { onReset: () => void; onGameChange: () => void; }) {
    
    // Placeholder for plane animation and game logic
    const PlaneAnimation = () => (
        <div className="w-full h-96 bg-secondary/50 rounded-2xl flex items-center justify-center border-2 border-dashed border-primary/30">
            <p className="text-primary font-bold text-2xl">[Animation of plane taking off and crashing]</p>
        </div>
    );

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex flex-col"
        >
            <AppHeader onReset={onReset} onGameChange={onGameChange} />
            <main className="flex-1 flex flex-col items-center justify-center p-4">
                <div className="w-full max-w-4xl">
                    <PlaneAnimation />
                    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Button size="lg" className="h-auto py-6 text-2xl font-bold">بدء</Button>
                        <Button size="lg" variant="destructive" className="h-auto py-6 text-2xl font-bold">سحب</Button>
                    </div>
                </div>
            </main>
        </motion.div>
    );
}
