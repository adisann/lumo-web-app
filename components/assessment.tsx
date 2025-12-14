"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AssessmentModal } from "./assessment-modal";
import { ArrowRight } from "lucide-react";

export function Assessment() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <section id="assessment" className="py-24 bg-muted/30 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-50 [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

            <div className="container mx-auto px-4 relative z-10 max-w-4xl text-center">
                <div className="mb-12">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">
                        Seberapa Sehat <span className="text-primary">Kondisi Neuro-Behavioral</span> Anda?
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Kecanduan seringkali tidak terdeteksi hingga terlambat. Lakukan tes singkat 1 menit untuk mengetahui profil risiko Anda dan dapatkan rekomendasi solusi yang tepat.
                    </p>
                </div>

                <Card className="bg-background/50 backdrop-blur-sm border-primary/20 shadow-xl overflow-hidden relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <CardContent className="p-12">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                            <div className="text-left space-y-2">
                                <h3 className="text-2xl font-bold">Mulai Self-Assessment</h3>
                                <p className="text-muted-foreground">5 Pertanyaan • Gratis • Privasi Terjamin</p>
                            </div>
                            <Button
                                size="lg"
                                className="h-14 px-8 text-lg rounded-full shadow-lg shadow-primary/25 animate-pulse hover:animate-none"
                                onClick={() => setIsModalOpen(true)}
                            >
                                Cek Risiko Sekarang
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                <p className="mt-8 text-sm text-muted-foreground/60">
                    Data Anda diproses secara lokal di perangkat Anda dan tidak disimpan di server kami tanpa persetujuan Anda.
                </p>
            </div>

            <AssessmentModal isOpen={isModalOpen} onOpenChange={setIsModalOpen} />
        </section>
    );
}
