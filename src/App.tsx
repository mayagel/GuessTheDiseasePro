import { useState, useCallback, useRef, useEffect } from 'react';
import { scenarios } from './data/scenarios';
import type {
  Scenario,
  GamePhase,
  AskedQuestion,
  UserSubmission,
  ScoreBreakdown,
  AbcdeLetter,
} from './types';
import { matchQuestion, getAllQuestions } from './utils/questionMatcher';
import { calculateScore, sortMissedQuestions, getCategoryLabel } from './utils/scoring';

interface ChatMessage {
  id: string;
  type: 'user' | 'system';
  text: string;
  label?: string;
}

function HomeScreen({ onSelect }: { onSelect: (s: Scenario) => void }) {
  return (
    <>
      <div className="card">
        <h2>ברוכים הבאים לתרגול אנמנזה</h2>
        <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
          בחר תרחיש, קרא את הסיטואציה, שאל שאלות (כלליות, ABCDE, ושאלות ספציפיות למחלה),
          הזן אבחנה וטיפול, וקבל משוב מפורט עם ניקוד.
        </p>
        <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', fontSize: '0.9rem' }}>
          <strong>סדר עדיפות בניקוד:</strong> טיפול נכון → שאלות נכונות → סדר ABCDE → מהירות
        </p>
      </div>
      <div className="scenario-list">
        {scenarios.map((s) => (
          <div key={s.id} className="scenario-card" onClick={() => onSelect(s)}>
            <h3>{s.title}</h3>
            <p>{s.dispatch}</p>
            <span className="badge badge-medium">⏱ {s.timeLimitMinutes} דקות</span>
          </div>
        ))}
      </div>
    </>
  );
}

function ScenarioIntro({
  scenario,
  onStart,
}: {
  scenario: Scenario;
  onStart: () => void;
}) {
  return (
    <>
      <div className="card">
        <h2>📞 קריאה</h2>
        <p style={{ fontSize: '1.1rem', marginTop: '0.5rem' }}>{scenario.dispatch}</p>
      </div>
      <div className="card">
        <h2>🏠 הגעה לזירה</h2>
        <p>{scenario.sceneDescription}</p>
        <h3 style={{ marginTop: '1rem' }}>רמזים מהסביבה:</h3>
        <ul className="clues-list">
          {scenario.environmentClues.map((c, i) => (
            <li key={i}>{c}</li>
          ))}
        </ul>
      </div>
      <div className="card">
        <h2>👤 מצב המטופל</h2>
        <p>{scenario.patientPresentation}</p>
      </div>
      <button className="btn btn-primary btn-block" onClick={onStart}>
        התחל אנמנזה ובדיקה
      </button>
    </>
  );
}

function Timer({
  startTime,
  limitMinutes,
}: {
  startTime: number;
  limitMinutes: number;
}) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [startTime]);

  const mins = Math.floor(elapsed / 60);
  const secs = elapsed % 60;
  const limitSecs = limitMinutes * 60;
  const ratio = elapsed / limitSecs;

  let className = 'timer';
  if (ratio > 1) className += ' danger';
  else if (ratio > 0.75) className += ' warning';

  return (
    <div className={className}>
      ⏱ {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
      {' / '}
      {limitMinutes}:00
    </div>
  );
}

function AbcdeBar({ askedLetters }: { askedLetters: AbcdeLetter[] }) {
  const letters: AbcdeLetter[] = ['A', 'B', 'C', 'D', 'E'];
  return (
    <div className="abcde-bar">
      {letters.map((l) => (
        <div
          key={l}
          className={`abcde-step ${askedLetters.includes(l) ? 'done' : ''}`}
        >
          {l}
        </div>
      ))}
    </div>
  );
}

