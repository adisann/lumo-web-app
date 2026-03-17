'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface EmailCaptureProps {
  onSubmit: (email: string) => void;
  isLoading: boolean;
}

export function EmailCapture({ onSubmit, isLoading }: EmailCaptureProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setError('Masukkan alamat email yang valid.');
      return;
    }
    setError('');
    onSubmit(email);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-md mx-auto p-6 text-center space-y-6"
    >
      <div className="space-y-2">
        <h2 className="text-3xl font-bold text-foreground">
          Hasilmu sudah siap!
        </h2>
        <p className="text-muted-foreground">
          Masukkan emailmu untuk melihat laporan lengkap & wawasan personal, sekaligus bergabung dengan antrean Lumif.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Input
            type="email"
            placeholder="nama@email.com"
            value={email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
            disabled={isLoading}
            className="w-full text-lg p-6 rounded-full"
            required
          />
          {error && <p className="text-destructive text-sm mt-2 text-left px-4">{error}</p>}
        </div>

        <Button 
          type="submit" 
          disabled={isLoading}
          className="w-full rounded-full py-6 text-lg font-semibold"
          size="lg"
        >
          {isLoading ? 'Menyimpan...' : 'Lihat Hasil Lengkapku'}
        </Button>
      </form>
      
      <p className="text-xs text-muted-foreground italic">
        Kami menjaga privasi datamu.
      </p>
    </motion.div>
  );
}
