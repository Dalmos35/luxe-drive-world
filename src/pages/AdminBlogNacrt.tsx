import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Sparkles, Copy, LogOut } from "lucide-react";

const AdminBlogNacrt = () => {
  const { toast } = useToast();
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [topic, setTopic] = useState("");
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [length, setLength] = useState("oko 700 riječi");
  const [keyPoints, setKeyPoints] = useState("");
  const [loading, setLoading] = useState(false);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = "Nacrt članka | NaviMotion admin";
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session) { setIsAdmin(null); return; }
    setTimeout(async () => {
      const { data } = await supabase.from("user_roles").select("role").eq("user_id", session.user.id).eq("role", "admin").maybeSingle();
      setIsAdmin(!!data);
    }, 0);
  }, [session]);

  const signIn = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) toast({ title: "Prijava nije uspjela", description: error.message, variant: "destructive" });
  };

  const generate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError(""); setDraft("");
    const { data, error } = await supabase.functions.invoke("blog-draft", { body: { topic, keyword, category, length, keyPoints } });
    setLoading(false);
    if (error) {
      let msg = error.message;
      try { const b = await (error as { context?: Response }).context?.json(); if (b?.error) msg = b.error; } catch { /* ignore */ }
      setError(msg); return;
    }
    if (data?.error) { setError(data.error); return; }
    setDraft(data.draft);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-32 pb-20 container mx-auto px-4 max-w-3xl">
        <h1 className="text-3xl font-bold text-foreground mb-2">AI nacrt članka za blog</h1>
        <p className="text-muted-foreground mb-8">Unesite temu i ključne podatke, a Lovable AI izradit će nacrt koji možete urediti i objaviti.</p>

        {!session ? (
          <Card><CardContent className="pt-6">
            <form onSubmit={signIn} className="space-y-4">
              <div><Label htmlFor="email">E-mail</Label><Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
              <div><Label htmlFor="pw">Lozinka</Label><Input id="pw" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></div>
              <Button type="submit" className="w-full">Prijava administratora</Button>
            </form>
          </CardContent></Card>
        ) : isAdmin === false ? (
          <Card><CardContent className="pt-6 space-y-4">
            <p className="text-muted-foreground">Račun {session.user.email} nema administratorska prava.</p>
            <Button variant="outline" onClick={() => supabase.auth.signOut()}><LogOut className="h-4 w-4 mr-2" />Odjava</Button>
          </CardContent></Card>
        ) : isAdmin === null ? (
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        ) : (
          <>
            <div className="flex justify-end mb-4">
              <Button variant="ghost" size="sm" onClick={() => supabase.auth.signOut()}><LogOut className="h-4 w-4 mr-2" />Odjava</Button>
            </div>
            <Card><CardContent className="pt-6">
              <form onSubmit={generate} className="space-y-4">
                <div><Label htmlFor="topic">Tema članka *</Label><Input id="topic" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="npr. Zašto kupiti rabljeni BMW X3 u Splitu" required /></div>
                <div className="grid sm:grid-cols-3 gap-4">
                  <div><Label htmlFor="kw">Ključna riječ</Label><Input id="kw" value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="rabljeni BMW Split" /></div>
                  <div><Label htmlFor="cat">Kategorija</Label><Input id="cat" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Modeli" /></div>
                  <div><Label htmlFor="len">Duljina</Label><Input id="len" value={length} onChange={(e) => setLength(e.target.value)} /></div>
                </div>
                <div><Label htmlFor="kp">Ključni podaci</Label><Textarea id="kp" rows={6} value={keyPoints} onChange={(e) => setKeyPoints(e.target.value)} placeholder={"- Vozilo u ponudi: BMW X3 20d, 2020., 95.000 km\n- Jamstvo 12 mjeseci\n- Mogućnost leasinga"} /></div>
                <Button type="submit" disabled={loading} className="w-full">
                  {loading ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Izrađujem nacrt…</> : <><Sparkles className="h-4 w-4 mr-2" />Izradi nacrt</>}
                </Button>
              </form>
            </CardContent></Card>
            {error && <p className="mt-6 text-destructive">{error}</p>}
            {draft && (
              <Card className="mt-6"><CardContent className="pt-6 space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-semibold text-foreground">Nacrt</h2>
                  <Button size="sm" variant="outline" onClick={() => { navigator.clipboard.writeText(draft); toast({ title: "Nacrt kopiran" }); }}><Copy className="h-4 w-4 mr-2" />Kopiraj</Button>
                </div>
                <Textarea rows={24} value={draft} onChange={(e) => setDraft(e.target.value)} className="font-mono text-sm" />
              </CardContent></Card>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default AdminBlogNacrt;
