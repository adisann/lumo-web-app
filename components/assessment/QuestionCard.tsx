'use client';

import { motion } from 'framer-motion';
import { LIKERT_OPTIONS, Question } from '@/lib/assessment-data';

interface QuestionCardProps {
  question: Question;
  onAnswer: (value: number) => void;
}

export function QuestionCard({ question, onAnswer }: QuestionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.2, ease: 'easeOut' }} // Short duration for mobile performance
      className="w-full max-w-lg mx-auto p-6"
    >
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-foreground">
        {question.text}
      </h2>

      <div className="flex flex-col gap-3">
        {LIKERT_OPTIONS.map((option, index) => (
          <button
            key={option.value}
            onClick={() => onAnswer(option.value)}
            className="w-full flex items-center p-4 rounded-full border-2 border-border bg-card hover:border-primary hover:bg-primary/5 transition-all text-left group touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-muted text-foreground group-hover:bg-primary group-hover:text-primary-foreground font-semibold mr-4 transition-colors">
              {index + 1}
            </span>
            <span className="font-medium text-lg text-foreground group-hover:text-primary transition-colors">
              {option.label}
            </span>
          </button>
        ))}
      </div>
    </motion.div>
  );
}
