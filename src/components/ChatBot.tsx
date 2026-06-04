import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, User, Sparkles, Loader2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const systemPrompts: Record<string, string> = {
  'what is laplace transform': 'The **Laplace Transform** converts a function from the time domain to the frequency domain.\n\n**Definition:** L{f(t)} = ∫₀^∞ e^(-st)f(t)dt\n\n**Key Properties:**\n- L{1} = 1/s\n- L{tⁿ} = n!/s^(n+1)\n- L{e^(at)} = 1/(s-a)\n- L{sin(at)} = a/(s²+a²)\n\n**Used for:** Solving differential equations, circuit analysis, control systems.',
  'explain uncertainty principle': '**Heisenberg\'s Uncertainty Principle** states that it is fundamentally impossible to simultaneously know the exact position and exact momentum of a particle.\n\n**Mathematical Form:** Δx·Δpₓ ≥ ℏ/2\n\nwhere ℏ = h/2π = 1.055×10⁻³⁴ J·s\n\n**Physical Meaning:** The more precisely we measure position, the less precisely we can know momentum, and vice versa. This is NOT a measurement limitation — it\'s a fundamental property of quantum nature.',
  'carnot cycle': '**Carnot Cycle** is the most efficient thermodynamic cycle possible between two heat reservoirs.\n\n**4 Processes:**\n1. Isothermal expansion (absorbs heat Q₁)\n2. Adiabatic expansion (no heat exchange)\n3. Isothermal compression (rejects heat Q₂)\n4. Adiabatic compression (returns to start)\n\n**Efficiency:** η = 1 - T₂/T₁ = (T₁-T₂)/T₁\n\n**Key Point:** No real engine can exceed Carnot efficiency!',
  'study plan': '**Recommended 2-Week Study Plan:**\n\n**Week 1 (Foundation):**\n- Day 1-2: Mathematics Unit I & II\n- Day 3-4: Physics Units I & II\n- Day 5-6: BME Units I & II\n- Day 7: BCE Units I & II\n\n**Week 2 (Advanced):**\n- Day 8-9: Math Units III, IV, V\n- Day 10-11: Physics Units III, IV, V\n- Day 12-13: BME & BCE remaining units\n- Day 14: PYQ revision + formula sheet review\n\n**Daily Schedule:**\n- Morning (2h): Theory & concepts\n- Afternoon (2h): Solved examples\n- Evening (1h): PYQ practice',
};

const getResponse = (msg: string): string => {
  const lower = msg.toLowerCase();
  for (const [key, response] of Object.entries(systemPrompts)) {
    if (lower.includes(key)) return response;
  }

  if (lower.includes('bernoulli')) {
    return '**Bernoulli\'s Theorem** (Fluid Mechanics):\n\nP/ρg + v²/2g + z = constant (Total Head)\n\n**Terms:**\n- P/ρg = Pressure head\n- v²/2g = Velocity head\n- z = Datum head\n\n**Conditions:** Ideal fluid, incompressible, steady flow, along a streamline\n\n**Applications:** Venturimeter, pitot tube, aircraft wings';
  }

  if (lower.includes('newton') && lower.includes('ring')) {
    return '**Newton\'s Rings** is an interference phenomenon.\n\n**Setup:** Plano-convex lens placed on flat glass plate\n\n**Key Formulas:**\n- Diameter of nth bright ring: Dₙ² = (2n-1)·2λR\n- Diameter of nth dark ring: Dₙ² = 4nλR\n\n**Application:** Used to measure wavelength of light and radius of curvature of lens\n\n**Central spot:** Always dark (due to phase change of π at reflection from denser medium)';
  }

  if (lower.includes('sfd') || lower.includes('bmd') || lower.includes('shear')) {
    return '**SFD & BMD (Shear Force & Bending Moment Diagrams)**\n\n**Sign Convention:**\n- Upward forces on left section → (+) SF\n- Sagging (concave up) → (+) BM\n\n**Standard Cases:**\n\n1. SS beam, central point load P:\n   - SFmax = P/2 at supports\n   - BMmax = PL/4 at center\n\n2. SS beam, UDL w:\n   - SFmax = wL/2\n   - BMmax = wL²/8 at center\n\n3. Cantilever, UDL w:\n   - SFmax = wL at fixed end\n   - BMmax = wL²/2 at fixed end';
  }

  if (lower.includes('formula') || lower.includes('important')) {
    return '**High Priority Formulas Across All Subjects:**\n\n**Math-II:**\n- L{tⁿe^(at)} = n!/(s-a)^(n+1)\n- Fourier: aₙ = (1/π)∫f(x)cos(nx)dx\n\n**Physics:**\n- de Broglie: λ = h/mv\n- Uncertainty: ΔxΔp ≥ ℏ/2\n\n**BME:**\n- Carnot: η = 1 - T₂/T₁\n- Otto: η = 1 - 1/rᵞ⁻¹\n\n**BCE:**\n- SS beam (UDL): Mmax = wL²/8\n- Cantilever (UDL): Mmax = wL²/2';
  }

  if (lower.includes('pyq') || lower.includes('previous year')) {
    return '**PYQ Strategy for RGPV:**\n\n**Most Repeated Topics (2019-2024):**\n\n🔵 **Math-II:** Exact DE, Laplace transforms, Fourier series of x² in (-π,π)\n\n🟢 **Physics:** Schrödinger equation + particle in box, Newton\'s rings, Maxwell\'s equations\n\n🟡 **BME:** Carnot efficiency, Bernoulli\'s theorem, Fe-C phase diagram\n\n🔴 **BCE:** Foundation types, SFD/BMD for SS beam, Brick bonds\n\n**Tip:** Focus on topics that appear 4+ times in 5 years — guaranteed marks!';
  }

  if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
    return 'Hello! I\'m your **RGPV AI Study Assistant**. I can help you with:\n\n- Explaining concepts and formulas\n- Solving numerical problems\n- Identifying important PYQ topics\n- Creating personalized study plans\n- Unit-wise topic guidance\n\nWhat would you like to study today? Try asking about **Laplace Transform**, **Carnot Cycle**, **Newton\'s Rings**, or type **study plan** for a schedule!';
  }

  return `I understand you're asking about **"${msg}"**.\n\nFor RGPV 2nd Semester, here are some relevant tips:\n\n1. **Focus on fundamentals** — RGPV questions test core concepts\n2. **Use the PYQ Bank** — Previous year patterns repeat significantly\n3. **Draw diagrams** — Sketches fetch extra marks in exams\n4. **Memorize key formulas** — At least 2-3 per unit\n\nCould you be more specific? Try asking:\n- "Explain [topic name]"\n- "Formula for [concept]"\n- "Important questions for [subject]"\n- "Study plan for [days] days"`;
};

