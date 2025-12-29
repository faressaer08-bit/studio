
"use client";

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import AppHeader from './app-header';
import React, { useRef, useEffect, useState } from 'react';

const PlaneAnimation = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animationFrameId = useRef<number>();
    const x = useRef(0);
    const y = useRef(0);
    const mult = useRef(1.00);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let isAnimating = true;

        const resize = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
            x.current = canvas.width * 0.15;
            y.current = canvas.height * 0.75;
        };

        const drawPlane = (px: number, py: number) => {
            ctx.fillStyle = "#00eaff";
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(px - 30, py + 12);
            ctx.lineTo(px - 30, py - 12);
            ctx.closePath();
            ctx.fill();
        };

        const animate = () => {
            if (!isAnimating || !ctx) return;
            
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Movement
            x.current += canvas.width * 0.0015;
            y.current -= canvas.height * 0.0012;

            // Multiplier
            mult.current += 0.01;

            // Stop condition (example)
            if (mult.current > 5.00) { // Let's make it crash at 5x for demo
                ctx.font = "bold 24px sm:text-48px Arial";
                ctx.fillStyle = "red";
                ctx.textAlign = "center";
                ctx.fillText(`CRASHED @ ${mult.current.toFixed(2)}x`, canvas.width / 2, canvas.height / 2);
                isAnimating = false;
                // Optional: Reset button can re-initialize animation
                return;
            }

            // Plane
            drawPlane(x.current, y.current);

            // Text next to the plane
            ctx.fillStyle = "#ffffff";
            ctx.font = "bold 14px sm:text-18px Arial";
            ctx.fillText(mult.current.toFixed(2) + "x", x.current + 12, y.current + 6);
            
            animationFrameId.current = requestAnimationFrame(animate);
        };
        
        resize();
        window.addEventListener("resize", resize);
        
        // Start animation
        animate();

        return () => {
            window.removeEventListener("resize", resize);
            if (animationFrameId.current) {
                cancelAnimationFrame(animationFrameId.current);
            }
            isAnimating = false;
        };
    }, []);

    return <canvas ref={canvasRef} className="w-full h-64 md:h-96 bg-secondary/50 rounded-2xl border-2 border-dashed border-primary/30" />;
};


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
                <div className="w-full max-w-4xl">
                    <PlaneAnimation />
                    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                        <Button size="lg" className="h-auto py-4 sm:py-6 text-xl sm:text-2xl font-bold">بدء</Button>
                        <Button size="lg" variant="destructive" className="h-auto py-4 sm:py-6 text-xl sm:text-2xl font-bold">سحب</Button>
                    </div>
                </div>
            </main>
        </motion.div>
    );
}
