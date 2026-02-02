"use client";

import { useEffect, useState } from 'react';
import { intervalToDuration } from 'date-fns';
import { motion } from 'framer-motion';

interface TimeCounterProps {
    startDate: Date;
}

interface Duration {
    years?: number;
    months?: number;
    days?: number;
    hours?: number;
    minutes?: number;
    seconds?: number;
}

export function TimeCounter({ startDate }: TimeCounterProps) {
    const [duration, setDuration] = useState<Duration>({});
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        // Perform the initial update and start the interval
        const updateTime = () => {
            const now = new Date();
            const newDuration = intervalToDuration({
                start: startDate,
                end: now,
            });
            setDuration(newDuration);
        };

        updateTime(); // Initial update
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMounted(true); // Now we are mounted, this will trigger a re-render which is expected

        const interval = setInterval(updateTime, 1000);

        return () => clearInterval(interval);
    }, [startDate]);

    if (!mounted) return null;

    const timeUnits = [
        { label: 'Ans', value: duration.years || 0 },
        { label: 'Mois', value: duration.months || 0 },
        { label: 'Jours', value: duration.days || 0 },
        { label: 'Heures', value: duration.hours || 0 },
        { label: 'Minutes', value: duration.minutes || 0 },
        { label: 'Secondes', value: duration.seconds || 0 },
    ];

    return (
        <div className="flex flex-wrap justify-center gap-4 sm:gap-8 p-6 bg-white/30 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50">
            {timeUnits.map((unit, index) => (
                <motion.div
                    key={unit.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="flex flex-col items-center min-w-[70px]"
                >
                    <span className="text-3xl sm:text-5xl font-light text-rose-500 tabular-nums">
                        {String(unit.value).padStart(2, '0')}
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-slate-500 uppercase tracking-widest mt-1">
                        {unit.label}
                    </span>
                </motion.div>
            ))}
        </div>
    );
}