export const ChatBot: React.FC = () => {
  const { theme, chatOpen, setChatOpen } = useApp();
  const isDark = theme === 'dark';

  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Hi! I\'m your **RGPV AI Study Assistant**. Ask me about any topic, formula, or get a study plan!'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);
    await new Promise(r => setTimeout(r, 800 + Math.random() * 500));
    const response = getResponse(userMsg);
    setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    setLoading(false);
  };

  const renderContent = (text: string) => {
    return text.split('\n').map((line, i) => {
      const bold = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      return <p key={i} className={`text-sm leading-relaxed ${line === '' ? 'h-2' : ''}`} dangerouslySetInnerHTML={{ __html: bold }} />;
    });
  };

  const quickPrompts = ['Study plan', 'Important formulas', 'PYQ tips', 'Explain Laplace'];

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setChatOpen(!chatOpen)}
        className={`
          fixed bottom-6 right-6 z-50 w-14 h-14 rounded-2xl shadow-2xl
          bg-gradient-to-br from-blue-500 to-cyan-400
          flex items-center justify-center
          hover:scale-110 active:scale-95 transition-all duration-200
          shadow-blue-500/30
        `}
      >
        {chatOpen ? <X size={22} className="text-white" /> : <Bot size={22} className="text-white" />}
        {!chatOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full flex items-center justify-center">
            <Sparkles size={9} className="text-white" />
          </span>
        )}
      </button>

      {/* Chat window */}
      {chatOpen && (
        <div className={`
          fixed bottom-24 right-6 z-50 w-80 sm:w-96 rounded-2xl shadow-2xl overflow-hidden
          ${isDark ? 'bg-gray-900 border border-white/10' : 'bg-white border border-gray-200'}
          flex flex-col
        `} style={{ height: '520px' }}>
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-3 flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
              <Bot size={18} className="text-white" />
            </div>
            <div>
              <p className="text-white font-semibold text-sm">AI Study Assistant</p>
              <p className="text-white/70 text-xs">RGPV 2nd Sem Expert</p>
            </div>
            <div className="ml-auto flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-white/70 text-xs">Online</span>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-7 h-7 rounded-xl flex-shrink-0 flex items-center justify-center ${msg.role === 'assistant' ? 'bg-blue-500/20' : 'bg-gray-500/20'}`}>
                  {msg.role === 'assistant' ? <Bot size={14} className="text-blue-400" /> : <User size={14} className="text-gray-400" />}
                </div>
                <div className={`
                  max-w-[75%] px-3 py-2 rounded-xl text-sm
                  ${msg.role === 'assistant'
                    ? isDark ? 'bg-white/10 text-gray-200' : 'bg-gray-100 text-gray-800'
                    : 'bg-blue-600 text-white'
                  }
                `}>
                  {renderContent(msg.content)}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-2">
                <div className="w-7 h-7 rounded-xl bg-blue-500/20 flex items-center justify-center">
                  <Bot size={14} className="text-blue-400" />
                </div>
                <div className={`px-3 py-2 rounded-xl ${isDark ? 'bg-white/10' : 'bg-gray-100'}`}>
                  <Loader2 size={16} className="text-blue-400 animate-spin" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick prompts */}
          <div className={`px-3 pb-2 flex gap-1.5 flex-wrap border-t ${isDark ? 'border-white/10' : 'border-gray-100'} pt-2`}>
            {quickPrompts.map(p => (
              <button
                key={p}
                onClick={() => { setInput(p); }}
                className={`text-xs px-2.5 py-1 rounded-lg transition-colors ${isDark ? 'bg-white/10 text-gray-300 hover:bg-white/20' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                {p}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className={`flex items-center gap-2 px-3 pb-3`}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
              placeholder="Ask anything about your syllabus..."
              className={`flex-1 text-sm px-3 py-2.5 rounded-xl outline-none transition-colors ${isDark ? 'bg-white/10 text-white placeholder-gray-500 focus:bg-white/15' : 'bg-gray-100 text-gray-800 placeholder-gray-400 focus:bg-gray-200'}`}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || loading}
              className="w-9 h-9 rounded-xl bg-blue-500 flex items-center justify-center text-white hover:bg-blue-600 disabled:opacity-40 transition-colors"
            >
              <Send size={15} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
