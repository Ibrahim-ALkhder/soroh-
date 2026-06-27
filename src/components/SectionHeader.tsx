import React from 'react';
import { motion } from 'motion/react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  light?: boolean;
}

export default function SectionHeader({ title, subtitle, light = false }: SectionHeaderProps) {
  return (
    <div className="text-right mb-12 relative">
      {/* The "Gold Thread" animated signature line */}
      <div className="w-24 h-0.5 bg-accent/20 mb-4 overflow-hidden relative rounded-full">
        <motion.div
          initial={{ x: '100%' }}
          whileInView={{ x: '-100%' }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease: 'easeInOut' }}
          className="absolute inset-0 bg-gradient-to-l from-accent via-amber-200 to-accent"
        />
      </div>

      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight font-sans ${
          light ? 'text-white' : 'text-primary'
        }`}
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className={`text-sm sm:text-base mt-3 max-w-2xl text-right leading-relaxed ${
            light ? 'text-secondary' : 'text-secondary'
          }`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
