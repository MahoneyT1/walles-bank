import type { LucideIcon } from 'lucide-react';

export interface FeatureItem {
    icon: LucideIcon;
    title: string;
    desc: string;
}

interface FeatureGridProps {
    eyebrow: string;
    heading: string;
    subheading?: string;
    items: FeatureItem[];
}

export const FeatureGrid = ({ eyebrow, heading, subheading, items }: FeatureGridProps) => {
    return (
        <section className="py-24 lg:py-32">
            <div className="container">
                <div className="mx-auto max-w-2xl text-center">
                    <p className="text-xs uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
                    <h2 className="mt-4 font-serif text-4xl tracking-tight text-primary text-balance lg:text-5xl">
                        {heading}
                    </h2>
                    {subheading && <p className="mt-5 text-lg text-muted-foreground">{subheading}</p>}
                </div>

                <div className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-border ring-1 ring-border md:grid-cols-2 lg:grid-cols-3">
                    {items.map((f) => (
                        <div
                            key={f.title}
                            className="group relative bg-background p-8 transition-colors duration-300 hover:bg-secondary/60 lg:p-10"
                        >
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent transition-transform duration-300 group-hover:scale-110">
                                <f.icon className="h-5 w-5" />
                            </div>
                            <h3 className="mt-6 font-serif text-2xl text-primary">{f.title}</h3>
                            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};