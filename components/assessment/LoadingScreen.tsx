'use client';

import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

export function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center justify-center min-h-[400px] w-full text-center p-6 space-y-6"
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
        className="text-primary text-5xl"
      >
        <Loader2 className="w-16 h-16" />
      </motion.div>
      <h2 className="text-2xl font-bold text-foreground animate-pulse">
        Menganalisis pola kebiasaanmu...
      </h2>
      <p className="text-muted-foreground text-lg max-w-md mx-auto">
        Tunggu sebentar, kami sedang mengevaluasi pemicu dopamin dan menyusun wawasan khusus untukmu.
      </p>
    </motion.div>
  );
}
