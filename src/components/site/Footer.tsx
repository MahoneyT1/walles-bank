const cols = [
    {
        title: "Personal",
        items: ["Checking", "Savings", "Credit cards", "Loans", "Mortgages"],
    },
    {
        title: "Business",
        items: ["Business checking", "Merchant services", "Lines of credit", "Payroll"],
    },
    {
        title: "Wealth",
        items: ["Investing", "Retirement", "Trusts & estates", "Private banking"],
    },
    {
        title: "Company",
        items: ["About", "Careers", "Press", "Security", "Contact"],
    },
];

export const Footer = () => {
    return (
        <footer className="border-t border-border bg-background pt-20 pb-10">
            <div className="container">
                <div className="grid gap-12 lg:grid-cols-12">
                    <div className="lg:col-span-4">
                        <div className="flex items-center gap-2">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                                <span className="font-serif text-xl leading-none">W</span>
                            </div>
                            <span className="font-serif text-2xl tracking-tight text-primary">
                                Walles<span className="text-accent">·</span>Bank
                            </span>
                        </div>
                        <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
                            Intelligent banking for 2026 — personal, corporate, mortgage and insurance, in one platform. FDIC insured up to $250,000.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
                        {cols.map((c) => (
                            <div key={c.title}>
                                <p className="text-sm font-semibold text-primary">{c.title}</p>
                                <ul className="mt-4 space-y-3">
                                    {c.items.map((i) => (
                                        <li key={i}>
                                            <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                                                {i}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center">
                    <p>© {new Date().getFullYear()} Walles Bank, N.A. Member FDIC. Equal Housing Lender.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-primary">Privacy</a>
                        <a href="#" className="hover:text-primary">Terms</a>
                        <a href="#" className="hover:text-primary">Disclosures</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
