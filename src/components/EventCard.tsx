"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import { TimelineEvent } from '@/lib/data';

interface EventCardProps {
    event: TimelineEvent;
    index: number;
}

export function EventCard({ event, index }: EventCardProps) {
    // Alternating rotation for a more natural "scattered photos" look
    const rotation = index % 2 === 0 ? '-rotate-2' : 'rotate-2';

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
                duration: 0.8,
                delay: index * 0.2,
                type: "spring",
                stiffness: 100
            }}
            className={`relative group shrink-0 w-80 p-4 bg-white shadow-xl ${rotation} hover:rotate-0 hover:z-10 hover:scale-105 transition-all duration-300 ease-out`}
        >
            {/* Pin or Tape effect (optional, maybe later) */}

            <div className="relative aspect-[4/3] w-full overflow-hidden mb-4 bg-gray-100">
                <Image
                    src={event.imageUrl}
                    alt={event.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 320px"
                />
            </div>

            {/* <div className="text-center font-handwriting">
                <h3 className="text-2xl font-bold text-slate-800 mb-1">{event.title}</h3>
                <p className="text-rose-500 font-medium mb-2 font-sans text-sm tracking-wide uppercase">{event.date}</p>
                <p className="text-slate-600 leading-relaxed text-lg min-h-[3rem] line-clamp-3">
                    {event.description}
                </p>
            </div> */}
        </motion.div>
    );
}
