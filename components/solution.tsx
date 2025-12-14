"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Activity, ShieldCheck, BrainCircuit } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
    {
        icon: Activity,
        title: "Real-time Tracking",
        description: "Memantau Heart Rate & HRV untuk mendeteksi tanda-tanda stres fisiologis sebelum relapse terjadi.",
        color: "text-primary",
        bgColor: "bg-primary/10",
    },
    {
        icon: ShieldCheck,
        title: "AI Intevention",
        description: "Algoritma cerdas memberikan intervensi tepat waktu saat mendeteksi lonjakan impuls adiktif.",
        color: "text-secondary-foreground",
        bgColor: "bg-secondary/20",
    },
    {
        icon: BrainCircuit,
        title: "CBT Modules",
        description: "Modul terapi kognitif perilaku yang dipersonalisasi untuk mengubah pola pikir jangka panjang.",
        color: "text-success",
        bgColor: "bg-success/10",
    },
];

export function Solution() {
    return (
        <section id="solution" className="py-24 bg-muted/20 relative">
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
                        Ekosistem Pemulihan <span className="text-primary">Terintegrasi</span>
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        Menggabungkan teknologi wearable canggih dengan aplikasi terapi digital untuk memberikan perlindungan 24/7.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left: Device Showcase */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative flex justify-center"
                    >
                        <div className="relative w-full max-w-[500px] aspect-square">
                            <div className="absolute inset-0 bg-primary/5 rounded-full blur-[80px]" />
                            <Image
                                src="/Lumo Band 2.png"
                                alt="Lumo Band Wearable"
                                fill
                                className="object-contain relative z-10 drop-shadow-xl"
                            />
                        </div>
                    </motion.div>

                    {/* Right: Features Grid */}
                    <div className="grid gap-6">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <Card className="bg-card border-border hover:border-primary/50 transition-colors duration-300 shadow-sm">
                                    <CardContent className="p-6 flex items-start gap-4">
                                        <div className={`p-3 rounded-xl ${feature.bgColor} ${feature.color}`}>
                                            <feature.icon size={28} />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
                                            <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