function AssessmentScreen({
  scenario,
  startTime,
  asked,
  setAsked,
  messages,
  setMessages,
  onFinish,
}: {
  scenario: Scenario;
  startTime: number;
  asked: AskedQuestion[];
  setAsked: React.Dispatch<React.SetStateAction<AskedQuestion[]>>;
  messages: ChatMessage[];
  setMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  onFinish: (submission: UserSubmission) => void;
}) {
  const [questionInput, setQuestionInput] = useState('');
  const [diagnosisInput, setDiagnosisInput] = useState('');
  const [treatmentInput, setTreatmentInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  const askedIds = new Set(asked.map((a) => a.questionId));
  const askedLetters = [...new Set(
    asked
      .filter((a) => ['A', 'B', 'C', 'D', 'E'].includes(a.category))
      .map((a) => a.category as AbcdeLetter)
  )];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleAsk = useCallback(() => {
    const text = questionInput.trim();
    if (!text) return;

    const allQ = getAllQuestions(scenario);
    const matched = matchQuestion(text, allQ.filter((q) => !askedIds.has(q.id)));

    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      type: 'user',
      text,
      label: 'שאלה שלך',
    };

    if (matched) {
      const entry: AskedQuestion = {
        questionId: matched.id,
        userText: text,
        timestamp: Date.now(),
        category: matched.category,
      };
      setAsked((prev) => [...prev, entry]);

      const sysMsg: ChatMessage = {
        id: crypto.randomUUID(),
        type: 'system',
        text: matched.answer,
        label: `תשובה (${getCategoryLabel(matched.category)})`,
      };
      setMessages((prev) => [...prev, userMsg, sysMsg]);
    } else {
      const sysMsg: ChatMessage = {
        id: crypto.randomUUID(),
        type: 'system',
        text: 'לא הצלחתי לזהות את השאלה. נסה לנסח אחרת, למשל: "מה מצב הנשימה?" / "בדיקת דופק ולחץ דם" / "האם יש תרופות?"',
        label: 'מערכת',
      };
      setMessages((prev) => [...prev, userMsg, sysMsg]);
    }

    setQuestionInput('');
  }, [questionInput, scenario, askedIds, setAsked, setMessages]);

  const handleFinish = () => {
    if (!diagnosisInput.trim() || !treatmentInput.trim()) {
      alert('יש להזין אבחנה וטיפול לפני סיום');
      return;
    }
    onFinish({
      diagnosis: diagnosisInput,
      treatment: treatmentInput,
      timestamp: Date.now(),
    });
  };

  const hintQuestions = [
    'התרשמות מהסביבה',
    'בדיקת נתיב אוויר (A)',
    'הערכת נשימה וסטורציה (B)',
    'דופק ולחץ דם (C)',
    'הכרה וסוכר (D)',
    'האם נוטל תרופות?',
  ];

  return (
    <>
      <Timer startTime={startTime} limitMinutes={scenario.timeLimitMinutes} />
      <AbcdeBar askedLetters={askedLetters} />

      <div className="card">
        <h2>שאלות ובדיקות</h2>
        <div className="chat">
          {messages.length === 0 && (
            <div className="message message-system">
              <div className="message-label">מערכת</div>
              התחל בשאלות כלליות והתרשמות מהזירה, ואז עבור על ABCDE לפי הסדר.
            </div>
          )}
          {messages.map((m) => (
            <div
              key={m.id}
              className={`message message-${m.type}`}
            >
              {m.label && <div className="message-label">{m.label}</div>}
              {m.text}
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        <div className="input-area">
          <textarea
            placeholder='הקלד שאלה או בדיקה... (למשל: "האם מעשנת?" / "מה הסטורציה?" / "בדיקת FAST")'
            value={questionInput}
            onChange={(e) => setQuestionInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleAsk();
              }
            }}
          />
          <div className="input-row">
            <button className="btn btn-primary" onClick={handleAsk}>
              שאל / בדוק
            </button>
          </div>
          <div className="hints">
            {hintQuestions.map((h) => (
              <span
                key={h}
                className="hint-chip"
                onClick={() => setQuestionInput(h)}
              >
                {h}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <h2>אבחנה וטיפול</h2>
        <div className="input-area">
          <label>
            <h3>מה האבחנה שלך?</h3>
            <input
              type="text"
              placeholder="למשל: תעוקת חזה / היפוגליקמיה / אנאפילקסיס..."
              value={diagnosisInput}
              onChange={(e) => setDiagnosisInput(e.target.value)}
            />
          </label>
          <label>
            <h3>מה הטיפול שלך?</h3>
            <textarea
              placeholder="תאר את הטיפול: מדדים, תרופות, חמצן, פינוי..."
              value={treatmentInput}
              onChange={(e) => setTreatmentInput(e.target.value)}
            />
          </label>
          <button className="btn btn-success btn-block" onClick={handleFinish}>
            סיים וקבל ניקוד
          </button>
        </div>
      </div>
    </>
  );
}

function ResultsScreen({
  score,
  scenario,
  onRestart,
  onHome,
}: {
  score: ScoreBreakdown;
  scenario: Scenario;
  onRestart: () => void;
  onHome: () => void;
}) {
  const sortedMissed = sortMissedQuestions(score.missedQuestions);
  const groupedMissed: Record<string, typeof sortedMissed> = {};
  for (const q of sortedMissed) {
    const cat = q.category;
    if (!groupedMissed[cat]) groupedMissed[cat] = [];
    groupedMissed[cat].push(q);
  }

  const categoryOrder = ['disease', 'A', 'B', 'C', 'D', 'E', 'general'];

  return (
    <>
      <div className={`results-header ${score.passed ? 'pass' : 'fail'}`}>
        <h2>{score.passed ? 'עברת! 🎉' : 'נכשלת :('}</h2>
        <div className="score-big">{score.total}</div>
        <p style={{ color: 'var(--text-muted)' }}>ציון מתוך 100</p>
      </div>

      <div className="score-breakdown">
        <div className="score-item">
          <div className="value">{score.treatmentScore}</div>
          <div className="label">טיפול (40%)</div>
        </div>
        <div className="score-item">
          <div className="value">{score.questionsScore}</div>
          <div className="label">שאלות (30%)</div>
        </div>
        <div className="score-item">
          <div className="value">{score.abcdeOrderScore}</div>
          <div className="label">סדר ABCDE (20%)</div>
        </div>
        <div className="score-item">
          <div className="value">{score.speedScore}</div>
          <div className="label">מהירות (10%)</div>
        </div>
      </div>

      {(score.treatmentFeedback.length > 0 || score.diagnosisFeedback.length > 0) && (
        <div className="card">
          <h2>משוב על אבחנה וטיפול</h2>
          <ul className="feedback-list">
            {score.diagnosisFeedback.map((f, i) => (
              <li key={`d-${i}`}>{f}</li>
            ))}
            {score.treatmentFeedback.map((f, i) => (
              <li key={`t-${i}`}>{f}</li>
            ))}
          </ul>
        </div>
      )}

      {score.abcdeOrderIssues.length > 0 && (
        <div className="card">
          <h2>בעיות בסדר ABCDE</h2>
          <ul className="feedback-list">
            {score.abcdeOrderIssues.map((issue, i) => (
              <li key={i} style={{ borderColor: 'var(--warning)' }}>{issue}</li>
            ))}
          </ul>
        </div>
      )}

      {sortedMissed.length > 0 && (
        <div className="card">
          <h2>מה פספסת מהסכימה</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
            מוצג לפי סדר עדיפות: שאלות רלוונטיות למחלה → ABCDE → שאלות כלליות
          </p>
          {categoryOrder.map((cat) => {
            const items = groupedMissed[cat];
            if (!items?.length) return null;
            return (
              <div key={cat}>
                <div className="missed-category">{getCategoryLabel(cat)}</div>
                {items.map((q) => (
                  <div key={q.id} className="missed-item">
                    {q.text}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      )}

      <div className="card">
        <h2>האבחנה והטיפול הנכונים</h2>
        <p><strong>אבחנה:</strong> {scenario.correctDiagnosis.label}</p>
        <p style={{ marginTop: '0.5rem' }}>
          <strong>טיפול:</strong>{' '}
          {scenario.correctTreatments.map((t) => t.label).join(' • ')}
        </p>
        <p style={{ marginTop: '0.5rem', color: 'var(--text-muted)' }}>
          <strong>פינוי:</strong> {scenario.evacuation}
        </p>
      </div>

      <div className="actions-row">
        <button className="btn btn-primary" onClick={onRestart}>
          נסה שוב
        </button>
        <button className="btn btn-secondary" onClick={onHome}>
          חזור לתפריט
        </button>
      </div>
    </>
  );
}

export default function App() {
  const [phase, setPhase] = useState<GamePhase>('home');
  const [scenario, setScenario] = useState<Scenario | null>(null);
  const [startTime, setStartTime] = useState(0);
  const [asked, setAsked] = useState<AskedQuestion[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [, setSubmission] = useState<UserSubmission | null>(null);
  const [score, setScore] = useState<ScoreBreakdown | null>(null);

  const selectScenario = (s: Scenario) => {
    setScenario(s);
    setPhase('scenario');
    setAsked([]);
    setMessages([]);
    setSubmission(null);
    setScore(null);
  };

  const startAssessment = () => {
    setStartTime(Date.now());
    setPhase('assessment');
  };

  const finishAssessment = (sub: UserSubmission) => {
    if (!scenario) return;
    setSubmission(sub);
    const result = calculateScore(scenario, asked, sub, startTime, Date.now());
    setScore(result);
    setPhase('results');
  };

  const restart = () => {
    if (!scenario) return;
    setAsked([]);
    setMessages([]);
    setSubmission(null);
    setScore(null);
    setStartTime(Date.now());
    setPhase('assessment');
  };

  const goHome = () => {
    setScenario(null);
    setPhase('home');
    setAsked([]);
    setMessages([]);
    setSubmission(null);
    setScore(null);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>GuessTheDiseasePro</h1>
        <p>תרגול אנמנזה ו-ABCDE לחובשים</p>
      </header>

      {phase === 'home' && <HomeScreen onSelect={selectScenario} />}

      {phase === 'scenario' && scenario && (
        <ScenarioIntro scenario={scenario} onStart={startAssessment} />
      )}

      {phase === 'assessment' && scenario && (
        <AssessmentScreen
          scenario={scenario}
          startTime={startTime}
          asked={asked}
          setAsked={setAsked}
          messages={messages}
          setMessages={setMessages}
          onFinish={finishAssessment}
        />
      )}

      {phase === 'results' && scenario && score && (
        <ResultsScreen
          score={score}
          scenario={scenario}
          onRestart={restart}
          onHome={goHome}
        />
      )}
    </div>
  );
}
