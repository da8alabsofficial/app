'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Send, Bot, User } from 'lucide-react';

type Msg = { role: 'bot' | 'user'; text: string };

const suggestions = [
  'What courses do you offer?',
  'Tell me about the Data Science bootcamp',
  'How do I enroll?',
  'Do you offer corporate training?',
];

const responses: Record<string, string> = {
  courses:
    'We offer courses in Data Science & AI, Machine Learning, Data Analytics, Power BI, Tableau, Python, SQL, and Business Intelligence. Explore them all on our Courses page!',
  bootcamp:
    'Our flagship Data Science & AI Professional Bootcamp is an 8-week immersive program covering Python, SQL, Power BI, Tableau, Machine Learning, Statistics, and a capstone project with career preparation.',
  enroll:
    'You can enroll directly from any course page, or book a free demo class first. Reach us on WhatsApp at +92 333 5834556 and our team will guide you through the process.',
  corporate:
    'Yes! We deliver customized corporate training in AI, Power BI, Python, Business Intelligence, and Executive Analytics for banking, healthcare, telecom, retail, and manufacturing.',
  default:
    'Great question! For detailed answers, reach our team on WhatsApp at +92 333 5834556 or email da8alabsofficial@gmail.com. You can also book a free demo class.',
};

function getResponse(input: string): string {
  const q = input.toLowerCase();
  if (q.includes('course')) return responses.courses;
  if (q.includes('bootcamp') || q.includes('data science')) return responses.bootcamp;
  if (q.includes('enroll') || q.includes('register') || q.includes('join')) return responses.enroll;
  if (q.includes('corporate') || q.includes('company') || q.includes('training')) return responses.corporate;
  return responses.default;
}

export function AIAssistantWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Msg[]>([
    { role: 'bot', text: "Hi! I'm DA8A, your AI assistant. How can I help you today?" },
  ]);

  const send = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Msg = { role: 'user', text };
    const botMsg: Msg = { role: 'bot', text: getResponse(text) };
    setMessages((m) => [...m, userMsg, botMsg]);
    setInput('');
  };

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="AI Assistant"
        className="fixed bottom-24 right-6 z-40 h-14 w-14 rounded-full bg-gradient-to-br from-primary to-accent text-white flex items-center justify-center shadow-glow hover:scale-110 transition-transform"
      >
        {open ? <X className="h-6 w-6" /> : <Sparkles className="h-6 w-6" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-40 right-6 z-40 w-[calc(100vw-3rem)] sm:w-96 h-[28rem] glass-strong rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="p-4 border-b border-border bg-gradient-to-r from-primary/10 to-accent/10">
              <div className="flex items-center gap-2">
                <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <Bot className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-heading font-semibold text-sm">DA8A Assistant</p>
                  <p className="text-xs text-success flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-success" /> Online
                  </p>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex gap-2 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {m.role === 'bot' && (
                    <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shrink-0">
                      <Bot className="h-4 w-4 text-white" />
                    </div>
                  )}
                  <div
                    className={`max-w-[75%] rounded-2xl px-3 py-2 text-sm ${
                      m.role === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted/60 text-foreground'
                    }`}
                  >
                    {m.text}
                  </div>
                  {m.role === 'user' && (
                    <div className="h-7 w-7 rounded-lg bg-muted flex items-center justify-center shrink-0">
                      <User className="h-4 w-4" />
                    </div>
                  )}
                </div>
              ))}
              {messages.length <= 2 && (
                <div className="pt-2">
                  <p className="text-xs text-muted-foreground mb-2">Suggested questions:</p>
                  <div className="flex flex-wrap gap-2">
                    {suggestions.map((s) => (
                      <button
                        key={s}
                        onClick={() => send(s)}
                        className="text-xs px-3 py-1.5 rounded-full glass hover:border-primary/50 transition-colors"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="p-3 border-t border-border flex gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything..."
                className="flex-1 bg-background/60 rounded-lg px-3 py-2 text-sm border border-border focus:border-primary focus:outline-none"
              />
              <button
                type="submit"
                className="h-9 w-9 rounded-lg bg-primary text-primary-foreground flex items-center justify-center hover:opacity-90 transition-opacity"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
