import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";


export const CTA = () => {
    return (
        <section className="py-24 lg:py-32">
            <div className="container">
                <div className="relative overflow-hidden rounded-3xl bg-gradient-card p-12 text-primary-foreground shadow-card lg:p-20">
                    <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent/30 blur-3xl" />
                    <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-gold/20 blur-3xl" />

                    <div className="relative max-w-2xl">
                        <h2 className="font-serif text-4xl leading-tight tracking-tight text-balance lg:text-6xl">
                            Open your account in <span className="italic text-accent">two minutes</span>.
                        </h2>
                        <p className="mt-6 text-lg text-primary-foreground/75">
                            No paperwork, no branch visits, no monthly fees. Just better banking — starting today.
                        </p>
                        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                            <Button variant="accent" size="lg">
                                Get started <ArrowRight className="h-4 w-4" />
                            </Button>
                            <Button
                                variant="outline"
                                size="lg"
                                className="rounded-full border-primary-foreground/20 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                            >
                                Compare accounts
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
