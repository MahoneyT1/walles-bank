const logos = [
    "FORBES", "BLOOMBERG", "WSJ", "TECHCRUNCH", "FINANCIAL TIMES", "REUTERS", "THE ECONOMIST",
];

export const TrustBar = () => {
    return (
        <section className="border-y border-border bg-secondary/40 py-10">
            <div className="container">
                <p className="mb-6 text-center text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    Trusted by 2.4 million customers worldwide
                </p>
                <div className="relative overflow-hidden">
                    <div className="flex animate-marquee gap-16 whitespace-nowrap">
                        {[...logos, ...logos].map((logo, i) => (
                            <span key={i} className="font-serif text-2xl tracking-widest text-primary/40">
                                {logo}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
