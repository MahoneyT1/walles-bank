import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
// import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import {
    ArrowDownLeft,
    ArrowUpRight,
    CreditCard,
    Eye,
    EyeOff,
    LogOut,
    Plus,
    Send,
    TrendingUp,
    Wallet,
} from "lucide-react";
import { Link } from "react-router-dom";

interface Profile {
    full_name: string | null;
    email: string | null;
}

const accounts = [
    { name: "Everyday Checking", number: "•••• 4821", balance: 12480.32, change: "+$240 this week" },
    { name: "High-Yield Savings", number: "•••• 9034", balance: 48210.55, change: "+4.85% APY" },
    { name: "Reserve Credit", number: "•••• 1126", balance: -1248.9, change: "Due Jul 3" },
];

const transactions = [
    { id: 1, name: "Apple Store", category: "Electronics", amount: -1299.0, date: "Today" },
    { id: 2, name: "Payroll — Helix Labs", category: "Income", amount: 6850.0, date: "Yesterday" },
    { id: 3, name: "Whole Foods Market", category: "Groceries", amount: -127.45, date: "Yesterday" },
    { id: 4, name: "Transfer to Savings", category: "Transfer", amount: -2000.0, date: "Jun 12" },
    { id: 5, name: "Uber", category: "Transport", amount: -24.8, date: "Jun 11" },
    { id: 6, name: "Spotify Family", category: "Subscription", amount: -16.99, date: "Jun 10" },
];

const Home = () => {
    const { user, signOut } = useAuth();
    const navigate = useNavigate();
    const [profile, setProfile] = useState<Profile | null>(null);
    const [hidden, setHidden] = useState(false);

    useEffect(() => {
        document.title = "Home · Walles Bank";
    }, []);

    useEffect(() => {
        if (!user) return;
        supabase
            .from("profiles")
            .select("full_name, email")
            .eq("id", user.id)
            .maybeSingle()
            .then(({ data }) => setProfile(data));
    }, [user]);

    const handleSignOut = async () => {
        await signOut();
        navigate("/", { replace: true });
    };

    const firstName = (profile?.full_name ?? user?.email ?? "there").split(" ")[0].split("@")[0];
    const totalBalance = accounts.reduce((s, a) => s + a.balance, 0);
    const fmt = (n: number) =>
        new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

    return (
        <main className="min-h-screen bg-secondary/30">
            {/* Top bar */}
            <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-xl">
                <div className="container flex h-16 items-center justify-between">
                    <Link to="/home" className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                            <span className="font-serif text-lg leading-none">W</span>
                        </div>
                        <span className="font-serif text-xl tracking-tight text-primary">
                            Walles<span className="text-accent">·</span>Bank
                        </span>
                    </Link>
                    <div className="flex items-center gap-3">
                        <span className="hidden text-sm text-muted-foreground sm:inline">{user?.email}</span>
                        <Button variant="ghost" size="sm" onClick={handleSignOut}>
                            <LogOut className="h-4 w-4" /> Sign out
                        </Button>
                    </div>
                </div>
            </header>

            <section className="container py-10">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <p className="text-sm text-muted-foreground">Welcome back</p>
                        <h1 className="font-serif text-4xl tracking-tight text-primary sm:text-5xl">
                            Hello, {firstName}.
                        </h1>
                    </div>
                    <Button variant="hero">
                        <Plus className="h-4 w-4" /> New transfer
                    </Button>
                </div>

                {/* Total balance */}
                <div className="mt-8 rounded-2xl bg-primary p-8 text-primary-foreground shadow-elegant">
                    <div className="flex items-center justify-between">
                        <p className="text-xs uppercase tracking-widest opacity-80">Total balance</p>
                        <button
                            onClick={() => setHidden((h) => !h)}
                            className="rounded-full p-1.5 opacity-80 hover:opacity-100"
                            aria-label="Toggle balance"
                        >
                            {hidden ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                    </div>
                    <p className="mt-3 font-serif text-5xl tracking-tight sm:text-6xl">
                        {hidden ? "••••••" : fmt(totalBalance)}
                    </p>
                    <div className="mt-4 flex items-center gap-2 text-sm text-accent">
                        <TrendingUp className="h-4 w-4" />
                        <span>+2.4% from last month</span>
                    </div>
                </div>

                {/* Quick actions */}
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {[
                        { icon: Send, label: "Send" },
                        { icon: ArrowDownLeft, label: "Request" },
                        { icon: CreditCard, label: "Pay bill" },
                        { icon: Wallet, label: "Top up" },
                    ].map(({ icon: Icon, label }) => (
                        <button
                            key={label}
                            className="flex flex-col items-center gap-2 rounded-xl bg-background p-4 ring-1 ring-border transition hover:shadow-card"
                        >
                            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent">
                                <Icon className="h-5 w-5" />
                            </span>
                            <span className="text-sm font-medium">{label}</span>
                        </button>
                    ))}
                </div>

                {/* Accounts + transactions */}
                <div className="mt-10 grid gap-6 lg:grid-cols-3">
                    <div className="lg:col-span-1 space-y-3">
                        <h2 className="font-serif text-2xl text-primary">Accounts</h2>
                        {accounts.map((a) => (
                            <div key={a.number} className="rounded-2xl bg-background p-5 ring-1 ring-border">
                                <div className="flex items-start justify-between">
                                    <div>
                                        <p className="font-medium text-primary">{a.name}</p>
                                        <p className="text-xs text-muted-foreground">{a.number}</p>
                                    </div>
                                    <span className="text-xs text-muted-foreground">{a.change}</span>
                                </div>
                                <p className="mt-4 font-serif text-2xl text-primary">
                                    {hidden ? "••••" : fmt(a.balance)}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="lg:col-span-2">
                        <div className="flex items-center justify-between">
                            <h2 className="font-serif text-2xl text-primary">Recent activity</h2>
                            <Button variant="ghost" size="sm">View all</Button>
                        </div>
                        <div className="mt-3 divide-y divide-border rounded-2xl bg-background ring-1 ring-border">
                            {transactions.map((t) => {
                                const positive = t.amount > 0;
                                return (
                                    <div key={t.id} className="flex items-center justify-between gap-4 p-4">
                                        <div className="flex items-center gap-3">
                                            <span
                                                className={`flex h-10 w-10 items-center justify-center rounded-full ${positive ? "bg-accent/10 text-accent" : "bg-secondary text-primary"
                                                    }`}
                                            >
                                                {positive ? <ArrowDownLeft className="h-5 w-5" /> : <ArrowUpRight className="h-5 w-5" />}
                                            </span>
                                            <div>
                                                <p className="text-sm font-medium text-primary">{t.name}</p>
                                                <p className="text-xs text-muted-foreground">{t.category} · {t.date}</p>
                                            </div>
                                        </div>
                                        <p className={`font-medium ${positive ? "text-accent" : "text-primary"}`}>
                                            {hidden ? "•••" : `${positive ? "+" : ""}${fmt(t.amount)}`}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Home;