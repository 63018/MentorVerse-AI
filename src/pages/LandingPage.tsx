import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  ArrowRight,
  Brain,
  Rocket,
  Compass,
  GraduationCap,
  Clapperboard,
  HeartPulse,
  Landmark,
  Music,
  Code,
  ShieldCheck,
  Zap,
  CheckCircle2,
  ChevronDown,
  Star,
  Layers,
  Award,
  Bot,
  Map,
  BookOpenCheck
} from 'lucide-react';
import { PRESET_DREAMS } from '../services/presets';
import { StorageService } from '../services/storage';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSelectPreset = (presetId: string) => {
    StorageService.loadPresetDream(presetId);
    navigate('/dashboard');
  };

  const domainChips = [
    { label: 'Software Engineering', icon: Code },
    { label: 'Artificial Intelligence', icon: Brain },
    { label: 'Film & Cinema', icon: Clapperboard },
    { label: 'Medicine & Biology', icon: HeartPulse },
    { label: 'History & Archaeology', icon: Landmark },
    { label: 'Rocket Science', icon: Rocket },
    { label: 'Music Production', icon: Music },
    { label: 'Entrepreneurship', icon: Compass },
  ];

  const howItWorks = [
    {
      step: '01',
      title: 'Define Your Dream',
      desc: 'Type any career goal, academic subject, or creative passion. Specify your daily study time and target timeline.',
      icon: Compass
    },
    {
      step: '02',
      title: 'AI Generates Custom Roadmap',
      desc: 'Our Gemini-powered engine structures your journey into logical phases, interactive lessons, and capstone projects.',
      icon: Map
    },
    {
      step: '03',
      title: 'Master with 1-on-1 Guidance',
      desc: 'Learn through interactive dialogues, adapt explanation depth on the fly, take diagnostic quizzes, and track knowledge gaps.',
      icon: Bot
    }
  ];

  const testimonials = [
    {
      name: 'Alex Rivera',
      role: 'Self-Taught AI Engineer',
      image: 'AR',
      dream: 'Mastering LLMs & PyTorch',
      text: 'MentorVerse AI generated a hyper-structured 8-week path for neural networks. When transformer concepts felt dense, I switched explanation mode to "Analogies" and it clicked instantly!',
      rating: 5
    },
    {
      name: 'Elena Rostova',
      role: 'Indie Film Director',
      image: 'ER',
      dream: 'Cinematography & Visual Storytelling',
      text: 'I always wanted to learn lens optics and shot blocking without spending $50k on film school. MentorVerse feels like having an award-winning director answering my exact questions 24/7.',
      rating: 5
    },
    {
      name: 'Dr. David Chen',
      role: 'Medical Researcher',
      image: 'DC',
      dream: 'Computational Genomics',
      text: 'The knowledge gap detector in MentorVerse is brilliant. It highlighted my weak spot in RNA sequencing data analysis and created targeted mini-quizzes until I achieved 100% diagnostic score.',
      rating: 5
    }
  ];

  const faqs = [
    {
      q: 'How does MentorVerse AI generate personalized roadmaps?',
      a: 'MentorVerse utilizes state-of-the-art AI model reasoning to evaluate your target dream, starting skill level, and daily time budget. It then dynamically structures a multi-phase curriculum complete with subtopics, estimated durations, and practical project deliverables.'
    },
    {
      q: 'Can I learn non-technical or creative disciplines?',
      a: 'Yes! MentorVerse AI can teach ANYTHING — from Quantum Physics and Machine Learning to Screenwriting, Classical Guitar, Archeology, or Business Negotiation.'
    },
    {
      q: 'What if I want to adjust my learning style during a lesson?',
      a: 'Inside the AI Mentor Workspace, you can instantly toggle explanation modes: "Simple / ELI5", "Analogy Mode", "Deep Dive Technical", or "Socratic Dialogue". Your mentor immediately adapts its teaching style.'
    },
    {
      q: 'How does diagnostic assessment work?',
      a: 'After completing roadmap phases or topics, you can take AI-generated diagnostic tests. MentorVerse grades your answers, detects specific knowledge gaps, and updates your live Knowledge Matrix so you know exactly what to review.'
    }
  ];

  return (
    <div id="landing-page-container" className="min-h-screen bg-[#050505] text-slate-100 overflow-hidden relative">
      {/* Subtle Glowing Background Particles */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-tr from-indigo-500/10 via-purple-500/10 to-transparent blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 left-[-10%] w-[500px] h-[500px] bg-indigo-500/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-[-5%] w-[600px] h-[600px] bg-purple-500/5 blur-[160px] rounded-full pointer-events-none" />

      {/* Top Floating Glass Header */}
      <header className="sticky top-0 z-50 w-full bg-[#050505]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 p-0.5 shadow-lg shadow-indigo-500/20">
              <div className="w-full h-full bg-[#0a0a0a] rounded-[6px] flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-indigo-400" />
              </div>
            </div>
            <span className="font-bold text-base text-white tracking-tight">MentorVerse AI</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                const el = document.getElementById('how-it-works');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-xs text-white/60 hover:text-white transition-colors hidden sm:block"
            >
              How It Works
            </button>
            <button
              onClick={() => {
                const el = document.getElementById('testimonials-section');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-xs text-white/60 hover:text-white transition-colors hidden sm:block"
            >
              Reviews
            </button>
            <button
              onClick={() => navigate('/onboarding')}
              className="px-4 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-semibold text-xs transition-all shadow-md shadow-indigo-500/20"
            >
              Launch App
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/70 text-xs sm:text-sm font-medium mb-8 backdrop-blur-md shadow-2xl"
        >
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <span>Every Person Deserves a Personal AI Mentor</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight text-white leading-[1.1] mb-6"
        >
          What do you want to <br className="hidden sm:inline" />
          <span className="text-indigo-400 font-medium italic">
            master
          </span> today?
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto text-base sm:text-xl text-white/50 font-normal leading-relaxed mb-10"
        >
          Your AI Mentor crafts a personalized roadmap, teaches step-by-step, evaluates your progress, and guides your dream to mastery.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <button
            id="hero-start-journey-btn"
            onClick={() => navigate('/onboarding')}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-semibold text-base shadow-lg shadow-indigo-500/30 transition-all duration-300 flex items-center justify-center gap-3 group"
          >
            <span>Start My Journey</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            id="hero-explore-examples-btn"
            onClick={() => {
              const el = document.getElementById('examples-section');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium text-base backdrop-blur-md transition-all duration-300"
          >
            Explore Preset Examples
          </button>
        </motion.div>

        {/* Floating Product Preview Glass Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative max-w-4xl mx-auto rounded-3xl p-1 bg-gradient-to-b from-white/10 via-white/5 to-transparent shadow-2xl mb-16"
        >
          <div className="bg-[#0a0a0a] rounded-[22px] overflow-hidden border border-white/10 p-4 sm:p-6 text-left space-y-4">
            <div className="flex items-center justify-between border-b border-white/5 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="text-xs text-white/40 font-mono ml-2">mentorverse.ai/dashboard</span>
              </div>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                LIVE MENTOR CONNECTED
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-[#0d0d0d] border border-white/5 space-y-2">
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Active Dream</span>
                <p className="text-sm font-semibold text-white">Senior AI Engineer</p>
                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-indigo-500 h-full w-2/3 rounded-full" />
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#0d0d0d] border border-white/5 space-y-2">
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Current Lesson</span>
                <p className="text-sm font-semibold text-indigo-400">Attention Mechanisms & Key-Value Caching</p>
                <p className="text-[10px] text-white/50">Est. 25 min • Interactive Dialogue</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#0d0d0d] border border-white/5 space-y-2">
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Knowledge Score</span>
                <p className="text-sm font-semibold text-emerald-400">92% Mastered</p>
                <p className="text-[10px] text-white/50">0 Knowledge Gaps Detected</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Dynamic Domain Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-4xl mx-auto">
          {domainChips.map((chip, idx) => {
            const Icon = chip.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/70 text-xs font-medium backdrop-blur-sm"
              >
                <Icon className="w-3.5 h-3.5 text-indigo-400" />
                <span>{chip.label}</span>
              </div>
            );
          })}
          <div className="px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-medium">
            + Anything You Dream
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-white/5">
        <div className="text-center mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Simple 3-Step Process</span>
          <h2 className="text-3xl sm:text-5xl font-light text-white">
            How MentorVerse <span className="text-indigo-400 font-medium italic">Works</span>
          </h2>
          <p className="text-white/40 text-sm sm:text-base max-w-xl mx-auto">
            From raw curiosity to full mastery in three seamless steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {howItWorks.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-3xl bg-[#0a0a0a] border border-white/5 relative overflow-hidden space-y-4 hover:border-indigo-500/30 transition-all group"
              >
                <span className="text-4xl font-extrabold text-white/10 font-mono absolute top-6 right-6">
                  {item.step}
                </span>
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">{item.title}</h3>
                <p className="text-xs sm:text-sm text-white/50 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Preset Examples Section */}
      <section id="examples-section" className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center mb-12 space-y-2">
          <h2 className="text-3xl sm:text-4xl font-light text-white">
            Explore Example <span className="text-indigo-400 font-medium italic">Dreams</span>
          </h2>
          <p className="text-white/40 text-sm sm:text-base">
            Choose a preset or launch your own unique journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRESET_DREAMS.map((preset) => (
            <div
              key={preset.id}
              onClick={() => handleSelectPreset(preset.id)}
              className="p-6 sm:p-8 rounded-3xl bg-[#0a0a0a] border border-white/5 hover:border-indigo-500/40 hover:bg-white/5 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-5 group-hover:scale-110 transition-transform">
                  {preset.id === 'ai-engineer' && <Brain className="w-6 h-6" />}
                  {preset.id === 'film-director' && <Clapperboard className="w-6 h-6" />}
                  {preset.id === 'ancient-history' && <Landmark className="w-6 h-6" />}
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
                  {preset.dream}
                </h3>
                <p className="text-xs text-white/50 leading-relaxed mb-6">
                  {preset.tagline}
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-indigo-400 group-hover:translate-x-1 transition-transform">
                <span>Launch Demo Journey</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials-section" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-white/5">
        <div className="text-center mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Loved by Thousands</span>
          <h2 className="text-3xl sm:text-5xl font-light text-white">
            Transforming Dreams into <span className="text-indigo-400 font-medium italic">Reality</span>
          </h2>
          <p className="text-white/40 text-sm sm:text-base max-w-xl mx-auto">
            Hear from learners who built real mastery using MentorVerse AI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-8 rounded-3xl bg-[#0a0a0a] border border-white/5 flex flex-col justify-between space-y-6 hover:border-indigo-500/30 transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed italic">
                  "{item.text}"
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xs">
                  {item.image}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">{item.name}</h4>
                  <p className="text-[11px] text-indigo-400 font-medium">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto border-t border-white/5">
        <div className="text-center mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">Got Questions?</span>
          <h2 className="text-3xl sm:text-4xl font-light text-white">
            Frequently Asked <span className="text-indigo-400 font-medium italic">Questions</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-[#0a0a0a] border border-white/5 overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between font-semibold text-sm sm:text-base text-white hover:bg-white/5 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-indigo-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-5 pb-5 text-xs sm:text-sm text-white/50 leading-relaxed border-t border-white/5 pt-3"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA Box */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="p-8 sm:p-14 rounded-[32px] bg-gradient-to-br from-indigo-900/40 via-[#0a0a0a] to-purple-950/40 border border-indigo-500/20 text-center space-y-6 relative overflow-hidden shadow-2xl">
          <Sparkles className="w-10 h-10 text-indigo-400 mx-auto" />
          <h2 className="text-3xl sm:text-5xl font-light text-white">
            Ready to start your <span className="text-indigo-400 font-medium italic">Mastery Journey</span>?
          </h2>
          <p className="text-white/50 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
            Join thousands of learners achieving their highest aspirations with their own 24/7 AI Mentor.
          </p>
          <button
            onClick={() => navigate('/onboarding')}
            className="px-8 py-4 rounded-2xl bg-indigo-500 hover:bg-indigo-400 text-white font-semibold text-base shadow-xl shadow-indigo-500/30 transition-all inline-flex items-center gap-2"
          >
            <span>Launch Your Journey Free</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Comprehensive SaaS Footer */}
      <footer className="bg-[#050505] border-t border-white/5 pt-12 pb-8 px-4 sm:px-6 lg:px-8 text-xs text-white/40">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 pb-12 border-b border-white/5">
          <div className="space-y-3 col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-indigo-500 flex items-center justify-center text-white">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="font-bold text-sm text-white">MentorVerse AI</span>
            </div>
            <p className="text-white/40 leading-relaxed text-xs">
              Turn any dream into a structured, interactive learning journey powered by Google Gemini AI.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-3">Product</h4>
            <ul className="space-y-2">
              <li><button onClick={() => navigate('/dashboard')} className="hover:text-white transition-colors">Dashboard</button></li>
              <li><button onClick={() => navigate('/roadmap')} className="hover:text-white transition-colors">AI Roadmap</button></li>
              <li><button onClick={() => navigate('/mentor')} className="hover:text-white transition-colors">AI Mentor Workspace</button></li>
              <li><button onClick={() => navigate('/assessment')} className="hover:text-white transition-colors">Diagnostic Exam</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-3">Resources</h4>
            <ul className="space-y-2">
              <li><button onClick={() => navigate('/projects')} className="hover:text-white transition-colors">Practical Projects</button></li>
              <li><button onClick={() => navigate('/resources')} className="hover:text-white transition-colors">Resource Vault</button></li>
              <li><button onClick={() => navigate('/community')} className="hover:text-white transition-colors">Community Guilds</button></li>
              <li><button onClick={() => navigate('/progress')} className="hover:text-white transition-colors">Mastery Progress</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-3">System Status</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>All AI Systems Operational</span>
              </div>
              <p className="text-[11px] text-white/30">Gemini 2.5 Engine Active</p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]">
          <p>© 2026 MentorVerse AI Inc. All rights reserved.</p>
          <p className="text-white/30">Crafted with precision for deep learning & mastery.</p>
        </div>
      </footer>
    </div>
  );
};

