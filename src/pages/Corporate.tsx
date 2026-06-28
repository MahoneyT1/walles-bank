import { Button } from "@/components/ui/button";
import { PageLayout } from "@/components/site/PageLayout";
import { PageHero } from "@/components/site/PageHero";
import { FeatureGrid } from "@/components/site/FeatureGrid";
import { CTA } from "@/components/site/CTA";
import { Building2, Banknote, LineChart, Globe2, Users, Lock, ArrowRight } from "lucide-react";

const items = [
    { icon: Building2, title: "Business Checking", desc: "Multi-entity accounts with sub-ledgers, virtual cards and automated reconciliation." },
    { icon: Banknote, title: "Treasury & Liquidity", desc: "Sweep idle cash into 5.10% money market positions with one click." },
    { icon: LineChart, title: "Working Capital", desc: "Lines of credit from $50K to $25M, underwritten in 48 hours using live data." },
    { icon: Globe2, title: "Global Payments", desc: "Local rails in 140 countries, FX at mid-market, and SWIFT GPI tracking." },
    { icon: Users, title: "Roles & Approvals", desc: "Granular permissions, dual approval, and SSO with SCIM provisioning." },
    { icon: Lock, title: "SOC 2 & ISO 27001", desc: "Bank-grade compliance, audit logs and dedicated relationship managers." },
];

export default function Corporate() {
    return (
        <PageLayout
            title="Corporate Banking — Walles Bank"
            description="Corporate accounts, treasury, working capital and global payments built for modern finance teams."
        >
            <PageHero
                eyebrow="Corporate Banking"
                title={<>Finance infrastructure for <span className="italic text-accent">modern</span> companies.</>}
                description="From seed-stage startups to global enterprises, Walles Bank gives your team a single source of truth for cash, payments and credit — with APIs that feel like they belong in 2026."
            >
                <div className="flex flex-col gap-3 sm:flex-row">
                    <Button variant="hero" size="lg">Talk to corporate sales <ArrowRight className="h-4 w-4" /></Button>
                    <Button variant="outline" size="lg" className="rounded-full">Read API docs</Button>
                </div>
            </PageHero>

            <FeatureGrid
                eyebrow="Built for finance teams"
                heading="One platform. Every workflow."
                subheading="Treasury, payments, credit and compliance — finally on the same stack."
                items={items}
            />

            <CTA />
        </PageLayout>
    );
}