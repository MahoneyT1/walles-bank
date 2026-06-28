import { ReactNode, useEffect } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";

interface PageLayoutProps {
    title: string;
    description: string;
    children: ReactNode;
}

export const PageLayout = ({ title, description, children }: PageLayoutProps) => {
    useEffect(() => {
        document.title = title;
        let meta = document.querySelector('meta[name="description"]');
        if (!meta) {
            meta = document.createElement("meta");
            meta.setAttribute("name", "description");
            document.head.appendChild(meta);
        }
        meta.setAttribute("content", description);
    }, [title, description]);

    return (
        <main className="min-h-screen bg-background">
            <Header />
            {children}
            <Footer />
        </main>
    );
};