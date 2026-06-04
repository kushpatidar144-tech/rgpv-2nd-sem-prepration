import React, { useState, useRef, useEffect } from 'react';
import {
  Bot, Send, User, Sparkles, Loader2, BookOpen,
  FileQuestion, Target, Lightbulb, Calculator
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const getAIResponse = (msg: string): string => {
  const lower = msg.toLowerCase();

  if (lower.includes('laplace')) {
    return '**Laplace Transform** — Unit III, Mathematics-II\n\nDefinition: L{f(t)} = ∫₀^∞ e^(-st)f(t)dt\n\n**Essential Table:**\n• L{1} = 1/s\n• L{tⁿ} = n!/s^(n+1)\n• L{e^(at)} = 1/(s-a)\n• L{sin(at)} = a/(s²+a²)\n• L{cos(at)} = s/(s²+a²)\n• L{tⁿe^(at)} = n!/(s-a)^(n+1)\n\n**Shifting Theorems:**\n1st: L{e^(at)f(t)} = F(s-a)\n2nd: L{f(t-a)u(t-a)} = e^(-as)F(s)\n\n**RGPV Exam Tip:** This appears EVERY year. Focus on composite functions like t²e^(3t)sin(2t).';
  }

  if (lower.includes('fourier')) {
    return '**Fourier Series** — Unit IV, Mathematics-II\n\nFor f(x) in [-π, π]:\n\nf(x) = a₀/2 + Σ(aₙcos(nx) + bₙsin(nx))\n\n**Coefficients:**\n• a₀ = (1/π)∫₋π^π f(x)dx\n• aₙ = (1/π)∫₋π^π f(x)cos(nx)dx\n• bₙ = (1/π)∫₋π^π f(x)sin(nx)dx\n\n**Shortcuts:**\n• Even function: bₙ = 0 (only cosine terms)\n• Odd function: a₀ = aₙ = 0 (only sine terms)\n\n**Most Asked:** Fourier series of f(x) = x² in (-π,π)\nResult: π²/3 + 4Σ((-1)ⁿ/n²)cos(nx)';
  }

  if (lower.includes('schrödinger') || lower.includes('schrodinger') || lower.includes('wave equation')) {
    return '**Schrödinger Wave Equation** — Unit I, Engineering Physics\n\n**Time-Independent Form:**\n-ℏ²/2m · d²ψ/dx² + Vψ = Eψ\n\n**Particle in 1D Box (V=0, 0<x<L):**\nSolution: ψₙ(x) = √(2/L) sin(nπx/L)\n\nEnergy levels: Eₙ = n²π²ℏ²/2mL² = n²h²/8mL²\n\n**Key Points:**\n• n = 1, 2, 3, ... (quantum numbers)\n• n=1 is ground state\n• Energy gaps INCREASE with n\n• Zero-point energy E₁ ≠ 0 (quantum feature!)\n\n**RGPV 5-Year Frequency:** Appears EVERY year (10 marks usually)';
  }

  if (lower.includes('maxwell')) {
    return '**Maxwell\'s Equations** — Unit IV, Engineering Physics\n\n1. **Gauss\'s Law (E):** ∇·E = ρ/ε₀\n2. **Gauss\'s Law (B):** ∇·B = 0\n3. **Faraday\'s Law:** ∇×E = -∂B/∂t\n4. **Ampere-Maxwell Law:** ∇×B = μ₀J + μ₀ε₀∂E/∂t\n\n**Maxwell\'s Contribution:** Added displacement current term μ₀ε₀∂E/∂t to Ampere\'s law.\n\n**Physical Meaning:**\n• Eq 1: Electric charges create electric fields\n• Eq 2: No magnetic monopoles\n• Eq 3: Changing B creates E\n• Eq 4: Currents AND changing E create B\n\n**Result:** These 4 equations predict electromagnetic waves at speed c = 1/√(μ₀ε₀)!';
  }

  if (lower.includes('sfd') || lower.includes('bmd') || lower.includes('beam')) {
    return '**SFD & BMD** — Unit III, BCE\n\n**Sign Convention:**\n(+)SF: Upward on left / Downward on right\n(+)BM: Sagging (concave up)\n\n**Standard Results (Memorize!):**\n\n| Loading | Max SF | Max BM | Location |\n|---------|--------|---------|----------|\n| SS+Central P | P/2 | PL/4 | At center |\n| SS+UDL w | wL/2 | wL²/8 | At center |\n| Cant+End P | P | PL | At fixed end |\n| Cant+UDL w | wL | wL²/2 | At fixed end |\n\n**Relationship:** dM/dx = V (slope of BM = SF)';
  }

  if (lower.includes('carnot') || lower.includes('otto') || lower.includes('diesel') || lower.includes('thermodynamic')) {
    return '**Thermodynamic Cycles** — Unit I, BME\n\n**Carnot Cycle (Ideal):**\nη = 1 - T₂/T₁ = (T₁-T₂)/T₁\n4 processes: 2 isothermal + 2 adiabatic\n\n**Otto Cycle (Petrol Engine):**\nη = 1 - 1/rᵞ⁻¹ where r = compression ratio, γ = 1.4\nTypical r = 8-10 for petrol\n\n**Diesel Cycle:**\nη = 1 - (ρᵞ-1)/(γ·rᵞ⁻¹·(ρ-1))\nρ = cut-off ratio, r = 14-22\n\n**Key Point:** Carnot > Diesel > Otto for same r\nBut Diesel has higher r, so Diesel > Otto in practice!';
  }

  if (lower.includes('study plan') || lower.includes('schedule') || lower.includes('timetable')) {
    return '**30-Day RGPV Exam Study Plan**\n\n**Week 1 — Foundation:**\nDay 1-2: Math Unit I (Exact DE, Linear DE)\nDay 3-4: Math Unit II (Higher Order DE)\nDay 5-6: Physics Unit I (Quantum Mechanics)\nDay 7: Revision + PYQ practice\n\n**Week 2 — Core:**\nDay 8-9: Math Units III-IV (Laplace, Fourier)\nDay 10-11: Physics Units II-III (Optics, Laser)\nDay 12-13: BME Units I-II\nDay 14: BCE Units I-II\n\n**Week 3 — Advanced:**\nDay 15-16: Math Unit V + Physics Units IV-V\nDay 17-18: BME Units III-V\nDay 19-20: BCE Units III-V\nDay 21: Full revision session\n\n**Week 4 — Exam Prep:**\nDay 22-25: All PYQs by subject\nDay 26-27: Formula sheet mastery\nDay 28-29: Mock tests\nDay 30: Light review + rest\n\n**Daily Schedule:** 2h theory + 2h practice + 1h PYQ';
  }

  if (lower.includes('important') || lower.includes('weightage') || lower.includes('marks')) {
    return '**High Weightage Topics (10 marks each):**\n\n**Math-II:**\n• Laplace Transform applications (Unit III)\n• Fourier Series derivations (Unit IV)\n• Vector Calculus theorems (Unit V)\n\n**Physics:**\n• Schrödinger equation + Particle in box (Unit I)\n• Maxwell\'s equations (Unit IV)\n• Newton\'s rings experiment (Unit II)\n\n**BME:**\n• Carnot/Otto/Diesel cycle derivations\n• Bernoulli\'s theorem + applications\n• Iron-Carbon phase diagram\n\n**BCE:**\n• SFD/BMD problems (always 10 marks!)\n• Foundation types with sketches\n• Highway geometric design\n\n**Strategy:** 4 × 10 mark questions = 40% of marks. Nail these!';
  }

  if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey') || lower.includes('help')) {
    return '**Hello! I\'m your RGPV AI Study Assistant!**\n\nI specialize in RGPV 2nd Semester subjects:\n• Mathematics-II (BT-201)\n• Engineering Physics (BT-203)\n• Basic Mechanical Engineering (BT-205)\n• Basic Civil Engineering (BT-207)\n\n**I can help you with:**\n• Explaining complex concepts\n• Solving numerical problems step-by-step\n• Identifying high-priority exam topics\n• Creating personalized study plans\n• PYQ patterns and strategy\n• Formula quick revision\n\nTry asking: "Explain Laplace Transform", "Study plan for 2 weeks", "Important topics for Physics", or any specific topic!';
  }

  return `**Topic: "${msg}"**\n\nFor RGPV 2nd Sem, here are my recommendations:\n\n**Study Strategy:**\n1. Check if this appears in the last 5 years of PYQs\n2. Note the marks weightage (5/7/10)\n3. Understand the concept first, then formulas\n4. Practice at least 3-4 solved examples\n\n**Quick Tips:**\n• RGPV loves derivations and "explain with neat sketch"\n• Always include units in numerical answers\n• Draw diagrams — they fetch extra marks!\n\n**Need more specific help?** Try:\n• "Explain [specific topic]"\n• "Formula for [concept]"\n• "PYQ questions on [topic]"\n• "Numerical on [topic]"`;
};

