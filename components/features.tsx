"use client";

import { motion } from "framer-motion";
import {
    Shield,
    Zap,
    MessageCircleHeart,
    Trophy,
    BarChart3,
    Users,
    Smile,
    Gamepad2,
    Brain
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const mainFeatures = [
    {
        icon: Smile,
        title: "Check-in Harian",
        description: "Sapaan hangat setiap hari: \"Hari ini masih kuat kan?\" Dapet stiker lucu kalau kamu bertahan!",
        color: "text-primary",
        bgColor: "bg-primary/10",
    },
    {
        icon: Shield,
        title: "Streak & Perisai",
        description: "Bangun perisai pelindungmu. Semakin lama streak-mu, semakin cerah dan kuat perisainya.",
        color: "text-success",
        bgColor: "bg-success/10",
    },
    {
        icon: Zap,
        title: "Panic Button",
        description: "Lagi tergoda? Tekan tombol merah! Dapat latihan napas, motivasi, atau tantangan push-up instan.",
        color: "text-red-500",
        bgColor: "bg-red-500/10",
    },
    {
        icon: MessageCircleHeart,
        title: "AI Buddy",
        description: "Teman curhat yang nggak nge-judge. \"Lagi bete? Jalan keluar yuk, atau minum air putih dulu.\"",
        color: "text-secondary-foreground",
        bgColor: "bg-secondary/20",
    },
    {
        icon: Gamepad2,
        title: "Permen Otak",
        description: "Mini games CBT: Pecahin balon pikiran negatif atau tulis 3 hal keren hari ini. Seru & menyembuhkan.",
        color: "text-purple-500",
        bgColor: "bg-purple-500/10",
    },
    {
        icon: Trophy,
        title: "Program Reboot",
        description: "Misi harian 14 hari sampai 100 hari. Dari hapus bookmark sampai belajar skill baru.",
        color: "text-blue-500",
        bgColor: "bg-blue-500/10",
    },
];

const subFeatures = [
    { icon: BarChart3, text: "Statistik 'Waktu Diselamatkan'" },
    { icon: Brain, text: "Motivasi Harian Personal" },
    { icon: Users, text: "Komunitas 100% Anonim" },
];

export function Features() {
    return (
        <section id="features" className="py-24 bg-background relative overflow-hidden">
            {/* Dynamic Animated Background Decoration */}
            <motion.div 
                animate={{ 
                    scale: [1, 1.05, 1],
                    rotate: [0, 45, 0],
                }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[800px] md:h-[800px] bg-primary/10 dark:bg-primary/5 rounded-[40%_60%_70%_30%_/_40%_50%_60%_50%] blur-[80px] md:blur-[120px] -z-10 mix-blend-multiply dark:mix-blend-screen" 
            />
            <motion.div 
                animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, -45, 0],
                }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-secondary/10 dark:bg-secondary/5 rounded-[60%_40%_30%_70%_/_60%_30%_70%_40%] blur-[80px] md:blur-[100px] -z-10 mix-blend-multiply dark:mix-blend-screen" 
            />

            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
                        Fitur yang Mengerti <span className="text-primary">Perjuanganmu</span>
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        Didesain tidak seperti aplikasi kesehatan biasa. Lumif adalah teman perjalanan yang asik, suportif, dan nggak membosankan.
                    </p>
                </div>

                {/* Main Features Grid */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={{
                        hidden: { opacity: 0 },
                        visible: {
                            opacity: 1,
                            transition: {
                                staggerChildren: 0.1
                            }
                        }
                    }}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
                >
                    {mainFeatures.map((feature, index) => (
                        <motion.div
                            key={index}
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
                            }}
                        >
                            <Card className="h-full border-border hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-2 glass-card group cursor-default">
                                <CardHeader>
                                    <div className={`w-12 h-12 rounded-xl ${feature.bgColor} ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                                        <feature.icon size={24} />
                                    </div>
                                    <CardTitle className="text-xl font-bold">{feature.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription className="text-base leading-relaxed">
                                        {feature.description}
                                    </CardDescription>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Sub Features / Quick List */}
                <div className="flex flex-wrap justify-center gap-4">
                    {subFeatures.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="flex flex-col items-center text-center p-4 rounded-xl glass-card border border-transparent hover:border-primary/30 transition-all duration-300 w-full sm:w-[calc(50%-1rem)] md:w-[calc(33.33%-1rem)] max-w-[300px] group cursor-default hover:shadow-lg hover:-translate-y-1"
                        >
                            <item.icon className="w-8 h-8 text-muted-foreground mb-3 group-hover:text-primary" />
                            <span className="text-sm font-medium text-foreground">{item.text}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
