"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const faqs = [
    {
        question: "Bagaimana Lumif melindungi privasi pengguna?",
        answer: "Keamanan Anda adalah prioritas kami. Semua data pengguna dienkripsi secara end-to-end, disimpan secara anonim, dan kami tidak pernah menjual data Anda ke pihak ketiga. Anda mengontrol penuh data Anda."
    },
    {
        question: "Berapa lama waktu yang direkomendasikan untuk menggunakan aplikasi ini setiap hari?",
        answer: "Lumif dirancang untuk tidak menambah beban screen time Anda. Cukup luangkan 3-5 menit sehari untuk check-in harian, jurnal pendek, atau melakukan mini games CBT. Semuanya singkat dan berorientasi pada tindakan."
    },
    {
        question: "Apakah intervensi AI di aplikasi benar-benar terbukti secara psikologis?",
        answer: "Ya. AI Coach kami dilatih menggunakan prinsip-prinsip Cognitive Behavioral Therapy (CBT) yang telah terbukti secara klinis membantu mengubah pola pikir dan kebiasaan negatif menjadi lebih positif."
    },
    {
        question: "Bagaimana fitur 'Panic Button' bekerja ketika saya sedang tergoda?",
        answer: "Saat Anda merasa akan melakukan perilaku impulsif, tekan tombol merah 'Panic'. Lumif akan segera memandu Anda melakukan latihan pernapasan grounding, menampilkan pengingat yang Anda tulis di saat rasional, atau memberikan distraksi singkat."
    },
    {
        question: "Apakah saya harus membayar untuk mendapatkan hasil?",
        answer: "Asesmen dan fitur dasar pemantauan dapat digunakan secara gratis. Tersedia paket premium bagi yang menginginkan panduan AI Coach lebih mendalam dan modul pemulihan komprehensif 100 hari."
    },
    {
        question: "Apakah Lumif bisa digunakan bersamaan dengan terapi psikolog profesional?",
        answer: "Sangat disarankan! Lumif bukanlah pengganti terapi medis atau psikologis profesional, melainkan alat pelengkap (komplementer) yang sangat baik untuk mencatat mood tracker harian dan journaling yang bisa didiskusikan dengan terapis Anda."
    },
    {
        question: "Apa yang membuat Lumif berbeda dari aplikasi pemblokir layar (screen blocker)?",
        answer: "Pemblokir layar seringkali memicu rasa marah atau mencari celah (bypass). Lumif tidak memblokir Anda secara paksa, melainkan membangun kesadaran diri (mindfulness) dari dalam untuk membuat pilihan yang lebih baik dan mengubah pola dopamin."
    },
    {
        question: "Bisakah saya berinteraksi dengan pengguna lain untuk saling mendukung?",
        answer: "Kenyamanan dan anonimitas adalah hal terpenting. Kami memiliki fitur Komunitas di mana pengguna bisa saling membagikan pencapaian (streak) dan saling menyemangati sepenuhnya secara anonim."
    },
    {
        question: "Bagaimana jika saya 'relapse' (kambuh) dan merusak streak saya?",
        answer: "Tidak apa-apa, itu bagian normal dari pemulihan. Lumif didesain bebas dari penghakiman. Kami tidak akan membuat Anda merasa bersalah. Sebaliknya, aplikasi akan menganalisis pemicu Anda saat 'kambuh' dan membantu membangun pertahanan yang lebih baik."
    },
    {
        question: "Bagaimana cara mencabut atau menghapus akun dan seluruh data saya?",
        answer: "Kapan pun Anda mau, Anda dapat membuka halaman Pengaturan dan memilih 'Hapus Akun'. Seluruh histori check-in, data profil, dan interaksi AI Anda akan dihapus secara permanen dari server kami dalam 1x24 jam."
    }
];

export function FaqSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const [showAll, setShowAll] = useState(false);

    const displayedFaqs = showAll ? faqs : faqs.slice(0, 5);

    return (
        <section id="faq" className="py-24 bg-muted/10 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-secondary/10 dark:bg-secondary/5 rounded-full blur-[100px] -z-10 mix-blend-multiply dark:mix-blend-screen" />

            <div className="container mx-auto px-4 max-w-4xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
                        Pertanyaan yang <span className="text-primary">Sering Diajukan</span>
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Masih ragu? Temukan jawaban tentang keamanan data, metode terapi, dan fitur pemulihan kami di sini.
                    </p>
                </div>

                <div className="space-y-4 mb-12">
                    {displayedFaqs.map((faq, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <motion.div 
                                key={index}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="glass-card rounded-2xl overflow-hidden border border-border/50 hover:border-primary/30 transition-colors"
                            >
                                <button
                                    onClick={() => setOpenIndex(isOpen ? null : index)}
                                    className="w-full px-6 py-5 flex items-center justify-between text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
                                >
                                    <span className="font-semibold text-foreground md:text-lg pr-8">{faq.question}</span>
                                    <ChevronDown 
                                        className={`w-5 h-5 text-primary shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                                    />
                                </button>
                                <AnimatePresence>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: "easeInOut" }}
                                        >
                                            <div className="px-6 pb-6 pt-0 text-muted-foreground leading-relaxed border-t border-border/30 mt-2 pt-4">
                                                {faq.answer}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>

                {!showAll && (
                    <div className="flex justify-center mb-20">
                        <Button 
                            variant="ghost" 
                            className="text-primary hover:text-primary hover:bg-primary/10 rounded-full px-6 transition-all focus-visible:ring-2 focus-visible:ring-primary"
                            onClick={() => setShowAll(true)}
                        >
                            Tampilkan Lebih Banyak Pertanyaan
                            <ChevronDown className="ml-2 w-4 h-4" />
                        </Button>
                    </div>
                )}

                {/* Secondary CTA */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="mt-12 text-center p-8 md:p-12 glass-card rounded-3xl bg-primary/5 border border-primary/20 relative"
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent pointer-events-none rounded-3xl" />
                    <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4 relative z-10 w-full">Sudah Temukan Jawabannya?</h3>
                    <p className="text-muted-foreground mb-8 max-w-lg mx-auto relative z-10">Langkah pertama kadang terasa berat. Mari mulai perjalanan ini bersama AI-Coach yang hanya fokus pada pemulihanmu.</p>
                    <Button
                        size="lg"
                        className="h-14 px-8 rounded-full text-lg shadow-lg shadow-primary/25 hover:shadow-primary/40 focus-visible:ring-2 focus-visible:ring-primary hover:-translate-y-0.5 transition-all w-full sm:w-auto relative z-10"
                        asChild
                    >
                        <Link href="/assessment">
                            Ambil Asesmen Sekarang
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}
