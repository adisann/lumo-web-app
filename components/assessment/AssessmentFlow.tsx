'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ASSESSMENT_QUESTIONS } from '@/lib/assessment-data';
import { calculateAssessment, AssessmentResult } from '@/lib/calculate-assessment';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { QuestionCard } from './QuestionCard';
import { LoadingScreen } from './LoadingScreen';
import { EmailCapture } from './EmailCapture';
import { ResultsDashboard } from './ResultsDashboard';
import { Button } from '@/components/ui/button';

type Step = 'intro' | 'questions' | 'loading' | 'email' | 'results';

export function AssessmentFlow() {
  const [step, setStep] = useState<Step>('intro');
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(20).fill(null));
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Computed Progress
  const progressPercent = ((currentQuestionIdx) / ASSESSMENT_QUESTIONS.length) * 100;

  const handleStart = () => {
    setStep('questions');
  };

  const handleAnswer = (value: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestionIdx] = value;
    setAnswers(newAnswers);

    if (currentQuestionIdx < ASSESSMENT_QUESTIONS.length - 1) {
      setCurrentQuestionIdx(idx => idx + 1);
    } else {
      // Finished all questions
      handleFinishQuestions(newAnswers);
    }
  };

  const handleFinishQuestions = (finalAnswers: (number | null)[]) => {
    setStep('loading');
    
    // Simulate calculation and transition to email capture
    setTimeout(() => {
      const calcResult = calculateAssessment(finalAnswers);
      setResult(calcResult);
      setStep('email');
    }, 1500); // 1.5s psychological loader as requested
  };

  const handleEmailSubmit = async (email: string) => {
    setIsSubmitting(true);
    
    if (result && isSupabaseConfigured()) {
      try {
        const { error } = await supabase.from('assessments').insert([{
          email: email,
          answers: answers,
          scores: result.scores,
          habit_level: result.habitLevel,
          archetype: result.archetype
        }]);
        
        if (error) {
          console.error("Error saving assessment:", error);
          // Allow progression even if save fails, better UX
        }
      } catch (err) {
        console.error("Supabase connection error:", err);
      }
    } else {
      console.log('Simulating Supabase save (not fully configured). Data:', { email, answers, result });
    }

    setIsSubmitting(false);
    setStep('results');
  };

  return (
    <div className="w-full min-h-[70vh] flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* Progress Bar (Only visible during questions) */}
      {step === 'questions' && (
        <div className="absolute top-0 left-0 w-full p-4 md:p-8 z-10 w-full max-w-3xl mx-auto flex flex-col left-1/2 -translate-x-1/2">
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-primary"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <div className="flex justify-between mt-2 text-xs font-medium text-muted-foreground px-1">
            <span>Pertanyaan {currentQuestionIdx + 1} dari {ASSESSMENT_QUESTIONS.length}</span>
            {currentQuestionIdx === 4 && <span className="text-primary animate-pulse">Awal yang baik.</span>}
            {currentQuestionIdx === 10 && <span className="text-primary animate-pulse">Setengah jalan.</span>}
            {currentQuestionIdx === 16 && <span className="text-primary animate-pulse">Hampir selesai.</span>}
          </div>
        </div>
      )}

      {/* Content Area */}
      <div className="w-full h-full flex items-center justify-center pt-16 md:pt-24 pb-8">
        <AnimatePresence mode="wait">
          
          {step === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="max-w-xl mx-auto text-center space-y-6 px-4"
            >
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
                Seberapa kuat kebiasaan digital mempengaruhi otakmu?
              </h1>
              <p className="text-lg text-muted-foreground md:text-xl">
                Tes singkat ini membantu kamu memahami pola konsumsi konten dewasa dan kebiasaan dopamine yang mungkin terbentuk.
              </p>
              
              <div className="flex flex-wrap justify-center gap-2 pt-4 pb-8">
                <span className="bg-secondary text-secondary-foreground px-4 py-1.5 rounded-full text-sm font-medium">✓ 20 pertanyaan</span>
                <span className="bg-secondary text-secondary-foreground px-4 py-1.5 rounded-full text-sm font-medium">✓ ±3 menit</span>
                <span className="bg-secondary text-secondary-foreground px-4 py-1.5 rounded-full text-sm font-medium">✓ anonim</span>
              </div>

              <Button 
                onClick={handleStart}
                size="lg"
                className="w-full sm:w-auto rounded-full px-8 py-6 text-lg font-semibold shadow-lg shadow-primary/20"
              >
                Mulai Asesmen Gratis
              </Button>
              <p className="text-xs text-muted-foreground mt-4 pt-4">
                Tidak ada jawaban benar atau salah. Jawab sejujurnya untuk hasil akurat.
              </p>
            </motion.div>
          )}

          {step === 'questions' && (
            <motion.div key={`question-${currentQuestionIdx}`} className="w-full">
               <QuestionCard 
                 question={ASSESSMENT_QUESTIONS[currentQuestionIdx]} 
                 onAnswer={handleAnswer} 
               />
            </motion.div>
          )}

          {step === 'loading' && (
            <motion.div key="loading" className="w-full">
              <LoadingScreen />
            </motion.div>
          )}

          {step === 'email' && (
            <motion.div key="email" className="w-full">
              <EmailCapture onSubmit={handleEmailSubmit} isLoading={isSubmitting} />
            </motion.div>
          )}

          {step === 'results' && result && (
             <motion.div key="results" className="w-full">
               <ResultsDashboard result={result} rawAnswers={answers} />
             </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
