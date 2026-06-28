import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

const links = [
    { label: "Personal", to: "/personal" },
    { label: "Corporate", to: "/corporate" },
    { label: "Mortgage", to: "/mortgage" },
    { label: "Insurance", to: "/insurance" },
];

export const Header = () => {
    const [open, setOpen] = useState(false);
    const { session, signOut } = useAuth();
    const navigate = useNavigate();
    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl">
            <div className="container flex h-20 items-center justify-between">
                <Link to="/" className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                        <span className="font-serif text-xl leading-none">W</span>
                    </div>
                    <span className="font-serif text-2xl tracking-tight text-primary">Walles<span className="text-accent">·</span>Bank</span>
                </Link>

                <nav className="hidden items-center gap-8 md:flex">
                    {links.map((l) => (
                        <NavLink
                            key={l.to}
                            to={l.to}
                            className={({ isActive }) =>
                                `text-sm font-medium transition-colors hover:text-primary ${isActive ? "text-primary" : "text-muted-foreground"}`
                            }
                        >
                            {l.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="hidden items-center gap-3 md:flex">
                    {session ? (
                        <>
                            <Button variant="ghost" size="sm" onClick={() => navigate("/home")}>My home</Button>
                            <Button variant="default" size="sm" className="rounded-full px-5" onClick={async () => { await signOut(); }}>Sign out</Button>
                        </>
                    ) : (
                        <>
                            <Button variant="ghost" size="sm" onClick={() => navigate("/auth")}>Sign in</Button>
                            <Button variant="default" size="sm" className="rounded-full px-5" onClick={() => navigate("/auth")}>Open account</Button>
                        </>
                    )}
                </div>

                <button
                    className="flex h-10 w-10 items-center justify-center rounded-md border border-border md:hidden"
                    onClick={() => setOpen(!open)}
                    aria-label="Menu"
                >
                    <Menu className="h-5 w-5" />
                </button>
            </div>

            {open && (
                <div className="border-t border-border bg-background md:hidden">
                    <div className="container flex flex-col gap-4 py-6">
                        {links.map((l) => (
                            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="text-base text-foreground">{l.label}</Link>
                        ))}
                        <div className="flex flex-col gap-2 pt-4">
                            {session ? (
                                <>
                                    <Button variant="outline" onClick={() => { setOpen(false); navigate("/home"); }}>My home</Button>
                                    <Button onClick={async () => { await signOut(); setOpen(false); }}>Sign out</Button>
                                </>
                            ) : (
                                <>
                                    <Button variant="outline" onClick={() => { setOpen(false); navigate("/auth"); }}>Sign in</Button>
                                    <Button onClick={() => { setOpen(false); navigate("/auth"); }}>Open account</Button>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
};
