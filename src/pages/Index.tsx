import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { TrustBar } from "@/components/site/TrustBar";
import { Features } from "@/components/site/Features";
import { CardShowcase } from "@/components/site/CardShowcase";
import { Stats } from "@/components/site/Stats";
import { Testimonials } from "@/components/site/Testimonials";
import { CTA } from "@/components/site/CTA";
import { Footer } from "@/components/site/Footer";
import { useEffect } from "react";

const Index = () => {
    useEffect(() => {
        document.title = "Walles Bank — Intelligent banking for 2026";
        const meta = document.querySelector('meta[name="description"]');
        const desc = "Walles Bank: next-generation online banking — personal, corporate, mortgage and insurance, engineered for 2026.";
        if (meta) meta.setAttribute("content", desc);
        else {
            const m = document.createElement("meta");
            m.name = "description";
            m.content = desc;
            document.head.appendChild(m);
        }
    }, []);

    return (
        <main className="min-h-screen bg-background">
            <Header />
            <h1 className="sr-only">Walles Bank — intelligent online banking for 2026</h1>
            <Hero />
            <TrustBar />
            <Features />
            <CardShowcase />
            <Stats />
            <Testimonials />
            <CTA />
            <Footer />
        </main>
    );
};

export default Index;
