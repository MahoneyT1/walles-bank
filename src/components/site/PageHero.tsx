import { ReactNode } from "react";

interface PageHeroProps {
    eyebrow: string;
    title: ReactNode;
    description: string;
    children?: ReactNode;
}

export const PageHero = ({ eyebrow, title, description, children }: PageHeroProps) => {
    return (
        <section className="relative overflow-hidden bg-gradient-hero">
            <div className="container relative py-20 lg:py-28">
                <div className="max-w-3xl">
                    <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-primary/10 bg-secondary/60 px-4 py-1.5 text-xs font-medium text-primary">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        {eyebrow}
                    </div>
                    <h1
                        className="animate-fade-up mt-8 font-serif text-5xl leading-[1.05] tracking-tight text-primary text-balance lg:text-7xl"
                        style={{ animationDelay: "0.1s" }}
                    >
                        {title}
                    </h1>
                    <p
                        className="animate-fade-up mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground"
                        style={{ animationDelay: "0.2s" }}
                    >
                        {description}
                    </p>
                    {children && (
                        <div className="animate-fade-up mt-10" style={{ animationDelay: "0.3s" }}>
                            {children}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};