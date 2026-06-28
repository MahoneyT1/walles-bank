import { Button } from "@/components/ui/button";
import { PageLayout } from "@/components/site/PageLayout";
import { PageHero } from "@/components/site/PageHero";
import { FeatureGrid } from "@/components/site/FeatureGrid";
import { CTA } from "@/components/site/CTA";
import { Wallet, PiggyBank, CreditCard, Smartphone, Sparkles, ShieldCheck, ArrowRight } from "lucide-react";

const items = [
    { icon: Wallet, title: "Smart Checking", desc: "No fees, no minimums. Get paid up to two days early with direct deposit." },
    { icon: PiggyBank, title: "High-Yield Savings", desc: "Earn 4.85% APY — over 10× the national average. Compounded daily." },
    { icon: CreditCard, title: "Walles Debit", desc: "Metal debit card with instant freeze, virtual numbers and cashback on essentials." },
    { icon: Sparkles, title: "AI Money Coach", desc: "An on-device assistant that forecasts your cashflow and nudges smarter spending." },
    { icon: Smartphone, title: "Tap-to-Pay 2.0", desc: "Pay, split and send across 38 countries — natively from your phone or wearable." },
    { icon: ShieldCheck, title: "Zero-Liability", desc: "Biometric login, passkeys, real-time fraud blocking and $250K FDIC protection." },
];

export default function Personal() {
    return (
        <PageLayout
            title="Personal Banking — Walles Bank"
            description="Personal accounts, savings, debit and AI money coaching designed for everyday life in 2026."
        >
            <PageHero
                eyebrow="Personal Banking"
                title={<>Banking that <span className="italic text-accent">moves</span> with you.</>}
                description="Open a Walles account in under two minutes. Spend, save, invest and budget — all from one beautifully simple app, with AI working quietly in the background."
            >
                <div className="flex flex-col gap-3 sm:flex-row">
                    <Button variant="hero" size="lg">Open a personal account <ArrowRight className="h-4 w-4" /></Button>
                    <Button variant="outline" size="lg" className="rounded-full">Compare plans</Button>
                </div>
            </PageHero>

            <FeatureGrid
                eyebrow="What's included"
                heading="Everything for your everyday."
                subheading="One account. Every tool you need to spend smart and save automatically."
                items={items}
            />

            <CTA />
        </PageLayout>
    );
}