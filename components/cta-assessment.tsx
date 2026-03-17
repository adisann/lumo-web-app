"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, BrainCircuit, Activity, LineChart } from "lucide-react";

export function CtaAssessment() {
    return (
        <section className="relative py-32 overflow-hidden bg-background">
            {/* Dynamic Background Elements */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/5 pointer-events-none" />
            
            <motion.div 
                animate={{ 
                    scale: [1, 1.2, 1],
                    y: [0, -20, 0],
                    x: [0, 20, 0],
                }}
                transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 left-[-10%] w-[400px] h-[400px] bg-secondary/20 dark:bg-secondary/10 rounded-full blur-[100px] -z-10 mix-blend-multiply dark:mix-blend-screen" 
            />
            <motion.div 
                animate={{ 
                    scale: [1, 1.1, 1],
                    y: [0, 30, 0],
                    x: [0, -30, 0],
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-10 right-[-10%] w-[500px] h-[500px] bg-primary/20 dark:bg-primary/10 rounded-full blur-[120px] -z-10 mix-blend-multiply dark:mix-blend-screen" 
            />

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="glass-card rounded-[2.5rem] p-8 md:p-14 text-center relative overflow-hidden group">
                        {/* Overlay Glow */}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent dark:from-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                        <div className="inline-flex items-center gap-2 mb-8 px-5 py-2.5 rounded-full bg-background/50 border border-primary/20 backdrop-blur-md shadow-sm">
                            <BrainCircuit className="w-5 h-5 text-primary" />
                            <span className="text-sm font-semibold text-foreground tracking-wide uppercase">Evaluasi Komprehensif</span>
                        </div>

                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-8 tracking-tight">
                            Seberapa Besar Kendalimu <br className="hidden md:block"/> Terhadap <span className="gradient-text">Dunia Digital?</span>
                        </h2>

                        <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
                            Ambil tes asesmen 20 pertanyaan berbasis psikologi untuk mengetahui tingkat risikomu, temukan pola impulsifmu, dan dapatkan profil pemulihan yang dipersonalisasi.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                            <Button
                                size="lg"
                                className="h-16 px-10 rounded-full text-lg shadow-xl shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-1 transition-all focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ring-offset-background group/btn"
                                asChild
                            >
                                <Link href="/assessment">
                                    Mulai Asesmen Sekarang
                                    <ArrowRight className="ml-3 h-5 w-5 group-hover/btn:translate-x-1 transition-transform" />
                                </Link>
                            </Button>
                        </div>
                        
                        <div className="mt-12 flex flex-wrap justify-center gap-6 md:gap-12">
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <Activity className="w-5 h-5 text-success" />
                                <span className="text-sm font-medium">Tes 3 Menit</span>
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <LineChart className="w-5 h-5 text-secondary-foreground dark:text-secondary" />
                                <span className="text-sm font-medium">Analisis Real-time</span>
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <BrainCircuit className="w-5 h-5 text-primary" />
                                <span className="text-sm font-medium">Berbasis Psikologi</span>
                            </div>
                        </div>

                    </div>
                </motion.div>
            </div>
        </section>
    );
}
