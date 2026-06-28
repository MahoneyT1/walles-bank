import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
// import { lovable } from "@/integrations/lovable";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";

const Auth = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { session } = useAuth();
    const from = (location.state as { from?: string })?.from ?? "/home";

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [fullName, setFullName] = useState("");
    const [busy, setBusy] = useState(false);

    useEffect(() => {
        document.title = "Sign in · Walles Bank";
    }, []);

    useEffect(() => {
        if (session) navigate(from, { replace: true });
    }, [session, from, navigate]);

    const handleSignIn = async (e: React.FormEvent) => {
        e.preventDefault();
        setBusy(true);
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        setBusy(false);
        if (error) toast.error(error.message);
        else toast.success("Welcome back");
    };

    const handleSignUp = async (e: React.FormEvent) => {
        e.preventDefault();
        setBusy(true);
        const { error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                emailRedirectTo: `${window.location.origin}/home`,
                data: { full_name: fullName },
            },
        });
        setBusy(false);
        if (error) toast.error(error.message);
        else toast.success("Account created");
    };

    const handleGoogle = async () => {
        const result = await lovable.auth.signInWithOAuth("google", {
            redirect_uri: `${window.location.origin}/home`,
        });
        if (result.error) toast.error("Google sign-in failed");
    };

    return (
        <main className="min-h-screen bg-gradient-hero flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-md">
                <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
                    <ArrowLeft className="h-4 w-4" /> Back to home
                </Link>

                <div className="rounded-2xl bg-background p-8 shadow-elegant ring-1 ring-border">
                    <div className="mb-6 flex items-center gap-2">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                            <span className="font-serif text-xl leading-none">W</span>
                        </div>
                        <span className="font-serif text-2xl tracking-tight text-primary">
                            Walles<span className="text-accent">·</span>Bank
                        </span>
                    </div>

                    <h1 className="font-serif text-3xl text-primary mb-2">Welcome</h1>
                    <p className="text-sm text-muted-foreground mb-6">Sign in to access your accounts.</p>

                    <Tabs defaultValue="signin">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="signin">Sign in</TabsTrigger>
                            <TabsTrigger value="signup">Create account</TabsTrigger>
                        </TabsList>

                        <TabsContent value="signin">
                            <form onSubmit={handleSignIn} className="space-y-4 mt-6">
                                <div className="space-y-2">
                                    <Label htmlFor="si-email">Email</Label>
                                    <Input id="si-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="si-pw">Password</Label>
                                    <Input id="si-pw" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
                                </div>
                                <Button type="submit" className="w-full" disabled={busy}>
                                    {busy ? "Signing in…" : "Sign in"}
                                </Button>
                            </form>
                        </TabsContent>

                        <TabsContent value="signup">
                            <form onSubmit={handleSignUp} className="space-y-4 mt-6">
                                <div className="space-y-2">
                                    <Label htmlFor="su-name">Full name</Label>
                                    <Input id="su-name" required value={fullName} onChange={(e) => setFullName(e.target.value)} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="su-email">Email</Label>
                                    <Input id="su-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="su-pw">Password</Label>
                                    <Input id="su-pw" type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} />
                                </div>
                                <Button type="submit" className="w-full" disabled={busy}>
                                    {busy ? "Creating…" : "Create account"}
                                </Button>
                            </form>
                        </TabsContent>
                    </Tabs>

                    <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-border" /></div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-background px-2 text-muted-foreground">or</span>
                        </div>
                    </div>

                    <Button variant="outline" className="w-full" onClick={handleGoogle}>
                        Continue with Google
                    </Button>
                </div>
            </div>
        </main>
    );
};

export default Auth;