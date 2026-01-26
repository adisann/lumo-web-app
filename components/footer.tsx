export function Footer() {
    return (
        <footer className="bg-background border-t border-border py-12">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="text-center md:text-left">
                        <span className="text-2xl font-bold text-foreground mb-2 block">Reliv</span>
                        <p className="text-muted-foreground text-sm max-w-xs">
                            Your partner in reclaiming control and building a healthier future through AI-powered digital therapy.
                        </p>
                    </div>

                    <div className="flex gap-8 text-sm text-muted-foreground">
                        <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-primary transition-colors">Contact Support</a>
                    </div>
                </div>
                <div className="mt-12 text-center text-xs text-muted-foreground/60">
                    © {new Date().getFullYear()} Reliv Digital Therapeutics. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
