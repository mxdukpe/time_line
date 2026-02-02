"use client";

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { timelineEvents } from '@/lib/data';
import { EventCard } from './EventCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function Timeline() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollXProgress } = useScroll({ container: containerRef });

    const progressBarWidth = useTransform(scrollXProgress, [0, 1], ["0%", "100%"]);

    const scroll = (direction: 'left' | 'right') => {
        if (containerRef.current) {
            const scrollAmount = 350; // approximate card width + gap
            containerRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    return (
        <div className="relative w-full max-w-7xl mx-auto py-12 md:py-20 px-4">
            {/* Connector Line */}
            <div className="absolute top-1/2 left-0 w-full h-1 bg-rose-200 -translate-y-1/2 hidden md:block" />

            {/* Progress Line */}
            <motion.div
                className="absolute top-1/2 left-0 h-1 bg-rose-500 -translate-y-1/2 hidden md:block origin-left z-0"
                style={{ width: progressBarWidth }}
            />

            {/* Navigation Buttons for larger screens */}
            <button
                onClick={() => scroll('left')}
                className="absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-white/80 p-3 rounded-full shadow-lg hover:bg-white transition-colors hidden md:block text-rose-500"
                aria-label="Scroll left"
            >
                <ChevronLeft size={24} />
            </button>

            <button
                onClick={() => scroll('right')}
                className="absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-white/80 p-3 rounded-full shadow-lg hover:bg-white transition-colors hidden md:block text-rose-500"
                aria-label="Scroll right"
            >
                <ChevronRight size={24} />
            </button>

            {/* Scroll Container */}
            <div
                ref={containerRef}
                className="flex overflow-x-auto snap-x snap-mandatory gap-8 pb-12 pt-12 px-8 md:px-20 scrollbar-hide"
                style={{ scrollBehavior: 'smooth' }}
            >
                {timelineEvents.map((event, index) => (
                    <div key={event.id} className="snap-center shrink-0 z-10">
                        <EventCard event={event} index={index} />
                        {/* Mobile connector line dot */}
                        <div className="md:hidden flex justify-center mt-4">
                            <div className="w-1 h-8 bg-rose-200"></div>
                        </div>
                    </div>
                ))}

                {/* Padding/Spacer at the end */}
                <div className="shrink-0 w-8 md:w-20" />
            </div>
        </div>
    );
}
