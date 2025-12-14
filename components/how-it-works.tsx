"use client";

import { motion } from "framer-motion";
import { MoveRight } from "lucide-react";

const steps = [
    {
        number: "01",
        title: "Pakai Lumo Band",
        description: "Kenakan gelang pintar yang nyaman. Ia akan diam-diam menjaga fisiologis kamu 24/7.",
    },
    {
        number: "02",
        title: "Deteksi Otomatis",
        description: "Saat jantung berdebar atau keringat dingin (tanda craving), Lumo Band mengirim sinyal ke App.",
    },
    {
        number: "03",
        title: "Intervensi Kilat",
        description: "App langsung kasih 'Panic Button' atau ajakan napas sebelum kamu sempat relapse.",
    },
    {
        number: "04",
        title: "Reboot & Recover",
        description: "Bangun streak baru, mainkan mini games, dan rayakan kemenangan kecil setiap hari.",
    },
];

export function HowItWorks() {
    return (
        <section id="how-it-works" className="py-24 bg-muted/20">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
                        Cara Kerja <span className="text-primary">Lumo</span>
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Sederhana tapi canggih. Integrasi hardware dan software yang bekerja otomatis untuk melindungi kamu.
                    </p>
                </div>

                <div className="relative">
                    {/* Creating a connecting line for desktop */}
                    <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent -z-10" />

                    <div className="grid md:grid-cols-4 gap-8">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2, duration: 0.6 }}
                                className="relative bg-background md:bg-transparent p-6 md:p-0 rounded-2xl border md:border-none border-border shadow-sm md:shadow-none"
                            >
                                <div className="w-24 h-24 mx-auto bg-background rounded-full border-4 border-muted flex items-center justify-center mb-6 relative z-10 shadow-sm">
                                    <span className="text-3xl font-bold text-primary">{step.number}</span>
                                </div>

                                {index < steps.length - 1 && (
                                    <div className="hidden md:block absolute top-12 -right-4 text-muted-foreground/30 z-0">
                                        <MoveRight size={32} />
                                    </div>
                                )}

                                <h3 className="text-xl font-bold text-foreground mb-3 text-center">{step.title}</h3>
                                <p className="text-muted-foreground text-center leading-relaxed text-sm">
                                    {step.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
