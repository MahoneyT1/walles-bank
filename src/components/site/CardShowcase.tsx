import { Button } from "@/components/ui/button";
import { ArrowUpRight, Wifi } from "lucide-react";
import cardImage from "@/assets/card.jpg";


export const CardShowcase = () => {
    return (
        <section className="relative overflow-hidden bg-primary py-24 text-primary-foreground lg:py-32">
            <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_70%_30%,hsl(var(--accent)/0.25),transparent_70%)]" />

            <div className="container relative grid items-center gap-16 lg:grid-cols-2">
                <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-accent-soft/80">Walles Reserve</p>
                    <h2 className="mt-4 font-serif text-5xl leading-[1.05] tracking-tight text-balance lg:text-6xl">
                        A card that earns its place in your wallet.
                    </h2>
                    <p className="mt-6 max-w-lg text-lg text-primary-foreground/70">
                        Solid metal. 2% cash back on everything. Lounge access in 1,400+ airports.
                        Designed for those who notice details.
                    </p>

                    <ul className="mt-10 grid gap-4 text-sm">
                        {[
                            "2% unlimited cash back, no categories",
                            "$0 foreign transaction fees",
                            "Concierge service, 24/7",
                            "Apple Pay & Google Pay on day one",
                        ].map((item) => (
                            <li key={item} className="flex items-center gap-3">
                                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/20 text-accent">✓</span>
                                <span className="text-primary-foreground/85">{item}</span>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-10 flex gap-3">
                        <Button variant="accent" size="lg">
                            Apply for Reserve <ArrowUpRight className="h-4 w-4" />
                        </Button>
                    </div>
                </div>

                {/* Card visual */}
                <div className="relative flex items-center justify-center">
                    <div className="absolute h-[440px] w-[440px] rounded-full bg-accent/15 blur-3xl" />
                    <div className="relative aspect-[1.586/1] w-full max-w-md rotate-[-8deg] overflow-hidden rounded-2xl bg-gradient-card p-7 shadow-card ring-1 ring-white/10 transition-transform duration-700 hover:rotate-0">
                        <img
                            src={cardImage}
                            alt=""
                            aria-hidden
                            loading="lazy"
                            width={1024}
                            height={1024}
                            className="absolute inset-0 h-full w-full object-cover opacity-60 mix-blend-luminosity"
                        />
                        <div className="relative flex h-full flex-col justify-between">
                            <div className="flex items-start justify-between">
                                <span className="font-serif text-2xl tracking-tight">Walles<span className="text-accent">·</span>Bank</span>
                                <Wifi className="h-6 w-6 rotate-90 opacity-80" />
                            </div>
                            <div>
                                <div className="h-9 w-12 rounded-md bg-gold/90" />
                                <p className="mt-5 font-mono text-lg tracking-[0.3em]">5249  ····  ····  4827</p>
                                <div className="mt-4 flex items-end justify-between text-xs uppercase tracking-widest opacity-80">
                                    <div>
                                        <p className="text-[10px] opacity-60">Cardholder</p>
                                        <p>A. MORGAN</p>
                                    </div>
                                    <p className="font-serif text-xl normal-case tracking-normal italic">Reserve</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
