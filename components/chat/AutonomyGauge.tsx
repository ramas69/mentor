'use client';

import { motion } from 'framer-motion';
import { Trophy, Zap } from 'lucide-react';

interface AutonomyGaugeProps {
    score: number; // 0 to 10
}

export default function AutonomyGauge({ score }: AutonomyGaugeProps) {
    const percentage = (score / 10) * 100;

    // Color logic based on score
    const getColor = () => {
        if (score >= 8) return '#10B981'; // Green
        if (score >= 4) return '#F59E0B'; // Amber
        return '#EF4444'; // Red
    };

    return (
        <div className="fixed top-20 right-4 z-50 flex flex-col items-center gap-2">
            <div className="relative w-16 h-16 flex items-center justify-center">
                {/* Ring background */}
                <svg className="w-full h-full transform -rotate-90">
                    <circle
                        cx="32"
                        cy="32"
                        r="28"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="transparent"
                        className="text-slate-200"
                    />
                    {/* Progress ring */}
                    <motion.circle
                        cx="32"
                        cy="32"
                        r="28"
                        stroke={getColor()}
                        strokeWidth="4"
                        fill="transparent"
                        strokeDasharray="175.9"
                        initial={{ strokeDashoffset: 175.9 }}
                        animate={{ strokeDashoffset: 175.9 - (175.9 * score) / 10 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        strokeLinecap="round"
                    />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                    <Zap className="w-6 h-6" style={{ color: getColor() }} />
                </div>
            </div>
            <div className="bg-white px-3 py-1 rounded-full shadow-lg border border-slate-100 flex items-center gap-1">
                <span className="text-xs font-bold text-slate-700">{score.toFixed(1)}</span>
                <span className="text-[10px] text-slate-400 font-medium">AUTONOMIE</span>
            </div>
        </div>
    );
}
