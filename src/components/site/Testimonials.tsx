const testimonials = [
    {
        quote: "Switching to Walles Bank felt like upgrading from coach to first class. Everything just works — and the design is genuinely beautiful.",
        name: "Elena Park",
        role: "Founder, Northwind Studio",
    },
    {
        quote: "I've banked at three of the big four. None of them come close to the clarity and care I get here.",
        name: "Marcus Chen",
        role: "Senior PM, Acme Corp",
    },
    {
        quote: "Their wealth team helped me restructure my portfolio in a single afternoon. Personal, sharp, no upselling.",
        name: "Priya Raman",
        role: "Independent consultant",
    },
];

export const Testimonials = () => {
    return (
        <section className="bg-secondary/40 py-24 lg:py-32">
            <div className="container">
                <div className="mx-auto max-w-2xl text-center">
                    <p className="text-xs uppercase tracking-[0.2em] text-accent">From our customers</p>
                    <h2 className="mt-4 font-serif text-4xl tracking-tight text-primary text-balance lg:text-5xl">
                        People who've left their old bank.
                    </h2>
                </div>

                <div className="mt-16 grid gap-6 lg:grid-cols-3">
                    {testimonials.map((t) => (
                        <figure
                            key={t.name}
                            className="flex flex-col justify-between rounded-2xl bg-background p-8 shadow-soft ring-1 ring-border transition-shadow duration-300 hover:shadow-elegant"
                        >
                            <blockquote className="font-serif text-xl leading-snug text-primary text-balance">
                                "{t.quote}"
                            </blockquote>
                            <figcaption className="mt-8 border-t border-border pt-5">
                                <p className="text-sm font-semibold text-primary">{t.name}</p>
                                <p className="text-sm text-muted-foreground">{t.role}</p>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
};
