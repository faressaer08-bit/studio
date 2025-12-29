
"use client";

import { motion } from 'framer-motion';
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
            <main className="flex-1 flex flex-col items-center justify-center p-2 sm:p-4">
                <div className="w-full h-[75vh] flex flex-col">
                    <iframe 
                        src="https://crash-flight--faressaer08.replit.app"
                        className="w-full h-full border-2 border-primary/30 rounded-2xl"
                        title="Crash Game"
                        allowFullScreen
                    />
                </div>
            </main>
        </motion.div>
    );
}
