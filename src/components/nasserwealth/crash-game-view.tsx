
"use client";

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import AppHeader from './app-header';
import React from 'react';

export default function CrashGameView({ onReset, onGameChange }: { onReset: () => void; onGameChange: () => void; }) {
    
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
                <div className="w-full max-w-4xl h-[60vh] flex flex-col">
                    <iframe 
                        src="https://crash-flight--faressaer08.replit.app"
                        className="w-full h-full border-2 border-primary/30 rounded-2xl"
                        title="Crash Game"
                    />
                    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                        <Button size="lg" className="h-auto py-4 sm:py-6 text-xl sm:text-2xl font-bold">بدء</Button>
                        <Button size="lg" variant="destructive" className="h-auto py-4 sm:py-6 text-xl sm:text-2xl font-bold">سحب</Button>
                    </div>
                </div>
            </main>
        </motion.div>
    );
}
