const stats = [
    { value: "$84B+", label: "Assets under management" },
    { value: "2.4M", label: "Active customers" },
    { value: "4.85%", label: "Savings APY" },
    { value: "A+", label: "S&P credit rating" },
];

export const Stats = () => {
    return (
        <section className="border-y border-border py-20">
            <div className="container">
                <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
                    {stats.map((s) => (
                        <div key={s.label} className="border-l border-border pl-6">
                            <p className="font-serif text-5xl text-primary lg:text-6xl">{s.value}</p>
                            <p className="mt-3 text-sm uppercase tracking-wider text-muted-foreground">{s.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
