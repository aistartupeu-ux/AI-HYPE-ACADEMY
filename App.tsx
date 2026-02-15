
import React, { useState, useEffect } from 'react';
import { 
  Zap, ShieldCheck, Target, Trophy, ArrowRight, CheckCircle2, 
  Star, ChevronDown, Globe, Lock, MessageSquare, Cpu, 
  TrendingUp, Brain, Camera, Users, Music, Video 
} from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";

// --- KONSTANTE ZA SADRŽAJ ---
const MODULES = [
  {
    id: 1,
    title: "Modul 1: AI Influencer Mastery",
    description: "Blueprint za kreiranje digitalne persone koja generiše profit dok spavaš.",
    lessons: ["Kreiranje AI lica", "Viralni algoritmi", "Automatizacija sadržaja"]
  },
  {
    id: 2,
    title: "Modul 2: Higgsfield Video Produkcija",
    description: "Ovladaj bioskopskom AI produkcijom bez kamere i studija.",
    lessons: ["Cinematic Prompts", "Deepfake Tehnike", "AI Montaža"]
  },
  {
    id: 3,
    title: "Modul 3: Skaliranje Imperije",
    description: "Sistemi za prodaju visokovrednih usluga klijentima širom sveta.",
    lessons: ["Hype Monetizacija", "Sales Funnels", "Skaliranje na $10k+"]
  }
];

// --- POMOĆNE KOMPONENTE UNUTAR FAJLA ---

const Logo = () => (
  <div className="flex items-center font-brand cursor-pointer group">
    <span className="text-3xl font-black text-white tracking-tighter">AI</span>
    <div className="mx-2 relative w-10 h-12 flex items-center justify-center">
      <svg viewBox="0 0 100 100" className="w-full h-full text-[#4FE3F0] drop-shadow-[0_0_15px_#4FE3F0]" fill="currentColor">
        <path d="M60 5L20 55H45L35 95L80 40H55L65 5Z" />
      </svg>
    </div>
    <span className="text-3xl font-black text-white tracking-tighter">HYPE</span>
  </div>
);

const FeatureCard = ({ icon: Icon, title, description }: any) => (
  <div className="p-10 glass rounded-[2.5rem] border border-[#4FE3F0]/10 hover:border-[#4FE3F0]/40 transition-all group hover:-translate-y-2">
    <div className="w-16 h-16 glass border border-[#4FE3F0]/20 rounded-xl flex items-center justify-center mb-8 text-[#4FE3F0] group-hover:shadow-[0_0_30px_#4FE3F0] transition-shadow">
      <Icon size={32} />
    </div>
    <h3 className="text-2xl font-black mb-4 uppercase tracking-tight font-brand">{title}</h3>
    <p className="text-zinc-500 leading-relaxed font-light">{description}</p>
  </div>
);

