import { Button } from "@/components/ui/button";
import { PageLayout } from "@/components/site/PageLayout";
import { PageHero } from "@/components/site/PageHero";
import { FeatureGrid } from "@/components/site/FeatureGrid";
import { CTA } from "@/components/site/CTA";
import { Shield, Car, Home, HeartPulse, Plane, Briefcase, ArrowRight } from "lucide-react";

const items = [
    { icon: Home, title: "Home & Renters", desc: "Coverage that adapts to your property value automatically — claims in 3 minutes." },
    { icon: Car, title: "Auto Insurance", desc: "Usage-based pricing using anonymized driving data. Pay only for what you drive." },
    { icon: HeartPulse, title: "Life & Health", desc: "Term life from $9/month with instant underwriting — no medical exam under $1M." },
    { icon: Plane, title: "Travel Cover", desc: "Auto-activates when you tap your card abroad. Cancel-for-any-reason included." },
    { icon: Briefcase, title: "Business Cover", desc: "GL, cyber and E&O policies bundled with your corporate account in one click." },
    { icon: Shield, title: "Identity Shield", desc: "$2M identity restoration, dark-web monitoring and AI deepfake protection." },
];

export default function Insurance() {
    return (
        <PageLayout
            title="Insurance — Walles Bank"
            description="Home, auto, life, travel and business insurance — bundled with your Walles Bank account."
        >
            <PageHero
                eyebrow="Insurance"
                title={<>Protection, <span className="italic text-accent">simplified</span>.</>}
                description="Walles Insurance covers what matters — home, car, health, travel and identity — with transparent pricing and 3-minute AI claims. All policies live in the same app as your accounts."
            >
                <div className="flex flex-col gap-3 sm:flex-row">
                    <Button variant="hero" size="lg">Get a quote <ArrowRight className="h-4 w-4" /></Button>
                    <Button variant="outline" size="lg" className="rounded-full">File a claim</Button>
                </div>
            </PageHero>

            <FeatureGrid
                eyebrow="Coverage"
                heading="One policy for every part of life."
                subheading="Bundle two or more policies and save up to 22% automatically."
                items={items}
            />

            <CTA />
        </PageLayout>
    );
}