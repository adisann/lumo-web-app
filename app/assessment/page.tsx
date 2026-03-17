import { AssessmentForm } from "@/components/assessment/assessment-form";
import { ModeToggle } from "@/components/mode-toggle";

export const metadata = {
  title: "Asesmen Kebiasaan Digital - Lumif",
  description: "Cari tahu level risikomu dan dapatkan rekomendasi pemulihan.",
};

export default function AssessmentPage() {
  return (
    <main className="min-h-screen bg-background text-foreground pt-16 pb-12 px-4 relative overflow-hidden transition-colors duration-300">
        <div className="absolute top-4 right-4 z-50">
            <ModeToggle />
        </div>

        {/* Background Decorative Blob */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none -z-10" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-accent-orange/10 rounded-full blur-[120px] pointer-events-none -z-10" />

        <div className="container mx-auto">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 font-sans tracking-tight gradient-text py-2">
              Asesmen Kebiasaan Digital
            </h1>
            <p className="text-muted-foreground text-lg px-4">
              Jawab 20 pertanyaan berikut untuk mengetahui pola konsumsi konten dewasa (pornografi) kamu. Privasi 100% aman dan rahasia.
            </p>
          </div>

          <AssessmentForm />
        </div>
      </main>
  );
}
