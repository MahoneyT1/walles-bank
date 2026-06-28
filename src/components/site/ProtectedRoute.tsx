import { useEffect } from "react";
import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { useAuth } from "@/hooks/useAuth";

interface PageLayoutProps {
    title: string;
    description: string;
    children: ReactNode;
}

export const ProtectedRoute = ({ children }: { children: ReactNode }) => {
    const { session, loading } = useAuth();

    if (loading) {
        return null;
    }

    if (!session) {
        return <Navigate to="/auth" replace />;
    }

    return <>{children}</>;
};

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