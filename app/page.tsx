'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { QRCodeSVG } from 'qrcode.react';

type Personality = 'bold-adventurer' | 'social-butterfly' | 'health-nut' | 'practical-pragmatist';

interface Option {
  emoji: string;
  text: string;
  personality: Personality;
}

interface Question {
  question: string;
  options: Option[];
}

interface Result {
  name: string;
  tagline: string;
  coffee: string;
  image: string;
  description: string;
}

const QUESTIONS: Question[] = [
  {
    question: "It's Sunday morning. What are you doing?",
    options: [
      { emoji: '🏔️', text: 'Hiking before most people wake up', personality: 'bold-adventurer' },
      { emoji: '🥐', text: 'Brunch with friends, the more the merrier', personality: 'social-butterfly' },
      { emoji: '🧘', text: 'Yoga and a green smoothie', personality: 'health-nut' },
      { emoji: '📋', text: 'Ticking off errands so the week runs smoothly', personality: 'practical-pragmatist' },
    ],
  },
  {
    question: 'Pick a Netflix show to binge:',
    options: [
      { emoji: '🧗', text: 'Alone or some survival documentary', personality: 'bold-adventurer' },
      { emoji: '💃', text: 'Love Island or a reality show with drama', personality: 'social-butterfly' },
      { emoji: '🌿', text: 'A nature doc or something educational', personality: 'health-nut' },
      { emoji: '🔍', text: 'A crime series you can solve before the reveal', personality: 'practical-pragmatist' },
    ],
  },
  {
    question: 'You have a free afternoon. You:',
    options: [
      { emoji: '🚵', text: "Try something you've never done before", personality: 'bold-adventurer' },
      { emoji: '📱', text: 'Text the group chat — something is happening tonight', personality: 'social-butterfly' },
      { emoji: '🛁', text: 'Decompress. Quietly. Alone.', personality: 'health-nut' },
      { emoji: '✅', text: "Catch up on the list that's been nagging at you", personality: 'practical-pragmatist' },
    ],
  },
  {
    question: "What's your bag or pocket situation?",
    options: [
      { emoji: '🔦', text: 'Minimal — I carry what I need and nothing else', personality: 'bold-adventurer' },
      { emoji: '👜', text: 'Chaotic — snacks, lip balm, something for everyone', personality: 'social-butterfly' },
      { emoji: '💧', text: 'Water bottle, supplements, probably a resistance band', personality: 'health-nut' },
      { emoji: '🗂️', text: 'Organised. A place for everything.', personality: 'practical-pragmatist' },
    ],
  },
  {
    question: 'Your friend group would describe you as:',
    options: [
      { emoji: '⚡', text: 'The one who suggests the wild idea at midnight', personality: 'bold-adventurer' },
      { emoji: '🎉', text: "The one who makes sure everyone's included", personality: 'social-butterfly' },
      { emoji: '🥗', text: 'The one who brought homemade snacks and knows why', personality: 'health-nut' },
      { emoji: '🗓️', text: 'The one who actually planned the whole thing', personality: 'practical-pragmatist' },
    ],
  },
  {
    question: "You're at a coffee shop. You:",
    options: [
      { emoji: '☕', text: 'Order whatever sounds most intense on the menu', personality: 'bold-adventurer' },
      { emoji: '🗣️', text: 'End up chatting to the barista for 10 minutes', personality: 'social-butterfly' },
      { emoji: '🌱', text: 'Ask if the oat milk is the good kind', personality: 'health-nut' },
      { emoji: '📝', text: 'Order your usual, open your laptop, get to work', personality: 'practical-pragmatist' },
    ],
  },
];

