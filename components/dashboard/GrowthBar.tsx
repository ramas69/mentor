'use client';

import { motion } from 'framer-motion';
import { CompetencyLevel } from '@/types/database';

interface GrowthBarProps {
    level: CompetencyLevel;
}

const levels: { [key in CompetencyLevel]: { color: string; count: number } } = {
    'RED': { color: '#EF4444', count: 1 },
    'YELLOW': { color: '#F59E0B', count: 2 },
    'LIGHT_GREEN': { color: '#10B981', count: 3 },
    'DARK_GREEN': { color: '#064E3B', count: 4 },
};

export default function GrowthBar({ level }: GrowthBarProps) {
    const currentLevel = levels[level];

    return (
        <div className="flex gap-1 w-full h-3">
            {[1, 2, 3, 4].map((index) => (
                <div
                    key={index}
                    className="flex-1 rounded-sm bg-slate-200 overflow-hidden relative"
                >
                    {index <= currentLevel.count && (
                        <motion.div
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="absolute inset-0"
                            style={{ backgroundColor: currentLevel.color }}
                        />
                    )}
                </div>
            ))}
        </div>
    );
}
