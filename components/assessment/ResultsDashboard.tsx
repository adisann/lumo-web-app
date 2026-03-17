'use client';

import { motion } from 'framer-motion';
import { AssessmentResult } from '@/lib/calculate-assessment';
import { ARCHETYPE_INSIGHTS } from '@/lib/assessment-data';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface ResultsDashboardProps {
  result: AssessmentResult;
  rawAnswers: (number | null)[];
}

export function ResultsDashboard({ result, rawAnswers }: ResultsDashboardProps) {
  const { scores, habitLevel, archetype } = result;

  // Radar Chart Data (Dimension Scores)
  const radarData = [
    { subject: 'Frekuensi', A: scores.frequency, fullMark: 5 },
    { subject: 'Kontrol', A: scores.control, fullMark: 5 },
    { subject: 'Eskalasi', A: scores.escalation, fullMark: 5 },
    { subject: 'Dampak', A: scores.impact, fullMark: 5 },
    { subject: 'Pemicu', A: scores.trigger, fullMark: 5 },
  ];

  // Bar Chart Data (Trigger Map - Q16-Q20)
  // Index 15 = Q16 Boredom, Index 16 = Q17 Stress, Index 17 = Q18 Loneliness (Custom/Solo), 
  // Index 18 = Q19 Fatigue, Index 19 = Q20 Urge without limits
  const triggerData = [
    { name: 'Boredom', score: rawAnswers[15] || 1, fill: '#3b82f6' },
    { name: 'Stress', score: rawAnswers[16] || 1, fill: '#ef4444' },
    { name: 'Loneliness', score: rawAnswers[17] || 1, fill: '#eab308' },
    { name: 'Fatigue', score: rawAnswers[18] || 1, fill: '#8b5cf6' },
    { name: 'Urge', score: rawAnswers[19] || 1, fill: '#f97316' },
  ];

  const insightText = ARCHETYPE_INSIGHTS[archetype] || 'Pola unik terdeteksi. Diskusi lebih lanjut dapat membantu.';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="w-full max-w-2xl mx-auto space-y-8 p-4 md:p-6"
    >
      {/* Header Info */}
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Hasil Analisis Anda</h2>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Badge variant={habitLevel === 'Healthy Pattern' ? 'default' : habitLevel === 'At-Risk Pattern' ? 'secondary' : 'destructive'} className="text-sm px-3 py-1">
            {habitLevel}
          </Badge>
          <Badge variant="outline" className="text-sm px-3 py-1 bg-primary/10 text-primary border-primary/20">
            {archetype}
          </Badge>
        </div>
      </div>

      {/* Insight Box */}
      <Card className="border-l-4 border-l-primary bg-primary/5">
        <CardContent className="pt-6">
          <p className="text-foreground leading-relaxed font-medium">
            "{insightText}"
          </p>
        </CardContent>
      </Card>

      {/* Radar Chart: Dimension Scores */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Dimension Scores</CardTitle>
        </CardHeader>
        <CardContent className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
              <PolarGrid className="stroke-muted" />
              <PolarAngleAxis dataKey="subject" className="text-xs md:text-sm font-medium fill-foreground" />
              <PolarRadiusAxis angle={30} domain={[0, 5]} className="text-xs fill-muted-foreground" />
              <Radar
                name="Score"
                dataKey="A"
                stroke="hsl(var(--primary))"
                fill="hsl(var(--primary))"
                fillOpacity={0.4}
              />
            </RadarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Bar Chart: Trigger Map */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Trigger Map</CardTitle>
        </CardHeader>
        <CardContent className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={triggerData} margin={{ top: 20, right: 30, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-muted" />
              <XAxis dataKey="name" className="text-xs md:text-sm fill-foreground" tickLine={false} axisLine={false} />
              <YAxis domain={[0, 5]} ticks={[1, 2, 3, 4, 5]} className="text-xs fill-muted-foreground" tickLine={false} axisLine={false} />
              <Tooltip 
                cursor={{ fill: 'hsl(var(--muted))', opacity: 0.4 }}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="score" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* CTA */}
      <div className="text-center space-y-4 pt-6 pb-12">
        <p className="text-muted-foreground font-medium italic">Kamu sudah menyadari — itu langkah pertama.</p>
        <h3 className="text-2xl font-bold">Mulai perjalanan pulih dengan Lumif.</h3>
        <p className="text-sm text-muted-foreground max-w-md mx-auto">
          Lumif adalah pendamping digital untuk membantu memahami pola perilaku dan membangun kebiasaan sehat.
        </p>
        <Button size="lg" className="rounded-full px-8 py-6 text-lg w-full md:w-auto shadow-lg shadow-primary/25">
          Gabung Early Access
        </Button>
      </div>
    </motion.div>
  );
}