const RESULTS: Record<Personality, Result> = {
  'bold-adventurer': {
    name: 'Bold Adventurer',
    tagline: 'You live for intensity',
    coffee: 'Double Espresso',
    image: '/bold-adventurer.jpg',
    description:
      "You don't do things by halves. You're drawn to challenge, intensity, and experiences most people wouldn't attempt before breakfast. Your coffee has to keep up — and a double espresso is the only thing that comes close.",
  },
  'social-butterfly': {
    name: 'Social Butterfly',
    tagline: 'Coffee is better with company',
    coffee: 'Cappuccino',
    image: '/social-butterfly.jpg',
    description:
      "For you, coffee is never just a drink — it's a reason to gather. You light up rooms and make everyone feel welcome. A cappuccino is perfectly balanced, a little indulgent, and always best shared.",
  },
  'health-nut': {
    name: 'Health Nut',
    tagline: 'Wellness in every sip',
    coffee: 'Oat Milk Americano',
    image: '/health-nut.jpg',
    description:
      "You're intentional about what goes into your body — and that includes your cup. You read labels, know your macros, and genuinely enjoy a good stretch. The oat milk americano is clean, considered, and a little bit satisfying to order.",
  },
  'practical-pragmatist': {
    name: 'Practical Pragmatist',
    tagline: "Just make it work",
    coffee: "Large Drip, Whatever's Fresh",
    image: '/practical-pragmatist.jpg',
    description:
      "You value results over rituals. While others deliberate over the menu, you've already got your coffee, your plan, and a head start on the day. There's a quiet confidence in knowing exactly what you want.",
  },
};

const TIEBREAKER_ORDER: Personality[] = [
  'bold-adventurer',
  'social-butterfly',
  'health-nut',
  'practical-pragmatist',
];

