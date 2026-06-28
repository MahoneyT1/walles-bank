import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck } from "lucide-react";
import heroImage from "@/assets/hero-abstract.jpg";


export const Hero = () => {
    return (
        <section className="relative overflow-hidden bg-gradient-hero">
            <div className="container relative grid gap-16 py-20 lg:grid-cols-12 lg:gap-8 lg:py-32">
                {/* Left — copy */}
                <div className="lg:col-span-7">
                    <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-primary/10 bg-secondary/60 px-4 py-1.5 text-xs font-medium text-primary">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        FDIC insured · Banking for 2026
                    </div>

                    <h1 className="animate-fade-up mt-8 font-serif text-5xl leading-[1.02] tracking-tight text-primary text-balance sm:text-6xl lg:text-7xl xl:text-[5.5rem]" style={{ animationDelay: "0.1s" }}>
                        Intelligent<br />
                        banking, <span className="italic text-accent">built</span><br />
                        for 2026.
                    </h1>

                    <p className="animate-fade-up mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground" style={{ animationDelay: "0.2s" }}>
                        Walles Bank unifies your personal accounts, corporate treasury, mortgage and insurance —
                        powered by real-time AI, biometric security, and zero hidden fees.
                    </p>

                    <div className="animate-fade-up mt-10 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.3s" }}>
                        <Button variant="hero" size="lg">
                            Open an account <ArrowRight className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="lg" className="rounded-full">
                            Talk to a banker
                        </Button>
                    </div>

                    <div className="animate-fade-up mt-12 flex items-center gap-6 text-sm text-muted-foreground" style={{ animationDelay: "0.4s" }}>
                        <div className="flex items-center gap-2">
                            <ShieldCheck className="h-4 w-4 text-accent" />
                            256-bit encryption
                        </div>
                        <div className="hidden sm:block">·</div>
                        <div className="hidden sm:block">No monthly fees</div>
                        <div className="hidden md:block">·</div>
                        <div className="hidden md:block">2 min sign-up</div>
                    </div>
                </div>

                {/* Right — visual */}
                <div className="relative lg:col-span-5">
                    <div className="animate-float-slow relative">
                        <div className="absolute -inset-8 rounded-[2rem] bg-accent/10 blur-3xl" />
                        <div className="relative overflow-hidden rounded-[2rem] shadow-card">
                            <img
                                src={heroImage}
                                alt="Abstract fluid form representing the flow of money"
                                width={1280}
                                height={1280}
                                className="h-full w-full object-cover"
                            />
                        </div>
                    </div>

                    {/* Floating stat card */}
                    <div className="absolute -bottom-6 -left-6 hidden w-64 rounded-2xl bg-background p-5 shadow-elegant ring-1 ring-border md:block">
                        <p className="text-xs uppercase tracking-wider text-muted-foreground">Total balance</p>
                        <p className="mt-1 font-serif text-3xl text-primary">$48,210.55</p>
                        <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-accent">
                            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                            +4.2% this month
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
