import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Solution } from "@/components/solution";
import { Features } from "@/components/features";
import { HowItWorks } from "@/components/how-it-works";
import { Assessment } from "@/components/assessment";
import { Footer } from "@/components/footer";

export default function Home() {
    return (
        <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
            <Navbar />
            <Hero />
            <Features />
            <HowItWorks />
            <Solution />
            <Assessment />
            <Footer />
        </main>
    );
}
