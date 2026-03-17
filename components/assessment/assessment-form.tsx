"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { questions, AnswerFormat } from "./questions";
import { AssessmentResults } from "./assessment-results";
import { EmailCapture } from "./EmailCapture";
import { supabase } from "@/lib/supabase";

export function AssessmentForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isFinished, setIsFinished] = useState(false);
  const [isEmailCapture, setIsEmailCapture] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sliderValue, setSliderValue] = useState<number>(5);

  // Lumo Web Apps - Lumif Algorithm
  // Frekuensi & slider: 0–4
  // Dampak & kontrol: 0–3
  // Emosi: bobot valensi 0-3
  // Maximum possible score based on 20 questions mapping
  // Q1-Q4 (Freq) = 4 * 4 = 16
  // Q5-Q8 (Intensity/Slider natively 1-10 mapped to 0-4) = 4 * 4 = 16
  // Q9-Q12 (Impact) = 4 * 3 = 12
  // Q13-Q16 (Control) = 4 * 3 = 12
  // Q17-Q20 (Emotion) = 4 * 3 = 12
  const maxScore = 16 + 16 + 12 + 12 + 12;

  const handleAnswer = (value: number, autoAdvance = true) => {
    setAnswers((prev) => ({ ...prev, [questions[currentStep].id]: value }));
    
    if (autoAdvance) {
      setTimeout(() => {
        if (currentStep < questions.length - 1) {
          setCurrentStep((prev) => prev + 1);
          setSliderValue(5); // Reset slider for next question if applicable
        } else {
          setIsEmailCapture(true);
        }
      }, 400); // Small delay for UX
    }
  };

  const goBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleManualNext = () => {
    // Map slider Value 1-10 to 0-4
    let score = 0;
    if(sliderValue >= 9) score = 4;
    else if (sliderValue >= 7) score = 3;
    else if (sliderValue >= 5) score = 2;
    else if (sliderValue >= 3) score = 1;

    handleAnswer(score, true);
  };

  // Scoring function logic helper
  const calculateResult = () => {
    const totalScore = Object.values(answers).reduce((acc, curr) => acc + curr, 0);
    const scorePercentage = (totalScore / maxScore) * 100;
    
    // For supabase, we can calculate category scores. Note: these are rough values, you can refine how categories map to questions in a real scenario.
    // Assuming simple linear iteration through array or we just leave them 0 if mapping isn't exact here.
    return {
      totalScore,
      scorePercentage
    };
  };

  const handleEmailSubmit = async (email: string) => {
    setIsSubmitting(true);
    
    try {
      const { totalScore, scorePercentage } = calculateResult();

      // Q1-Q4 (Freq), Q5-Q8 (Intensity), Q9-Q12 (Impact), Q13-Q16 (Control), Q17-Q20 (Emotion)
      const freq_score = [answers['1'], answers['2'], answers['3'], answers['4']].reduce((a,b)=>a+(b||0), 0);
      const intensity_score = [answers['5'], answers['6'], answers['7'], answers['8']].reduce((a,b)=>a+(b||0), 0);
      const impact_score = [answers['9'], answers['10'], answers['11'], answers['12']].reduce((a,b)=>a+(b||0), 0);
      const control_score = [answers['13'], answers['14'], answers['15'], answers['16']].reduce((a,b)=>a+(b||0), 0);
      const emotion_score = [answers['17'], answers['18'], answers['19'], answers['20']].reduce((a,b)=>a+(b||0), 0);

      // Save to Supabase
      const { error } = await supabase
        .from('assessment_results')
        .insert([
          {
            email,
            answers,
            total_score: totalScore,
            score_percentage: Math.round(scorePercentage),
            freq_score,
            intensity_score,
            impact_score,
            control_score,
            emotion_score
          }
        ]);

      if (error) {
        console.error("Supabase Error:", error.message);
        // Continue to results anyway so UX isn't blocked completely on db fail
      }

    } catch (err) {
      console.error("Submission error", err);
    } finally {
      setIsSubmitting(false);
      setIsEmailCapture(false);
      setIsFinished(true);
    }
  };

  if (isFinished) {
    const { scorePercentage } = calculateResult();
    
    // Categorize risk based on score %
    // Hijau 0-25% / Kuning 26-50% / Oranye 51-75% / Merah 76-100%
    return <AssessmentResults scorePercentage={scorePercentage} answers={answers} />;
  }

  if (isEmailCapture || currentStep >= questions.length) {
     return <EmailCapture onSubmit={handleEmailSubmit} isLoading={isSubmitting} />;
  }

  const currentQuestion = questions[currentStep];
  const progressPercentage = ((currentStep) / questions.length) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Header & Progress Bar */}
      <div className="mb-8 relative">
        <div className="flex items-center justify-between text-sm font-medium mb-3 text-muted-foreground relative z-10">
          <div className="flex bg-background/50 backdrop-blur-sm rounded-full pr-3 border border-border/50">
             {currentStep > 0 ? (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={goBack}
                  className="rounded-full px-3 h-8 text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors mr-2"
                >
                  <ArrowLeft className="w-4 h-4 mr-1" />
                  Mundur
                </Button>
             ) : (
                <div className="w-[88px] mr-2" /> // placeholder for layout
             )}
             <div className="flex items-center">
                 <span className="text-accent-orange font-bold mr-1">Pertanyaan {currentStep + 1}</span>
                 <span>dari {questions.length}</span>
             </div>
          </div>
        </div>
        <div className="h-2 w-full bg-muted/30 rounded-full overflow-hidden border border-border/50">
          <motion.div
            className="h-full bg-gradient-to-r from-success to-accent-yellow"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="glass-card p-8 rounded-2xl"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-foreground leading-snug">
            {currentQuestion.text}
          </h2>

          <div className="space-y-4">
            {/* FREQUENCY */}
            {currentQuestion.format === "frequency" && (
              <div className="grid gap-3">
                {[
                  { label: "Tidak Pernah", val: 0 },
                  { label: "Jarang", val: 1 },
                  { label: "Kadang-kadang", val: 2 },
                  { label: "Sering", val: 3 },
                  { label: "Selalu", val: 4 },
                ].map((opt) => (
                  <Button
                    key={opt.val}
                    variant="outline"
                    className="w-full h-14 justify-start text-lg px-6 font-medium hover:border-success hover:bg-success/10 transition-colors"
                    onClick={() => handleAnswer(opt.val)}
                  >
                    {opt.label}
                  </Button>
                ))}
              </div>
            )}

            {/* INTENSITY (Slider 1-10) */}
            {currentQuestion.format === "intensity" && (
              <div className="pt-10 pb-4 px-4 sm:px-8 border border-border/50 rounded-2xl bg-muted/10">
                <div className="relative mb-8">
                    {/* Floating Value Indicator */}
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground font-bold px-4 py-1.5 rounded-full shadow-lg">
                        Tingkat: {sliderValue}
                    </div>
                    <Slider
                      value={[sliderValue]}
                      max={10}
                      min={1}
                      step={1}
                      onValueChange={(val: number[]) => setSliderValue(val[0])}
                      className="[&_[role=slider]]:bg-primary [&_[role=slider]]:border-4 [&_[role=slider]]:border-background [&_[role=slider]]:shadow-xl [&>.relative>.absolute]:bg-primary h-2"
                    />
                </div>
                <div className="flex justify-between mt-6 mb-8 text-sm font-semibold text-muted-foreground">
                  <span className="text-foreground/70">Sangat Lemah (1)</span>
                  <span className="text-foreground/70">Sangat Kuat (10)</span>
                </div>
                
                <Button 
                    className="w-full h-14 rounded-xl text-lg font-bold shadow-lg hover:-translate-y-0.5 transition-transform" 
                    onClick={handleManualNext}
                >
                    Lanjut Kesini <ArrowRight className="ml-2 w-5 h-5"/>
                </Button>
              </div>
            )}

            {/* IMPACT */}
            {currentQuestion.format === "impact" && (
              <div className="grid gap-3">
                 {[
                  { label: "Tidak Berdampak", val: 0 },
                  { label: "Sedikit Berdampak", val: 1 },
                  { label: "Cukup Berdampak", val: 2 },
                  { label: "Sangat Berdampak", val: 3 },
                ].map((opt) => (
                  <Button
                    key={opt.val}
                    variant="outline"
                    className="w-full h-14 justify-start text-lg px-6 font-medium hover:border-accent-yellow hover:bg-accent-yellow/10 transition-colors"
                    onClick={() => handleAnswer(opt.val)}
                  >
                    {opt.label}
                  </Button>
                ))}
              </div>
            )}

            {/* CONTROL */}
            {currentQuestion.format === "control" && (
              <div className="grid gap-3">
                 {[
                  { label: "Selalu Terkontrol", val: 0 },
                  { label: "Biasanya Terkontrol", val: 1 },
                  { label: "Kadang Lepas Kendali", val: 2 },
                  { label: "Sama Sekali Tidak Terkontrol", val: 3 },
                ].map((opt) => (
                  <Button
                    key={opt.val}
                    variant="outline"
                    className="w-full h-14 justify-start text-lg px-6 font-medium hover:border-primary hover:bg-primary/10 transition-colors"
                    onClick={() => handleAnswer(opt.val)}
                  >
                    {opt.label}
                  </Button>
                ))}
              </div>
            )}

            {/* EMOTION */}
            {currentQuestion.format === "emotion" && currentQuestion.options && (
              <div className="grid grid-cols-2 gap-4">
                 {currentQuestion.options.map((opt) => (
                  <Button
                    key={opt.value}
                    variant="outline"
                    className="h-24 flex flex-col gap-2 items-center justify-center text-sm font-medium hover:border-accent-orange hover:bg-accent-orange/10 transition-colors"
                    onClick={() => handleAnswer(opt.value)}
                  >
                    <span className="text-4xl block mb-1">{opt.emoji}</span>
                    <span className="text-center">{opt.label}</span>
                  </Button>
                ))}
              </div>
            )}
            
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
