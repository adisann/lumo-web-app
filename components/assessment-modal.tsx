"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { Check, ChevronRight, RefreshCcw, ChevronLeft } from "lucide-react";

type Question = {
    id: number;
    text: string;
};

const questions: Question[] = [
    { id: 1, text: "Seberapa sering Anda merasa kehilangan kontrol atas dorongan seksual?" },
    { id: 2, text: "Apakah kebiasaan ini mulai mengganggu produktivitas atau pekerjaan Anda?" },
    { id: 3, text: "Apakah Anda merasa bersalah atau menyesal setelah melakukannya?" },
    { id: 4, text: "Apakah Anda pernah mencoba berhenti namun gagal berulang kali?" },
    { id: 5, text: "Apakah Anda menggunakan ini sebagai pelarian saat stres atau cemas?" },
];

interface AssessmentModalProps {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
}

export function AssessmentModal({ isOpen, onOpenChange }: AssessmentModalProps) {
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState<number[]>([]);
    const [showResult, setShowResult] = useState(false);

    const handleAnswer = (value: number) => {
        const newAnswers = [...answers];
        newAnswers[currentStep] = value;
        setAnswers(newAnswers);

        if (currentStep < questions.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            setShowResult(true);
        }
    };

    const handleBack = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };

    const calculateScore = () => answers.reduce((a, b) => a + b, 0);

    const getResult = () => {
        const score = calculateScore();
        if (score <= 2) return { level: "Low Risk", color: "text-success", message: "Anda memiliki kontrol yang baik, namun tetaplah waspada. Lumif dapat membantu menjaga kesehatan mental Anda." };
        if (score <= 4) return { level: "Moderate Risk", color: "text-secondary", message: "Tanda-tanda awal kecanduan mulai terlihat. Lumif dapat mencegah hal ini berkembang lebih jauh." };
        return { level: "High Risk", color: "text-primary", message: "Pola perilaku ini berisiko tinggi. Kami sangat menyarankan intervensi Lumif untuk membantu pemulihan Anda." };
    };

    const resetQuiz = () => {
        setCurrentStep(0);
        setAnswers([]);
        setShowResult(false);
    };

    const result = getResult();

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-2xl bg-background/95 backdrop-blur-xl border-white/10 dark:border-white/10 border-black/5 shadow-2xl p-0 overflow-hidden">
                <div className="bg-primary/5 p-6 h-full">
                    <DialogHeader className="mb-6">
                        <DialogTitle className="text-2xl font-bold flex items-center gap-2">
                            {currentStep > 0 && !showResult && (
                                <button
                                    onClick={handleBack}
                                    className="p-1 -ml-2 rounded-full hover:bg-muted/20 text-muted-foreground hover:text-foreground transition-colors"
                                >
                                    <ChevronLeft className="w-6 h-6" />
                                </button>
                            )}
                            <span>Self-Assessment</span>
                        </DialogTitle>
                        <DialogDescription>
                            Jawab pertanyaan berikut dengan jujur untuk hasil yang akurat.
                        </DialogDescription>
                    </DialogHeader>

                    <AnimatePresence mode="wait">
                        {!showResult ? (
                            <motion.div
                                key="question"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="mb-8">
                                    <div className="flex justify-between items-center text-sm text-muted-foreground mb-4">
                                        <span>Question {currentStep + 1} of {questions.length}</span>
                                        <span>{Math.round(((currentStep) / questions.length) * 100)}% Complete</span>
                                    </div>
                                    <div className="h-2 w-full bg-secondary/20 rounded-full mb-6 relative overflow-hidden">
                                        <motion.div
                                            className="absolute h-full bg-primary rounded-full"
                                            initial={{ width: 0 }}
                                            animate={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
                                            transition={{ duration: 0.5 }}
                                        />
                                    </div>
                                    <h3 className="text-xl font-medium leading-relaxed min-h-[80px] flex items-center">
                                        {questions[currentStep].text}
                                    </h3>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {["Tidak Pernah", "Jarang", "Sering", "Selalu"].map((label, index) => (
                                        <Button
                                            key={index}
                                            variant="outline"
                                            className={`h-14 text-base justify-between px-6 hover:border-primary hover:bg-primary/5 hover:text-primary transition-all ${answers[currentStep] === index ? "border-primary bg-primary/5 text-primary" : ""}`}
                                            onClick={() => handleAnswer(index)}
                                        >
                                            {label}
                                            <div className={`w-4 h-4 rounded-full border ${answers[currentStep] === index ? "bg-primary border-primary" : "border-muted-foreground/30"}`} />
                                        </Button>
                                    ))}
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="result"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center py-6"
                            >
                                <div className="w-20 h-20 mx-auto bg-muted/50 rounded-full flex items-center justify-center mb-6">
                                    <Check className={`w-10 h-10 ${result.color}`} />
                                </div>
                                <h3 className="text-lg text-muted-foreground mb-2">Assessment Result</h3>
                                <h2 className={`text-4xl font-bold mb-6 ${result.color}`}>{result.level}</h2>
                                <p className="text-muted-foreground mb-8 max-w-md mx-auto leading-relaxed">
                                    {result.message}
                                </p>

                                <div className="flex flex-col gap-3">
                                    <Button
                                        size="lg"
                                        className="w-full h-12 text-lg font-semibold shadow-lg shadow-primary/20"
                                        onClick={() => onOpenChange(false)}
                                    // In real app, this would lead to sign up / checkout
                                    >
                                        Dapatkan Solusi Lumif
                                        <ChevronRight className="ml-2 w-5 h-5" />
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        onClick={resetQuiz}
                                        className="text-muted-foreground hover:text-foreground"
                                    >
                                        <RefreshCcw className="mr-2 w-4 h-4" />
                                        Ulangi Test
                                    </Button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </DialogContent>
        </Dialog>
    );
}
