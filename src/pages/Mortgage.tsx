import { Button } from "@/components/ui/button";
import { PageLayout } from "@/components/site/PageLayout";
import { PageHero } from "@/components/site/PageHero";
import { FeatureGrid } from "@/components/site/FeatureGrid";
import { CTA } from "@/components/site/CTA";
import { Home, Calculator, Clock, Percent, RefreshCw, Key, ArrowRight } from "lucide-react";

const items = [
    { icon: Home, title: "Home Purchase", desc: "Fixed and adjustable-rate loans from 10 to 30 years with transparent pricing." },
    { icon: RefreshCw, title: "Refinance", desc: "Lower your rate or unlock equity in as little as 14 days — fully online." },
    { icon: Key, title: "First-Time Buyers", desc: "Down payments from 3%, gift funds welcome and dedicated buyer concierge." },
    { icon: Percent, title: "Rate Lock 90", desc: "Lock today's rate for 90 days while you shop, free of charge." },
    { icon: Clock, title: "14-Day Close", desc: "Pre-approval in 6 minutes. Average close in 14 days, not 45." },
    { icon: Calculator, title: "Smart Affordability", desc: "AI underwriting that looks at the full picture — not just your FICO score." },
];

export default function Mortgage() {
    return (
        <PageLayout
            title="Mortgages — Walles Bank"
            description="Mortgages, refinancing and home equity products with 14-day closes and transparent pricing."
        >
            <PageHero
                eyebrow="Mortgages"
                title={<>The keys to your home, <span className="italic text-accent">faster</span>.</>}
                description="Get pre-approved in six minutes, lock your rate for 90 days, and close in two weeks. No origination fees, no surprises, no paperwork mountains."
            >
                <div className="flex flex-col gap-3 sm:flex-row">
                    <Button variant="hero" size="lg">Get pre-approved <ArrowRight className="h-4 w-4" /></Button>
                    <Button variant="outline" size="lg" className="rounded-full">See today's rates</Button>
                </div>
            </PageHero>

            <section className="border-y border-border bg-secondary/40 py-16">
                <div className="container grid gap-10 text-center sm:grid-cols-3">
                    {[
                        { value: "5.74%", label: "30-yr fixed APR*" },
                        { value: "14 days", label: "Average time to close" },
                        { value: "$0", label: "Origination fees" },
                    ].map((s) => (
                        <div key={s.label}>
                            <p className="font-serif text-5xl text-primary">{s.value}</p>
                            <p className="mt-2 text-sm uppercase tracking-wider text-muted-foreground">{s.label}</p>
                        </div>
                    ))}
                </div>
            </section>

            <FeatureGrid
                eyebrow="Mortgage products"
                heading="A loan for every life stage."
                items={items}
            />

            <CTA />
        </PageLayout>
    );
}