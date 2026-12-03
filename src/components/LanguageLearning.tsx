import { useState, type FormEvent } from 'react';
import { ArrowLeft, BookOpen, Languages, LoaderCircle, Send, Sparkles } from 'lucide-react';
import { apiFetch } from '../lib/api';

const LANGUAGES = ['Spanish', 'French', 'Japanese', 'German', 'Italian', 'Portuguese', 'Mandarin Chinese'];
const LEVELS = ['Beginner', 'Elementary', 'Intermediate', 'Advanced'];
const TOPICS = ['Everyday conversation', 'Travel', 'Food & dining', 'Work', 'Culture'];

type Message = { role: 'user' | 'model'; text: string };

interface LanguageLearningProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LanguageLearning({ isOpen, onClose }: LanguageLearningProps) {
  const [language, setLanguage] = useState(LANGUAGES[0]);
  const [level, setLevel] = useState(LEVELS[0]);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [started, setStarted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const askTutor = async (message: string, history: Message[]) => {
    const response = await apiFetch('/api/gemini/language-practice', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, history, language, level, topic }),
    });
    const data = await response.json();
    if (!response.ok || !data.text) {
      throw new Error(data.error || 'The tutor could not respond. Please try again.');
    }
    return data.text as string;
  };

  const startPractice = async () => {
    setStarted(true);
    setLoading(true);
    setError('');
    try {
      const greeting = await askTutor(
        `Start a ${topic.toLowerCase()} conversation in ${language}. Greet me at my ${level.toLowerCase()} level and ask one simple question.`,
        [],
      );
      setMessages([{ role: 'model', text: greeting }]);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unable to start practice.');
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async (event: FormEvent) => {
    event.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    setInput('');
    setError('');
    setMessages((current) => [...current, { role: 'user', text }]);
    setLoading(true);
    try {
      const reply = await askTutor(text, messages.slice(-10));
      setMessages((current) => [...current, { role: 'model', text: reply }]);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unable to send your response.');
    } finally {
      setLoading(false);
    }
  };

  const newSession = () => {
    setMessages([]);
    setInput('');
    setStarted(false);
    setError('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6" role="dialog" aria-modal="true" aria-labelledby="language-learning-title">
      <section className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-slate-950 text-slate-100 shadow-2xl">
        <header className="flex items-center justify-between border-b border-slate-800 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-violet-500/15 p-2 text-violet-300"><Languages className="h-5 w-5" /></div>
            <div>
              <h2 id="language-learning-title" className="font-display text-lg font-bold">Language Studio</h2>
              <p className="text-xs text-slate-400">Practice with an AI tutor, one conversation at a time.</p>
            </div>
          </div>
          <button onClick={onClose} className="rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-800" aria-label="Close language studio">Close</button>
        </header>

        {!started ? (
          <div className="overflow-y-auto p-5 sm:p-8">
            <div className="mb-6 rounded-2xl border border-violet-400/20 bg-gradient-to-br from-violet-500/15 to-blue-500/5 p-5 sm:p-7">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-violet-300">
                <Sparkles className="h-4 w-4" /> Your personal language coach
              </div>
              <h3 className="max-w-xl font-display text-2xl font-bold leading-tight text-white sm:text-3xl">Learn by having real conversations.</h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300">Choose a language and goal. Your tutor adapts to your level, gently corrects mistakes, and explains useful phrases as you go.</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <SelectField label="I want to learn" value={language} options={LANGUAGES} onChange={setLanguage} />
              <SelectField label="My level" value={level} options={LEVELS} onChange={setLevel} />
              <SelectField label="Practice topic" value={topic} options={TOPICS} onChange={setTopic} />
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                ['Speak naturally', 'Build confidence with useful, everyday phrases.'],
                ['Learn from mistakes', 'Get supportive corrections with clear explanations.'],
                ['Keep your pace', 'Start simple and grow into more challenging replies.'],
              ].map(([title, description]) => (
                <div key={title} className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
                  <BookOpen className="mb-3 h-4 w-4 text-violet-300" />
                  <h4 className="text-sm font-semibold text-slate-100">{title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{description}</p>
                </div>
              ))}
            </div>

            {error && <p role="alert" className="mt-4 text-sm text-rose-300">{error}</p>}
            <button onClick={startPractice} disabled={loading} className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-violet-400 disabled:opacity-60 sm:w-auto">
              {loading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              {loading ? 'Preparing your conversation…' : 'Start a practice session'}
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3 sm:px-6">
              <div className="text-xs text-slate-300"><span className="font-semibold text-violet-300">{language}</span><span className="mx-2 text-slate-600">/</span>{level}<span className="mx-2 text-slate-600">/</span>{topic}</div>
              <button onClick={newSession} className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs text-slate-400 hover:bg-slate-800 hover:text-white">
                <ArrowLeft className="h-3.5 w-3.5" /> Change goal
              </button>
            </div>
            <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4 sm:p-6" aria-live="polite">
              {messages.map((message, index) => (
                <div key={`${message.role}-${index}`} className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${message.role === 'model' ? 'border border-slate-800 bg-slate-900 text-slate-100' : 'ml-auto bg-violet-500/20 text-violet-50'}`}>
                  <div className="mb-1 text-[10px] font-bold uppercase tracking-widest text-slate-500">{message.role === 'model' ? 'Your tutor' : 'You'}</div>
                  <p className="whitespace-pre-wrap">{message.text}</p>
                </div>
              ))}
              {loading && <div className="flex items-center gap-2 text-xs text-slate-400"><LoaderCircle className="h-4 w-4 animate-spin text-violet-300" /> Your tutor is thinking…</div>}
              {error && <p role="alert" className="rounded-lg border border-rose-500/20 bg-rose-500/10 p-3 text-sm text-rose-200">{error}</p>}
            </div>
            <form onSubmit={sendMessage} className="flex gap-2 border-t border-slate-800 p-3 sm:p-4">
              <input value={input} onChange={(event) => setInput(event.target.value)} disabled={loading} maxLength={2000} autoComplete="off" placeholder={`Write in ${language}…`} aria-label={`Your response in ${language}`} className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none disabled:opacity-60" />
              <button type="submit" disabled={loading || !input.trim()} aria-label="Send response" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500 text-white hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-40"><Send className="h-4 w-4" /></button>
            </form>
          </>
        )}
      </section>
    </div>
  );
}

function SelectField({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (value: string) => void }) {
  return (
    <label className="block text-xs font-semibold text-slate-300">
      {label}
      <select value={value} onChange={(event) => onChange(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-3 text-sm text-white focus:border-violet-400 focus:outline-none">
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}
