"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Activity } from "lucide-react";

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center pt-32 pb-12 overflow-hidden bg-background">
            {/* Background Blobs - Adjusted for Light Mode */}
            <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-primary/10 dark:bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-secondary/10 dark:bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center relative z-10">

                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="space-y-8 text-center lg:text-left"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 backdrop-blur-sm">
                        <Activity size={16} className="text-secondary-foreground" />
                        <span className="text-sm font-medium text-secondary-foreground">AI-Powered Recovery Assistant</span>
                    </div>

                    <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight tracking-tight text-foreground">
                        Pulihkan Kendali Diri dengan{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                            Neuro-Biometrik
                        </span>{" "}
                        Adaptif.
                    </h1>

                    <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                        Hentikan siklus perilaku impulsif dengan bantuan pemantauan biometrik real-time dan intervensi berbasis AI. Scientific. Safe. Personal.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                        <Button size="lg" className="h-14 px-8 rounded-full text-lg shadow-lg shadow-primary/25">
                            Mulai Perjalanan Pemulihan
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                        <Button
                            variant="outline"
                            size="lg"
                            className="h-14 px-8 rounded-full text-lg border-primary/20 text-foreground hover:bg-primary/5"
                            onClick={() => document.getElementById("assessment")?.scrollIntoView({ behavior: "smooth" })}
                        >
                            Cek Tingkat Risiko (Free)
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
                            src="/ui_devices_products.png"
                            alt="Lumo App and Devices Ecosystem"
                            fill
                            className="object-contain drop-shadow-2xl"
                            priority
                        />

                        {/* Floating Badges */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1, duration: 0.6 }}
                            className="absolute -bottom-6 -left-6 bg-card/80 backdrop-blur-md border border-border p-4 rounded-2xl shadow-xl flex items-center gap-3 hover:scale-105 transition-transform"
                        >
                            <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center text-success animate-pulse">
                                <Activity size={20} />
                            </div>
                            <div>
                                <p className="text-xs text-muted-foreground">Heart Rate Variability</p>
                                <p className="text-sm font-bold text-foreground">Optimized</p>
                            </div>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