export const AIAssistantPage: React.FC = () => {
  const { theme } = useApp();
  const isDark = theme === 'dark';

  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: '**Hello! I\'m your RGPV AI Study Assistant!**\n\nI\'m specialized for RGPV 2nd Semester — Mathematics-II, Physics, BME, and BCE.\n\nAsk me anything: concepts, formulas, PYQ tips, or get a complete study plan!',
      timestamp: new Date(),
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (text?: string) => {
    const msgText = (text || input).trim();
    if (!msgText) return;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: msgText, timestamp: new Date() }]);
    setLoading(true);
    await new Promise(r => setTimeout(r, 600 + Math.random() * 800));
    const response = getAIResponse(msgText);
    setMessages(prev => [...prev, { role: 'assistant', content: response, timestamp: new Date() }]);
    setLoading(false);
  };

  const renderContent = (text: string) => {
    return text.split('\n').map((line, i) => {
      const bold = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      return <p key={i} className={`leading-relaxed ${line === '' ? 'h-2' : 'text-sm'}`} dangerouslySetInnerHTML={{ __html: bold }} />;
    });
  };

  const suggestions = [
    { label: 'Explain Laplace Transform', icon: <Calculator size={14} /> },
    { label: 'Study plan for 2 weeks', icon: <Target size={14} /> },
    { label: 'Important topics Physics', icon: <BookOpen size={14} /> },
    { label: 'SFD BMD beam problems', icon: <Lightbulb size={14} /> },
    { label: 'Maxwell equations explained', icon: <Sparkles size={14} /> },
    { label: 'Carnot cycle derivation', icon: <FileQuestion size={14} /> },
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      {/* Header */}
      <div className="rounded-2xl p-4 bg-gradient-to-br from-blue-600 to-cyan-500 mb-4 shadow-lg shadow-blue-500/20 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
            <Bot size={22} className="text-white" />
          </div>
          <div>
            <h2 className="text-white font-bold text-lg">AI Study Assistant</h2>
            <p className="text-white/70 text-xs">RGPV 2nd Sem Expert • Always Online</p>
          </div>
          <div className="ml-auto flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-white/70 text-xs">Active</span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className={`flex-1 overflow-y-auto rounded-2xl p-4 space-y-4 ${isDark ? 'bg-white/5 border border-white/10' : 'bg-gray-50 border border-gray-200'}`}>
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center ${msg.role === 'assistant' ? 'bg-blue-500/20' : isDark ? 'bg-gray-600' : 'bg-gray-200'}`}>
              {msg.role === 'assistant' ? <Bot size={16} className="text-blue-400" /> : <User size={16} className={isDark ? 'text-gray-300' : 'text-gray-600'} />}
            </div>
            <div className={`
              max-w-[80%] px-4 py-3 rounded-2xl
              ${msg.role === 'assistant'
                ? isDark ? 'bg-white/10 text-gray-200' : 'bg-white text-gray-800 shadow-sm border border-gray-100'
                : 'bg-blue-600 text-white'
              }
            `}>
              <div className="space-y-0.5">{renderContent(msg.content)}</div>
              <p className={`text-xs mt-2 ${msg.role === 'assistant' ? (isDark ? 'text-gray-500' : 'text-gray-400') : 'text-white/60'}`}>
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-xl bg-blue-500/20 flex items-center justify-center">
              <Bot size={16} className="text-blue-400" />
            </div>
            <div className={`px-4 py-3 rounded-2xl ${isDark ? 'bg-white/10' : 'bg-white shadow-sm border border-gray-100'}`}>
              <div className="flex gap-1.5">
                {[0, 1, 2].map(i => (
                  <div key={i} className="w-2 h-2 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestions */}
      <div className="flex gap-2 overflow-x-auto scrollbar-none py-3 flex-shrink-0">
        {suggestions.map(s => (
          <button
            key={s.label}
            onClick={() => handleSend(s.label)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap flex-shrink-0 transition-all hover:scale-105 ${isDark ? 'bg-white/10 text-gray-300 hover:bg-white/20' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}
          >
            <span className="text-blue-400">{s.icon}</span>
            {s.label}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className={`flex items-center gap-3 p-3 rounded-2xl flex-shrink-0 ${isDark ? 'bg-white/10 border border-white/10' : 'bg-white border border-gray-200 shadow-sm'}`}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
          placeholder="Ask anything about RGPV 2nd Sem syllabus..."
          className={`flex-1 bg-transparent text-sm outline-none ${isDark ? 'text-white placeholder-gray-500' : 'text-gray-800 placeholder-gray-400'}`}
        />
        <button
          onClick={() => handleSend()}
          disabled={!input.trim() || loading}
          className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white hover:opacity-90 disabled:opacity-40 transition-all shadow-lg shadow-blue-500/20 hover:scale-105 active:scale-95"
        >
          <Send size={15} />
        </button>
      </div>
    </div>
  );
};
