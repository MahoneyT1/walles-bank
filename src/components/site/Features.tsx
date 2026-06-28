import { Wallet, TrendingUp, Shield, Smartphone, Globe2, PiggyBank } from "lucide-react";

const features = [
    {
        icon: Wallet,
        title: "Everyday Checking",
        desc: "No fees, no minimums. Get paid up to two days early with direct deposit.",
    },
    {
        icon: PiggyBank,
        title: "High-Yield Savings",
        desc: "Earn 4.85% APY — over 10× the national average. Compounded daily.",
    },
    {
        icon: TrendingUp,
        title: "Wealth & Investing",
        desc: "Curated portfolios and one-on-one access to certified advisors.",
    },
    {
        icon: Shield,
        title: "Fortress Security",
        desc: "Hardware-grade encryption, biometric login, and FDIC insurance up to $250K.",
    },
    {
        icon: Smartphone,
        title: "Mobile-First",
        desc: "Deposit, transfer, invest and freeze cards in seconds — from anywhere.",
    },
    {
        icon: Globe2,
        title: "Global Transfers",
        desc: "Send money to 130+ countries with transparent, mid-market rates.",
    },
];

export const Features = () => {
    return (
        <section id="personal" className="py-24 lg:py-32">
            <div className="container">
                <div className="mx-auto max-w-2xl text-center">
                    <p className="text-xs uppercase tracking-[0.2em] text-accent">What we offer</p>
                    <h2 className="mt-4 font-serif text-4xl tracking-tight text-primary text-balance lg:text-5xl">
                        Every account you'll need, <span className="italic">none</span> you won't.
                    </h2>
                    <p className="mt-5 text-lg text-muted-foreground">
                        From your daily coffee to your retirement strategy — Walles Bank covers the full spectrum of modern finance.
                    </p>
                </div>

                <div className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-border ring-1 ring-border md:grid-cols-2 lg:grid-cols-3">
                    {features.map((f) => (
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