// --- GLAVNA STRANICA ---

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [goals, setGoals] = useState('');
  const [exp, setExp] = useState('beginner');
  const [loading, setLoading] = useState(false);
  const [roadmap, setRoadmap] = useState<any>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const generateRoadmap = async () => {
    if (!goals) return;
    setLoading(true);
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Kao AI ekspert, analiziraj ovaj cilj: "${goals}" i nivo iskustva: "${exp}". Napravi konkretan plan puta u 3 koraka na SRPSKOM JEZIKU (Latinica). Odgovori ISKLJUČIVO u JSON formatu: { "steps": [{"title": "", "description": ""}], "advice": "" }`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              steps: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    description: { type: Type.STRING }
                  }
                }
              },
              advice: { type: Type.STRING }
            }
          }
        }
      });
      setRoadmap(JSON.parse(response.text || '{}'));
    } catch (e) {
      console.error("AI Error:", e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-[#4FE3F0] selection:text-black font-sans">
      {/* GLOW BACKGROUND EFFECT */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#4FE3F0]/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#4FE3F0]/5 blur-[120px] rounded-full"></div>
      </div>

      {/* NAVIGACIJA */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 lg:px-20 ${
        scrolled ? 'py-4 glass border-b border-[#4FE3F0]/20' : 'py-10 bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Logo />
          <button className="hidden md:block px-10 py-4 bg-[#4FE3F0] text-black font-black rounded-full text-xs hover:bg-white transition-all shadow-[0_0_30px_rgba(79,227,240,0.4)] uppercase tracking-widest font-brand">
            UPADNI U ELITU
          </button>
        </div>
      </nav>

      <main>
        {/* HERO SEKCIJA */}
        <section className="pt-52 pb-32 px-6 text-center">
          <div className="max-w-6xl mx-auto">
            <div className="inline-block px-8 py-3 glass border border-[#4FE3F0]/30 text-[#4FE3F0] text-[10px] font-black mb-12 tracking-[0.5em] rounded-full animate-pulse uppercase">
              UPIS ZA 2025 GENERACIJU JE OTVOREN
            </div>
            <h1 className="text-6xl md:text-[10rem] font-black leading-[0.8] tracking-tighter uppercase mb-12 font-brand">
              POSTANI <span className="cyber-gradient italic drop-shadow-[0_0_30px_rgba(79,227,240,0.5)]">NEZAMENLJIV</span> <br /> U ERI MAŠINA
            </h1>
            <p className="text-xl md:text-3xl text-zinc-400 font-light max-w-4xl mx-auto mb-20 leading-tight">
              Jedina akademija koja spaja <span className="text-white font-bold">visoku AI tehnologiju</span> sa brutalnim marketingom. Prestani da konzumiraš, počni da vladaš.
            </p>
            <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
              <button className="px-16 py-9 bg-[#4FE3F0] text-black font-black rounded-2xl text-2xl hover:scale-110 transition-all shadow-[0_0_60px_rgba(79,227,240,0.5)] font-brand">
                ZAPOČNI DOMINACIJU
              </button>
              <button className="px-16 py-9 glass border border-white/10 rounded-2xl text-xl hover:bg-white/5 transition-all font-brand tracking-widest uppercase text-sm">
                POGLEDAJ REZULTATE
              </button>
            </div>
          </div>
        </section>

        {/* MARQUEE (TICKER) */}
        <div className="bg-white/5 py-10 border-y border-white/5 overflow-hidden whitespace-nowrap">
          <div className="flex animate-marquee gap-10">
            {[...Array(10)].map((_, i) => (
              <span key={i} className="text-zinc-600 font-black text-[10px] tracking-[0.6em] uppercase">
                AI_INFLUENCER • DIGITAL_RENAISSANCE • EMPIRE_BUILDING • HIGH_TICKET • AUTOMATION • HIGGSFIELD • SUNO_AI
              </span>
            ))}
          </div>
        </div>

        {/* AI ROADMAP SEKCIJA */}
        <section className="py-40 px-6">
          <div className="max-w-4xl mx-auto glass p-12 lg:p-20 rounded-[4rem] border border-white/5 relative">
            <h2 className="text-4xl md:text-6xl font-black mb-12 text-center uppercase tracking-tighter font-brand">
              KREIRAJ <span className="text-[#4FE3F0]">SVOJ</span> PUT
            </h2>
            <div className="space-y-10">
              <div>
                <label className="block text-[10px] font-black text-[#4FE3F0] mb-4 uppercase tracking-[0.3em]">Tvoj finansijski cilj</label>
                <input 
                  value={goals}
                  onChange={(e) => setGoals(e.target.value)}
                  placeholder="npr. $10k/mesec profit, totalna sloboda..."
                  className="w-full p-8 bg-black border border-white/10 rounded-[2rem] focus:border-[#4FE3F0] outline-none transition-all text-xl font-light"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-[#4FE3F0] mb-4 uppercase tracking-[0.3em]">Trenutno iskustvo</label>
                <select 
                  value={exp}
                  onChange={(e) => setExp(e.target.value)}
                  className="w-full p-8 bg-black border border-white/10 rounded-[2rem] focus:border-[#4FE3F0] outline-none transition-all text-xl appearance-none cursor-pointer"
                >
                  <option value="beginner">Početnik (Nula iskustva)</option>
                  <option value="intermediate">Imam osnove ($1k-3k/mo)</option>
                  <option value="pro">Skaliram ($10k+ /mo)</option>
                </select>
              </div>
              <button 
                onClick={generateRoadmap}
                disabled={loading || !goals}
                className="w-full py-8 bg-white text-black font-black rounded-[2rem] text-2xl hover:bg-[#4FE3F0] transition-all disabled:opacity-50 font-brand shadow-xl"
              >
                {loading ? "ANALIZIRAM PARAMETRE..." : "GENERISI MOJ PLAN"}
              </button>
            </div>

            {roadmap && (
              <div className="mt-20 space-y-8 animate-fade-in">
                <div className="h-px bg-gradient-to-r from-transparent via-[#4FE3F0]/30 to-transparent mb-12"></div>
                {roadmap.steps.map((s: any, i: number) => (
                  <div key={i} className="p-10 glass border-l-8 border-[#4FE3F0] rounded-r-[2rem] hover:translate-x-2 transition-transform">
                    <h4 className="text-2xl font-black mb-3 uppercase font-brand">{s.title}</h4>
                    <p className="text-zinc-400 text-lg leading-relaxed">{s.description}</p>
                  </div>
                ))}
                <div className="p-10 bg-[#4FE3F0]/10 border border-[#4FE3F0]/20 rounded-[2rem] text-center italic text-[#4FE3F0] text-xl">
                  "{roadmap.advice}"
                </div>
              </div>
            )}
          </div>
        </section>

        {/* FEATURES */}
        <section className="py-40 px-6 lg:px-20 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <FeatureCard icon={Brain} title="AI Mastery" description="Ne koristiš AI da zameniš sebe, već da postaneš nadčovek. Ovladaj inženjeringom instrukcija." />
            <FeatureCard icon={TrendingUp} title="Profit Scaling" description="Sistemi koji pretvaraju preglede u čist profit bez tvog fizičkog prisustva." />
            <FeatureCard icon={ShieldCheck} title="The 1% Club" description="Pristup zatvorenom krugu ljudi koji diktiraju digitalnu ekonomiju Balkana." />
          </div>
        </section>

        {/* PRICING */}
        <section className="py-40 px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* Starter */}
            <div className="p-16 glass rounded-[4rem] border border-white/5 flex flex-col group hover:border-white/20 transition-all">
              <h3 className="text-zinc-500 font-black mb-6 uppercase tracking-[0.4em] text-xs font-brand">Package_01</h3>
              <div className="text-7xl font-black mb-12 font-brand">$1,497</div>
              <ul className="space-y-8 flex-grow mb-16">
                <li className="flex items-center gap-5 text-zinc-400 text-xl"><CheckCircle2 className="text-[#4FE3F0] shrink-0" /> AI Influencer Blueprint</li>
                <li className="flex items-center gap-5 text-zinc-400 text-xl"><CheckCircle2 className="text-[#4FE3F0] shrink-0" /> 60+ Sati Video Materijala</li>
                <li className="flex items-center gap-5 text-zinc-400 text-xl"><CheckCircle2 className="text-[#4FE3F0] shrink-0" /> Master Baza AI Alata</li>
              </ul>
              <button className="w-full py-8 bg-zinc-100 text-black font-black rounded-3xl hover:bg-white text-xl font-brand">POČNI ODMAH</button>
            </div>
            {/* Zenith */}
            <div className="p-16 glass rounded-[4rem] border-2 border-[#4FE3F0] relative shadow-[0_0_80px_rgba(79,227,240,0.3)] group hover:scale-[1.02] transition-all">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 px-8 py-3 bg-[#4FE3F0] text-black font-black text-xs rounded-full uppercase tracking-widest font-brand">PREMIUM IZBOR</div>
              <h3 className="text-[#4FE3F0] font-black mb-6 uppercase tracking-[0.4em] text-xs font-brand">Package_02</h3>
              <div className="text-7xl font-black mb-12 font-brand cyber-gradient">ZENITH</div>
              <div className="text-5xl font-black mb-12 font-brand">$2,997</div>
              <ul className="space-y-8 mb-16">
                <li className="flex items-center gap-5 text-xl"><CheckCircle2 className="text-[#4FE3F0] shrink-0" /> Sve iz Starter paketa</li>
                <li className="flex items-center gap-4 text-xl"><CheckCircle2 className="text-[#4FE3F0] shrink-0" /> 1-na-1 VIP Consulting Sesije</li>
                <li className="flex items-center gap-5 text-xl"><CheckCircle2 className="text-[#4FE3F0] shrink-0" /> Pristup Hype Krugovima (VIP)</li>
                <li className="flex items-center gap-5 text-xl"><CheckCircle2 className="text-[#4FE3F0] shrink-0" /> Done-For-You Strategija</li>
              </ul>
              <button className="w-full py-8 bg-[#4FE3F0] text-black font-black rounded-3xl hover:bg-white transition-all text-xl font-brand shadow-[0_0_30px_rgba(79,227,240,0.5)]">IZGRADI IMPERIJU</button>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-40 px-6 border-t border-white/5 text-center">
        <Logo />
        <div className="mt-12 text-zinc-700 text-[10px] font-black uppercase tracking-[1em]">
          © {new Date().getFullYear()} AI_HYPE_ACADEMY // OFFICIAL_BRANDING // NO_RISK
        </div>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&display=swap');
        
        .font-brand { font-family: 'Orbitron', sans-serif; }
        .glass { background: rgba(255, 255, 255, 0.02); backdrop-filter: blur(25px); }
        .cyber-gradient { 
          background: linear-gradient(90deg, #4FE3F0 0%, #ffffff 100%);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
        }
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .animate-marquee { display: flex; animation: marquee 40s linear infinite; }
        @keyframes fade-in { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fade-in 1s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}</style>
    </div>
  );
}
