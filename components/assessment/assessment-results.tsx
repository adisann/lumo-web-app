"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, RotateCcw, Home } from "lucide-react";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from "recharts";

interface AssessmentResultsProps {
  scorePercentage: number;
  answers: Record<string, number>;
}

export function AssessmentResults({ scorePercentage, answers }: AssessmentResultsProps) {
  // Determine Category based on User prompt
  // 0-25% Hijau / 26-50% Kuning / 51-75% Oranye / 76-100% Merah
  let badgeColor = "bg-success";
  let textColor = "text-success";
  let circleColor = "#2D936C";
  let label = "Rendah";

  if (scorePercentage > 75) {
    badgeColor = "bg-destructive";
    textColor = "text-destructive";
    circleColor = "#ef4444";
    label = "Sangat Tinggi (Merah)";
  } else if (scorePercentage > 50) {
    badgeColor = "bg-accent-orange";
    textColor = "text-accent-orange";
    circleColor = "#FF8200";
    label = "Tinggi (Oranye)";
  } else if (scorePercentage > 25) {
    badgeColor = "bg-accent-yellow";
    textColor = "text-accent-yellow";
    circleColor = "#EDBF45";
    label = "Sedang (Kuning)";
  } else {
    label = "Rendah (Hijau)";
  }

  // Generate Insights based on specific answer categories to show we analyze patterns
  const insights: string[] = [];
  
  // Scoring per dimension (each dimension has max score of 16-12)
  const freqScore = (answers['q1'] || 0) + (answers['q2'] || 0) + (answers['q3'] || 0) + (answers['q4'] || 0); // max 16
  const intensityScore = (answers['q5'] || 0) + (answers['q6'] || 0) + (answers['q7'] || 0) + (answers['q8'] || 0); // max 16
  const impactScore = (answers['q9'] || 0) + (answers['q10'] || 0) + (answers['q11'] || 0) + (answers['q12'] || 0); // max 12
  const controlScore = (answers['q13'] || 0) + (answers['q14'] || 0) + (answers['q15'] || 0) + (answers['q16'] || 0); // max 12
  const emotionScore = (answers['q17'] || 0) + (answers['q18'] || 0) + (answers['q19'] || 0) + (answers['q20'] || 0); // max 12

  // Radar Chart Data Prep (Normalize to 100% per axis)
  const radarData = [
    { subject: 'Frekuensi', A: Math.round((freqScore / 16) * 100), fullMark: 100 },
    { subject: 'Intensitas', A: Math.round((intensityScore / 16) * 100), fullMark: 100 },
    { subject: 'Dampak', A: Math.round((impactScore / 12) * 100), fullMark: 100 },
    { subject: 'Kontrol Diri', A: Math.round((1 - (controlScore / 12)) * 100), fullMark: 100 }, // Inverted for chart (higher control score = worse, so 1- makes higher = better control conceptually, but let's just plot the raw struggle score)
    { subject: 'Stabilitas Emosi', A: Math.round((emotionScore / 12) * 100), fullMark: 100 },
  ];
  // Correction: the chart maps the "struggle / risk" level. 
  radarData[3].A = Math.round((controlScore / 12) * 100); 

  // Emphatic Copywriting
  if (freqScore >= 10) {
    insights.push("Tampaknya kamu mulai menghabiskan banyak waku dan energi untuk konten ini. Mari perlahan bangun rutinitas baru yang lebih bermakna.");
  } else if (freqScore <= 4) {
    insights.push("Frekuensi aksesmu masih terkendali. Ini awal yang bagus untuk terus menjaga keseimbangan.");
  } else {
    insights.push("Kadang ada momen di mana kamu sedikit kehilangan jejak waktu, tapi kesadaranmu sudah cukup baik saat ini.");
  }

  // Impact checks
  if (impactScore >= 8) {
    insights.push("Dampak pada kehidupan sosial atau produktivitasmu mulai terasa. Jangan khawatir, kita bisa mengatur ulang prioritasmu bersama-sama.");
  }

  // Control checks
  if(controlScore >= 8) {
      insights.push("Menahan dorongan (*urge*) memang sangat sulit pada fase ini. AI-Coach kami bisa membantu menyediakan teknik grounding saat kamu butuh.");
  } else if (controlScore <= 4) {
      insights.push("Kamu punya tekad yang kuat saat merencanakanbatasan, dan ini adalah fondasi yang luar biasa untuk pemulihan jangka panjang.");
  }

  // Emotion checks
  if(emotionScore >= 8) {
      insights.push("Rasa menyesal atau stres sering muncul setelahnya. Ingat, kamu tidak sendirian, dan pemulihan selalu berjalan dengan langkah kecil tanpa penghakiman.");
  }

  // Fallback insight mapping
  if(insights.length < 3) {
      insights.push("Langkah pertamamu untuk menyadari kebiasaan ini sudah merupakan pencapaian berharga. Mari mulai perjalanan versi terbaik dirimu.");
  }

  return (
    <div className="w-full max-w-2xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-card p-8 md:p-12 rounded-3xl relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -z-10" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-orange/10 rounded-full blur-[80px] -z-10" />

        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">Hasil Analisis Kebiasaanmu</h2>
          <p className="text-muted-foreground">Berdasarkan jawabanmu dari 20 pertanyaan tadi.</p>
        </div>

        {/* Circular Progress & Badge UI */}
        <div className="flex flex-col items-center justify-center mb-10 gap-6">
          <div className={`px-4 py-2 rounded-full mb-6 ${badgeColor}/20 border border-${badgeColor}/30`}>
            <span className={`font-bold ${textColor}`}>Tingkat Risiko: {label} ({Math.round(scorePercentage)}%)</span>
          </div>

          <div className="w-full h-72 sm:h-80 -mt-4 mb-4">
             <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                  <PolarGrid stroke="var(--border)" opacity={0.5} />
                  <PolarAngleAxis dataKey="subject" className="text-xs sm:text-sm font-medium fill-muted-foreground" />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} className="hidden" />
                  <Tooltip 
                     contentStyle={{ backgroundColor: 'var(--background)', color: 'var(--foreground)', borderRadius: '8px', border: '1px solid var(--border)' }}
                     itemStyle={{ color: circleColor, fontWeight: 'bold' }}
                     formatter={(value) => [`${value}%`, 'Risiko']}
                  />
                  <Radar
                    name="Risiko"
                    dataKey="A"
                    stroke={circleColor}
                    fill={circleColor}
                    fillOpacity={0.5}
                    dot={{ r: 5, fill: circleColor, fillOpacity: 1, stroke: 'var(--background)', strokeWidth: 2 }}
                    activeDot={{ r: 7, fill: circleColor, stroke: 'var(--foreground)', strokeWidth: 2 }}
                    strokeWidth={2}
                  />
                </RadarChart>
             </ResponsiveContainer>
          </div>
        </div>

        {/* Insights */}
        <div className="space-y-4 mb-10 text-left">
          <h3 className="font-semibold text-xl mb-4">Insight untukmu:</h3>
          <ul className="space-y-3">
            {insights.map((insight, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="flex items-start gap-3 bg-muted/20 p-4 rounded-xl border border-border"
              >
                <div className="w-2 h-2 mt-2 rounded-full bg-accent-orange shrink-0" />
                <p className="text-foreground leading-relaxed text-sm md:text-base">{insight}</p>
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4 items-center justify-center w-full max-w-sm mx-auto">
          <Button size="lg" className="w-full h-14 rounded-full text-lg shadow-lg" asChild>
            <Link href="#register">
              Mulai Perjalanan Pemulihan
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="w-full h-14 rounded-full text-lg border-border hover:bg-muted/50"
            onClick={() => window.location.reload()}
          >
            <RotateCcw className="mr-2 h-5 w-5" />
            Ulangi Tes
          </Button>
          <Button
            variant="ghost"
            size="lg"
            className="w-full h-14 rounded-full text-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 mt-2"
            asChild
          >
            <Link href="/">
              <Home className="mr-2 h-5 w-5" />
              Kembali ke Beranda
            </Link>
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
