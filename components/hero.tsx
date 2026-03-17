"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Activity } from "lucide-react";

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center pt-32 pb-12 overflow-hidden bg-background">
            {/* Dynamic Background Blobs */}
            <motion.div 
                animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 90, 0],
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-primary/20 dark:bg-primary/30 rounded-[40%_60%_70%_30%_/_40%_50%_60%_50%] blur-[100px] md:blur-[120px] pointer-events-none mix-blend-multiply dark:mix-blend-screen" 
            />
            <motion.div 
                animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, -90, 0],
                }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-secondary/20 dark:bg-secondary/20 rounded-[60%_40%_30%_70%_/_60%_30%_70%_40%] blur-[80px] md:blur-[100px] pointer-events-none mix-blend-multiply dark:mix-blend-screen" 
            />

            <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center relative z-10">

                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="space-y-8 text-center lg:text-left"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 dark:border-secondary/40 backdrop-blur-md shadow-sm">
                        <Activity size={16} className="text-secondary-foreground dark:text-white" />
                        <span className="text-sm font-medium text-secondary-foreground dark:text-white">AI-Powered Recovery Assistant</span>
                    </div>

                    <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight tracking-tight text-foreground">
                        Pulihkan Kendali Diri dengan{" "}
                        <span className="gradient-text">
                            AI Coach
                        </span>{" "}
                        Personal.
                    </h1>

                    <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                        Hentikan siklus perilaku impulsif dengan bantuan AI Coach yang memahami perjalananmu. Didukung terapi kognitif perilaku (CBT) yang dipersonalisasi.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                        <Button 
                            size="lg" 
                            className="h-14 px-8 rounded-full text-lg shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ring-offset-background" 
                            asChild
                        >
                            <Link href="/assessment">
                                Mulai Perjalanan Pemulihan
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                        <Button
                            variant="outline"
                            size="lg"
                            className="h-14 px-8 rounded-full text-lg border-primary/20 text-foreground hover:bg-primary/5 hover:-translate-y-0.5 transition-all focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ring-offset-background"
                            asChild
                        >
                             <Link href="/how-it-works">
                                Cek Mode Demo
                             </Link>
                        </Button>
                    </div>
                </motion.div>

                {/* Visual Content */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 50 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="relative flex justify-center lg:justify-end"
                >
                    {/* Main Product Image Container */}
                    <motion.div
                        className="relative w-full max-w-[600px] aspect-[4/3]"
                        animate={{ y: [0, -15, 0] }}
                        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                    >
                        {/* Glow Effect behind image */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-secondary/10 rounded-3xl blur-3xl -z-10" />

                        {/* Product Image */}
                        <Image
                            src="/other_ui.png"
                            alt="Lumif App Ecosystem"
                            fill
                            className="object-contain drop-shadow-2xl"
                            priority
                        />

                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1, duration: 0.6 }}
                            className="absolute -bottom-6 -left-6 glass-card p-4 rounded-3xl flex items-center gap-4 hover:scale-105 transition-transform"
                        >
                            <div className="w-12 h-12 rounded-full bg-success/20 flex items-center justify-center text-success animate-pulse shrink-0">
                                <Activity size={24} />
                            </div>
                            <div>
                                <p className="text-xs text-muted-foreground">Daily Check-in</p>
                                <p className="text-sm font-bold text-foreground">Streak Active ✨</p>
                            </div>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
