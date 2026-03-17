import Link from "next/link";
import { Instagram, Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-muted/30 border-t border-border pt-20 pb-10">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
                    
                    {/* Brand & Social Column */}
                    <div className="lg:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
                        <Link href="/" className="inline-block mb-6">
                            <span className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent-yellow">Lumif</span>
                        </Link>
                        <p className="text-muted-foreground text-sm leading-relaxed max-w-sm mb-8">
                            Aplikasi pemulihan candu digital cerdas. Menghentikan siklus impulsif dan mengembalikan kendali ke tanganmu melalui intervensi berbasis AI dan CBT.
                        </p>
                        
                        <div className="flex items-center gap-4">
                            <a 
                                href="#" 
                                target="_blank" 
                                rel="noreferrer"
                                className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:shadow-lg hover:-translate-y-1 transition-all"
                                aria-label="Instagram"
                            >
                                <Instagram size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Links Columns */}
                    <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center sm:text-left">
                        
                        {/* Column 1: Perusahaan */}
                        <div>
                            <h3 className="font-semibold text-foreground mb-6">Perusahaan</h3>
                            <ul className="space-y-4">
                                <li>
                                    <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Tentang Kami</Link>
                                </li>
                            </ul>
                        </div>

                        {/* Column 2: Bantuan */}
                        <div>
                            <h3 className="font-semibold text-foreground mb-6">Bantuan</h3>
                            <ul className="space-y-4">
                                <li>
                                    <Link href="#faq" className="text-sm text-muted-foreground hover:text-primary transition-colors">FAQ</Link>
                                </li>
                                <li>
                                    <a 
                                        href="mailto:lumifonwork@gmail.com" 
                                        className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center justify-center sm:justify-start gap-2 group"
                                    >
                                        <Mail size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
                                        lumifonwork@gmail.com
                                    </a>
                                </li>
                            </ul>
                        </div>

                        {/* Column 3: Legal & Resources */}
                        <div>
                            <h3 className="font-semibold text-foreground mb-6">Legal</h3>
                            <ul className="space-y-4">
                                <li>
                                    <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Kebijakan Privasi</Link>
                                </li>
                                <li>
                                    <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Syarat & Ketentuan</Link>
                                </li>
                                <li>
                                    <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Keamanan Data</Link>
                                </li>
                            </ul>
                        </div>
                        
                    </div>
                </div>

                {/* Bottom Bar: Copyright */}
                <div className="pt-8 border-t border-border flex flex-col items-center gap-6">
                    
                    <p className="text-xs text-muted-foreground/80">
                        &copy; {currentYear} Lumif Digital Therapeutics. Hak Cipta Dilindungi.
                    </p>
                </div>
            </div>
        </footer>
    );
}