function calculateResult(answers: Personality[]): Personality {
  const counts: Record<Personality, number> = {
    'bold-adventurer': 0,
    'social-butterfly': 0,
    'health-nut': 0,
    'practical-pragmatist': 0,
  };
  for (const a of answers) counts[a]++;

  let winner = TIEBREAKER_ORDER[0];
  for (const p of TIEBREAKER_ORDER) {
    if (counts[p] > counts[winner]) winner = p;
  }
  return winner;
}

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Personality[]>([]);
  const [result, setResult] = useState<Personality | null>(null);

  function handleAnswer(personality: Personality) {
    const newAnswers = [...answers, personality];
    if (newAnswers.length === QUESTIONS.length) {
      setAnswers(newAnswers);
      setResult(calculateResult(newAnswers));
    } else {
      setAnswers(newAnswers);
      setCurrentQuestion(currentQuestion + 1);
    }
  }

  function resetQuiz() {
    setCurrentQuestion(0);
    setAnswers([]);
    setResult(null);
  }

  const couponCode = useMemo(() => {
    if (!result) return '';
    const prefix = result.split('-').map(w => w[0].toUpperCase()).join('');
    const rand = Math.floor(10000 + Math.random() * 90000);
    return `BC-${prefix}-${rand}`;
  }, [result]);

  if (result) {
    const r = RESULTS[result];
    const qrValue = `https://basecampcoffee.com/redeem?code=${couponCode}&drink=${encodeURIComponent(r.coffee)}`;
    return (
      <main style={styles.main}>
        <div style={{ ...styles.card, padding: 0, overflow: 'hidden', maxWidth: 520 }}>
          <div style={{ position: 'relative', width: '100%', height: 260 }}>
            <Image
              src={r.image}
              alt={r.coffee}
              fill
              style={{ objectFit: 'cover' }}
              priority
            />
          </div>
          <div style={{ padding: '36px 44px 44px' }}>
            <span style={styles.badge}>☕ YOUR RESULT</span>
            <h2 style={{ ...styles.heading, fontSize: 28, marginBottom: 8 }}>
              You&apos;re a {r.name}!
            </h2>
            <p style={{ fontStyle: 'italic', color: '#c8956c', fontSize: 16, marginBottom: 20 }}>
              &ldquo;{r.tagline}&rdquo;
            </p>
            <p style={{ color: '#3d2b1f', fontSize: 15, fontWeight: 600, marginBottom: 12 }}>
              Your coffee: {r.coffee}
            </p>
            <p style={{ color: '#7a5c4a', fontSize: 15, lineHeight: 1.65, marginBottom: 32 }}>
              {r.description}
            </p>
            {/* Coupon */}
            <div style={styles.coupon}>
              <div style={styles.couponLeft}>
                <p style={styles.couponTitle}>Your free drink is waiting</p>
                <p style={styles.couponDrink}>{r.coffee}</p>
                <p style={styles.couponCode}>{couponCode}</p>
                <p style={styles.couponExpiry}>Show at the counter · Valid 30 days</p>
              </div>
              <div style={styles.couponRight}>
                <QRCodeSVG
                  value={qrValue}
                  size={80}
                  fgColor="#3d2b1f"
                  bgColor="transparent"
                />
              </div>
            </div>

            <button onClick={resetQuiz} style={styles.retakeButton}>
              Take the quiz again
            </button>
          </div>
        </div>
      </main>
    );
  }

  const q = QUESTIONS[currentQuestion];

  return (
    <main style={styles.main}>
      <div style={styles.card}>
        <span style={styles.badge}>☕ BASECAMP COFFEE</span>

        <div style={styles.progress}>
          {QUESTIONS.map((_, i) => (
            <span
              key={i}
              style={{
                fontSize: i === currentQuestion ? 20 : 15,
                opacity: i < currentQuestion ? 1 : i === currentQuestion ? 1 : 0.25,
                transition: 'all 0.2s',
              }}
            >
              ☕
            </span>
          ))}
        </div>

        <h1 style={styles.heading}>{q.question}</h1>

        <div style={styles.options}>
          {q.options.map((opt) => (
            <button
              key={opt.personality}
              onClick={() => handleAnswer(opt.personality)}
              style={styles.option}
              onMouseEnter={(e) => {
                const btn = e.currentTarget as HTMLButtonElement;
                btn.style.borderColor = '#c8956c';
                btn.style.color = '#3d2b1f';
                btn.style.background = '#fff8f3';
              }}
              onMouseLeave={(e) => {
                const btn = e.currentTarget as HTMLButtonElement;
                btn.style.borderColor = '#f0e4d4';
                btn.style.color = '#7a5c4a';
                btn.style.background = 'white';
              }}
            >
              <span style={{ fontSize: 22, flexShrink: 0 }}>{opt.emoji}</span>
              <span>{opt.text}</span>
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  main: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
  },
  card: {
    background: '#fffaf6',
    borderRadius: 20,
    padding: '48px 52px',
    maxWidth: 560,
    width: '100%',
    boxShadow: '0 8px 40px rgba(139,90,43,0.1)',
    border: '1px solid #f0e4d4',
  },
  badge: {
    color: '#a0522d',
    fontSize: 12,
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 24,
    display: 'block',
    fontWeight: 500,
  },
  progress: {
    display: 'flex',
    gap: 8,
    marginBottom: 32,
    alignItems: 'center',
  },
  heading: {
    fontFamily: "'Lora', serif",
    fontSize: 26,
    fontWeight: 600,
    color: '#3d2b1f',
    lineHeight: 1.4,
    marginBottom: 32,
  },
  options: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  option: {
    border: '2px solid #f0e4d4',
    borderRadius: 14,
    padding: '16px 20px',
    cursor: 'pointer',
    fontSize: 15,
    color: '#7a5c4a',
    display: 'flex',
    alignItems: 'center',
    gap: 14,
    transition: 'all 0.2s',
    background: 'white',
    textAlign: 'left',
    width: '100%',
  },
  coupon: {
    background: 'linear-gradient(135deg, #fdf6ee 0%, #f9ede0 100%)',
    border: '1.5px dashed #c8956c',
    borderRadius: 14,
    padding: '20px 24px',
    marginBottom: 24,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  couponLeft: {
    flex: 1,
  },
  couponRight: {
    flexShrink: 0,
  },
  couponTitle: {
    fontSize: 11,
    letterSpacing: 1.5,
    textTransform: 'uppercase' as const,
    color: '#a0522d',
    fontWeight: 600,
    marginBottom: 4,
  },
  couponDrink: {
    fontFamily: "'Lora', serif",
    fontSize: 17,
    fontWeight: 600,
    color: '#3d2b1f',
    marginBottom: 6,
  },
  couponCode: {
    fontFamily: 'monospace',
    fontSize: 13,
    color: '#c8956c',
    fontWeight: 700,
    letterSpacing: 1,
    marginBottom: 6,
  },
  couponExpiry: {
    fontSize: 11,
    color: '#7a5c4a',
    opacity: 0.7,
  },
  retakeButton: {
    background: 'transparent',
    border: '2px solid #c8956c',
    borderRadius: 12,
    padding: '14px 28px',
    color: '#c8956c',
    fontSize: 15,
    fontWeight: 500,
    cursor: 'pointer',
    width: '100%',
    transition: 'all 0.2s',
  },
};
