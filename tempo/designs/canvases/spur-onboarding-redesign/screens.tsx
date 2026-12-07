import { createContext, useContext, useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import {
  ArrowUp,
  Bot,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronsUpDown,
  Copy,
  CornerDownLeft,
  Gift,
  Headset,
  Info,
  MessageCircle,
  MessagesSquare,
  Package,
  ShieldCheck,
  ShoppingBag,
  TriangleAlert,
  X,
} from "lucide-react";
import { asset, ConnectHeader, Done, FacebookGlyph, Mark, Phone, Primary, Radio, Shell, SpurLogo, TextField, type Size } from "./spur";

/* ------------------------------------------------------------------ */
/* Flow: one connected prototype. Every storyboard is this flow,       */
/* opened at a different step, so state survives Back and Next.        */
/* ------------------------------------------------------------------ */

export type Step = "agent" | "number" | "meta" | "access" | "resume" | "live";
type Topic = "sell" | "delivery" | "returns";
type Message = { id: number; text: string; topic: Topic | null };

const BACK: Partial<Record<Step, Step>> = { number: "agent", meta: "number", access: "meta", resume: "meta" };

const LABEL: Record<Step, string> = {
  agent: "Step 2 of 3: Set up your agent",
  number: "Step 3 of 3: Connect WhatsApp",
  meta: "Step 3 of 3: Connect WhatsApp",
  access: "Step 3 of 3: Connect WhatsApp",
  resume: "Step 3 of 3: Connect WhatsApp",
  live: "All done",
};

const ORDER: Step[] = ["agent", "number", "meta", "access", "resume", "live"];

function useFlow(start: Step, empty: boolean, help: boolean) {
  const [step, setStep] = useState<Step>(start);
  const [motion, setMotion] = useState("");
  const [helpOpen, setHelp] = useState(help);
  const [answers, setAnswers] = useState<Record<Topic, string>>(
    empty
      ? { sell: "", delivery: "", returns: "" }
      : {
          sell: "Handmade journals and notebooks",
          delivery: "Across India in 3–5 days, free above ₹999",
          returns: "7-day easy returns",
        },
  );
  const [chat, setChat] = useState<Message[]>(
    empty
      ? []
      : [
          { id: 1, text: "Do you deliver to Pune?", topic: "delivery" },
          { id: 2, text: "Can I return it?", topic: "returns" },
        ],
  );
  const [voice, setVoice] = useState("Friendly");
  const [number, setNumber] = useState(0);
  const [biz, setBiz] = useState({
    name: "Notes From Life",
    site: "instagram.com/stories.alongtheway",
    phone: "+91 77219 90086",
  });
  const [connected, setConnected] = useState(start === "live");
  const [notice, setNotice] = useState("");
  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(""), 4000);
    return () => clearTimeout(t);
  }, [notice]);
  const [metaOpen, setMetaOpen] = useState(false);
  const [metaStep, setMetaStep] = useState(start === "resume" ? 3 : 0);

  const go = (s: Step) => {
    setMotion(ORDER.indexOf(s) < ORDER.indexOf(step) ? "s-prev" : "s-next");
    setStep(s);
  };

  return {
    step,
    motion,
    go,
    helpOpen,
    setHelp,
    answers,
    setAnswers,
    chat,
    setChat,
    voice,
    setVoice,
    number,
    setNumber,
    biz,
    setBiz,
    notice,
    setNotice,
    connected,
    setConnected,
    metaOpen,
    setMetaOpen,
    metaStep,
    setMetaStep,
  };
}

const Ctx = createContext<ReturnType<typeof useFlow> | null>(null);
const useCtx = () => useContext(Ctx)!;

export function Flow({
  start,
  empty = false,
  help = false,
  cards = false,
  size = "wide",
}: {
  start: Step;
  empty?: boolean;
  help?: boolean;
  cards?: boolean;
  size?: Size;
}) {
  const f = useFlow(start, empty, help);
  const back = BACK[f.step];
  // After a move, put keyboard and screen-reader focus on the new screen's title.
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (f.motion) body.current?.querySelector("h1")?.focus({ preventScroll: true });
  }, [f.step]);
  return (
    <Ctx.Provider value={f}>
      <Shell
        size={size}
        step={f.step === "agent" ? 2 : f.step === "live" ? 4 : 3}
        label={LABEL[f.step]}
        onBack={f.step === "live" ? undefined : () => (back ? f.go(back) : f.setNotice("Back goes to “Add a source”, which isn't part of this prototype."))}
        onHelp={() => f.setHelp(!f.helpOpen)}
        helpOpen={f.helpOpen}
        onAccount={() => f.setNotice("The account menu isn't part of this prototype.")}
        modal={f.metaOpen}
        overlay={
          <>
            {f.helpOpen && <HelpChat autoFocus={!help || !!f.motion} />}
            {f.metaOpen && <MetaWindow />}
            <div role="status" className="pointer-events-none absolute inset-x-[16px] bottom-[28px] z-[60] flex justify-center">
              {f.notice && <span className="spur-in rounded-[6px] bg-[#111] px-[14px] py-[9px] text-white">{f.notice}</span>}
            </div>
          </>
        }
      >
        <div key={f.step} ref={body} className={`s-step ${f.motion}`}>
          {f.step === "agent" && <Agent />}
          {f.step === "number" && <NumberChoice cards={cards} />}
          {f.step === "meta" && <Ready />}
          {f.step === "access" && <Access />}
          {f.step === "resume" && <Resume />}
          {f.step === "live" && <Live />}
        </div>
      </Shell>
    </Ctx.Provider>
  );
}

/** The connect screens' column, with the phone preview (or the help chat) beside it. */
function Connect({ title, sub, tab = 0, children }: { title: ReactNode; sub: string; tab?: number; children: ReactNode }) {
  const { helpOpen, biz, answers, voice } = useCtx();
  // Preview the first thing the seller taught the agent.
  const topic = (["delivery", "returns", "sell"] as Topic[]).find((t) => answers[t].trim()) ?? "delivery";
  return (
    <div className="s-connect">
      <section className="s-col">
        <ConnectHeader title={title} sub={sub} />
        {children}
      </section>
      <aside className="s-side">
        {!helpOpen && <Phone initial={tab} store={biz.name} ask={ASK.find((x) => x.id === topic)!.q} reply={replyFor(topic, answers, voice)} />}
      </aside>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 01 · Set up your agent                                              */
/* ------------------------------------------------------------------ */

const ASK: { id: Topic; q: string; label: string; icon: typeof Package; ph: string; quick: string[]; match: RegExp }[] = [
  {
    id: "sell",
    q: "What do you sell?",
    label: "What do you sell?",
    icon: ShoppingBag,
    ph: "e.g. Handmade journals and notebooks",
    quick: [],
    match: /sell|product|have|stock|offer/i,
  },
  {
    id: "delivery",
    q: "Do you deliver to Pune?",
    label: "Where do you deliver?",
    icon: Package,
    ph: "Or type your own",
    quick: ["Across India in 3–5 days", "Within our city"],
    match: /deliver|ship|reach|arrive|courier/i,
  },
  {
    id: "returns",
    q: "Can I return it?",
    label: "Do you take returns?",
    icon: CornerDownLeft,
    ph: "Or type your own",
    quick: ["7-day easy returns", "No returns"],
    match: /return|refund|exchange/i,
  },
];

const VOICES = [
  ["Friendly", "Warm and conversational"],
  ["Professional", "Polished and composed"],
  ["Direct", "Concise and to the point"],
];

/** "We sell candles." reads the same as "Candles": drop the lead-in so replies never say "We sell we sell". */
const lower = (s: string) => {
  const t = s.replace(/^(yes,?\s+)?(we|i)\s+(sell|make|deliver|ship|offer|accept|do|take)\s+/i, "").replace(/\.$/, "");
  return /^[A-Z]{2}/.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1);
};

function replyFor(topic: Topic | null, answers: Record<Topic, string>, voice: string) {
  const v = topic ? answers[topic].trim() : "";
  if (!topic || !v) return "I don't know that yet. I'll check with the team and get back to you.";
  const friendly = voice === "Friendly";
  const direct = voice === "Direct";
  if (topic === "sell") return direct ? `${v}.` : `We sell ${lower(v)}.${friendly ? " Looking for a gift, or something for you?" : " How may I help you?"}`;
  if (topic === "delivery" && /^(yes|yep|sure)[.!]?$/i.test(v)) return direct ? "Yes." : "Yes, we do!";
  if (topic === "delivery") return direct ? `${v}.` : `${friendly ? "Good question! We" : "Certainly. We"} deliver ${lower(v)}.`;
  if (topic === "returns" && /^(yes|yep|sure)[.!]?$/i.test(v))
    return direct ? "Yes." : friendly ? "Of course! We take returns." : "Certainly. We accept returns.";
  if (/^no\b/i.test(v))
    return direct ? "No returns." : friendly ? "Sorry, we don't take returns. Happy to help you pick the right one!" : "We are unable to accept returns.";
  return direct ? `${v}.` : `${friendly ? "Of course! We" : "Certainly. We"} offer ${lower(v)}.`;
}

/** Arrow keys move through a radio group, as native radios do. */
function arrowKeys(e: KeyboardEvent<HTMLDivElement>, at: number, count: number, pick: (n: number) => void) {
  const d = /^Arrow(Down|Right)$/.test(e.key) ? 1 : /^Arrow(Up|Left)$/.test(e.key) ? -1 : 0;
  if (!d) return;
  e.preventDefault();
  const n = (at + d + count) % count;
  pick(n);
  (e.currentTarget.children[n] as HTMLElement | undefined)?.focus();
}

function Agent() {
  const { go, answers, setAnswers, voice, setVoice, connected, setNotice } = useCtx();
  const [voiceOpen, setVoiceOpen] = useState(false);
  const count = ASK.filter((x) => answers[x.id].trim()).length;

  return (
    <div className="s-agent">
      <div className="text-center">
        <h1 tabIndex={-1} className="s-title">
          Set up your agent
        </h1>
        <p className="mt-[7px] text-[var(--spur-muted)]">Answer 3 questions, then see how your agent replies.</p>
      </div>

      <div className="s-two">
        <div className="s-left">
          <Mark n={3} pad={4}>
            <div className="flex min-h-[76px] items-center gap-[12px] rounded-[8px] py-[8px] pr-[14px] border border-[#f8c9d6] bg-[#fef0f4] pl-[14px]">
              <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[6px] bg-[#e70d51] text-white">
                <Gift size={18} strokeWidth={1.8} />
              </span>
              <div>
                <div className="flex items-baseline gap-[6px]">
                  <span className="text-[22px] font-medium leading-[26px] text-[#cf0a48]">700</span>
                  <span className="text-[14px] font-semibold">free AI credits</span>
                </div>
                <div className="mt-[2px] text-[var(--spur-muted)]">Your 14-day trial starts today. Use them to test and go live.</div>
              </div>
            </div>
          </Mark>

          <Mark n={1} pad={4} className="mt-[12px]">
            <div className="rounded-[8px] border border-[var(--spur-border)] bg-white">
              <div className="flex items-start gap-[12px] border-b border-[var(--spur-divider)] px-[16px] py-[14px]">
                <Info size={15} className="mt-[2px] shrink-0 text-[var(--spur-warning)]" />
                <div className="flex-1">
                  <div className="font-medium">We found 0 posts on @stories.alongtheway</div>
                  <div className="text-[13px] leading-[18px] text-[var(--spur-muted)]">So teach your agent yourself. It takes a minute.</div>
                </div>
                <span
                  aria-live="polite"
                  className={`mt-[1px] rounded-full px-[9px] py-[2px] text-[12px] font-medium leading-[16px] ${
                    count === 3 ? "bg-[#e4efe6] text-[var(--spur-success)]" : "bg-[var(--spur-blue-soft)] text-[var(--spur-blue)]"
                  }`}
                >
                  {count === 3 ? "All saved" : `${count} of 3`}
                </span>
              </div>
              <div
                className="flex flex-col gap-[12px] px-[16px] pb-[16px] pt-[12px]"
                onKeyDown={(e) => {
                  if (e.key !== "Enter" || !(e.target instanceof HTMLInputElement)) return;
                  const inputs = Array.from(e.currentTarget.querySelectorAll("input")) as HTMLInputElement[];
                  inputs[inputs.indexOf(e.target) + 1]?.focus();
                }}
              >
                {ASK.map((x) => {
                  const filled = !!answers[x.id].trim();
                  return (
                    <TextField
                      key={x.id}
                      label={x.label}
                      icon={<x.icon size={13} />}
                      placeholder={x.ph}
                      value={answers[x.id]}
                      onChange={(v) => setAnswers({ ...answers, [x.id]: v })}
                      trailing={
                        filled ? (
                          <Check size={13} strokeWidth={2.4} className="spur-in text-[var(--spur-success)]" aria-label="Saved" />
                        ) : (
                          x.quick.map((q) => (
                            <button
                              key={q}
                              type="button"
                              onClick={(e) => {
                                e.preventDefault();
                                setAnswers({ ...answers, [x.id]: q });
                              }}
                              className="h-[24px] rounded-full border border-[var(--spur-blue-line)] bg-[var(--spur-blue-wash)] px-[9px] text-[12px] font-medium text-[var(--spur-blue)] hover:bg-[var(--spur-blue-soft)]"
                            >
                              {q}
                            </button>
                          ))
                        )
                      }
                    />
                  );
                })}
              </div>
            </div>
          </Mark>

          <div className="mt-[12px]">
            <button
              onClick={() => setVoiceOpen(!voiceOpen)}
              aria-expanded={voiceOpen}
              className="s-second flex h-[36px] w-full items-center gap-[10px] rounded-[6px] px-[4px] text-left hover:bg-[var(--spur-hover)]"
            >
              <MessagesSquare size={15} className="text-[var(--spur-muted)]" />
              <span className="flex-1 font-medium">Voice &amp; tone</span>
              <span className="text-[var(--spur-muted)]">{voice}</span>
              <ChevronDown size={14} className={`text-[var(--spur-muted)] transition-transform ${voiceOpen ? "rotate-180" : ""}`} />
            </button>
            {voiceOpen && (
              <div
                className="spur-in mt-[6px] flex flex-col gap-[6px]"
                role="radiogroup"
                aria-label="Voice and tone"
                onKeyDown={(e) =>
                  arrowKeys(
                    e,
                    VOICES.findIndex(([v]) => v === voice),
                    VOICES.length,
                    (n) => setVoice(VOICES[n][0]),
                  )
                }
              >
                {VOICES.map(([name, d]) => (
                  <button
                    key={name}
                    role="radio"
                    aria-checked={voice === name}
                    tabIndex={voice === name ? 0 : -1}
                    onClick={() => setVoice(name)}
                    className={`flex h-[40px] items-center gap-[8px] rounded-[6px] border px-[11px] text-left ${
                      voice === name ? "border-[var(--spur-blue)] bg-[var(--spur-blue-soft)]" : "border-[var(--spur-border)] bg-white hover:border-[#b9c4f3]"
                    }`}
                  >
                    <Radio on={voice === name} />
                    <span className="font-medium">{name}</span>
                    <span className="text-[var(--spur-muted)]">{d}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="s-cta">
            <Primary onClick={() => go(connected ? "live" : "number")}>{connected ? "Save answers" : "Next: connect WhatsApp"}</Primary>
            <p className="s-small mt-[14px] text-center text-[var(--spur-muted)]">
              {count === 3 ? "Saved. You can change these anytime." : "Short on time? You can finish these later."}
            </p>
          </div>
        </div>

        <div className="s-right">
          <div className="mb-[10px] flex items-center justify-end gap-[8px] pt-px">
            <span className="text-[12px] font-medium text-[var(--spur-muted)]">Agent purpose</span>
            <button
              aria-label="Agent purpose: Support"
              onClick={() => setNotice("Other purposes aren't part of this prototype.")}
              className="s-second flex h-[29px] w-[130px] items-center gap-[8px] rounded-[6px] border border-[var(--spur-border)] bg-white px-[10px] hover:border-[#b9c4f3]"
            >
              <Headset size={13} />
              <span className="flex-1 text-left">Support</span>
              <ChevronsUpDown size={12} />
            </button>
          </div>
          <LiveTest count={count} />
        </div>
      </div>
    </div>
  );
}

function LiveTest({ count }: { count: number }) {
  const { answers, voice, chat, setChat } = useCtx();
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);

  const ask = (q: string, topic: Topic | null) => {
    if (typing) return;
    setChat([...chat.slice(-1), { id: Date.now(), text: q, topic }]);
    setText("");
    setTyping(true);
    timer.current = setTimeout(() => setTyping(false), 600);
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const q = text.trim();
    if (q) ask(q, [...ASK].reverse().find((x) => x.match.test(q))?.id ?? null);
  };
  const left = ASK.filter((x) => !chat.some((m) => m.topic === x.id));

  return (
    <div className="s-panel flex min-h-[496px] flex-1 flex-col rounded-[10px] border border-[var(--spur-blue-line)] bg-[var(--spur-blue-wash)]">
      {chat.length > 0 && (
        <div className="flex h-[56px] shrink-0 items-center gap-[10px] border-b border-[var(--spur-blue-line)] px-[20px]">
          <span className="relative flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full bg-[var(--spur-blue)] text-white">
            <Bot size={16} />
            <span className="absolute -bottom-[1px] -right-[1px] h-[10px] w-[10px] rounded-full border-2 border-[var(--spur-blue-wash)] bg-[var(--spur-success)]" />
          </span>
          <span className="flex-1 font-medium">AI Agent</span>
          <span className="text-[12px] font-medium text-[var(--spur-blue)]">Live test</span>
        </div>
      )}

      {chat.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center">
          <span className="relative flex h-[64px] w-[64px] items-center justify-center rounded-full bg-[#d9e0fa]">
            <span className="flex h-[51px] w-[51px] items-center justify-center rounded-full bg-[var(--spur-blue)] text-white">
              <Bot size={23} strokeWidth={1.7} />
            </span>
            <span className="absolute bottom-[5px] right-[5px] h-[17px] w-[17px] rounded-full border-[2.5px] border-white bg-[var(--spur-success)]" />
          </span>
          <div className="mt-[14px] text-[16px] font-semibold tracking-[-0.01em]">Hi, I'm AI Agent.</div>
          <p className="mt-[5px] w-[250px] text-center text-[var(--spur-muted)]">
            {count ? "Ask me something. I'll reply the way your store would." : "I don't know your store yet. Your answers teach me what to say."}
          </p>
        </div>
      ) : (
        <div className="flex flex-1 flex-col justify-end px-[20px] pb-[24px]" role="log">
          <Mark n={2} pad={10}>
            <div className="flex flex-col gap-[18px]">
              {chat.map((m, i) => {
                const waiting = typing && i === chat.length - 1;
                const known = !!m.topic && !!answers[m.topic].trim();
                return (
                  <div key={m.id} className="spur-in flex flex-col gap-[8px]">
                    <div className="max-w-[270px] self-end rounded-[10px] rounded-br-[3px] bg-[var(--spur-blue)] px-[12px] py-[8px] text-white">{m.text}</div>
                    {waiting ? (
                      <div
                        className="flex h-[36px] items-center gap-[4px] self-start rounded-[10px] rounded-bl-[3px] border border-[var(--spur-blue-line)] bg-white px-[14px]"
                        aria-label="Agent is typing"
                      >
                        {[0, 1, 2].map((d) => (
                          <span key={d} className="spur-dot h-[5px] w-[5px] rounded-full bg-[var(--spur-muted)]" style={{ animationDelay: `${d * 0.15}s` }} />
                        ))}
                      </div>
                    ) : (
                      <>
                        <div className="max-w-[280px] min-w-0 self-start rounded-[10px] rounded-bl-[3px] border border-[var(--spur-blue-line)] bg-white px-[12px] py-[9px]">
                          {replyFor(m.topic, answers, voice)}
                        </div>
                        <div className="flex items-center gap-[6px] text-[12px] leading-[16px] text-[var(--spur-muted)]">
                          {known ? (
                            <>
                              <Check size={12} strokeWidth={2.4} className="text-[var(--spur-success)]" /> From your answer
                            </>
                          ) : (
                            <>
                              <Info size={12} className="text-[var(--spur-warning)]" />{" "}
                              {m.topic ? "Add this answer to teach me" : "You can teach me this later"}
                            </>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </Mark>
        </div>
      )}

      {left.length > 0 && (
        <div className="px-[20px]">
          <div className="mb-[7px] text-[12px] font-medium text-[var(--spur-blue)]">Try asking</div>
          <div className="flex flex-col gap-[6px]">
            {left.map((x) => (
              <button
                key={x.id}
                onClick={() => ask(x.q, x.id)}
                className="flex h-[51px] items-center gap-[12px] rounded-[6px] border border-[var(--spur-blue-line)] bg-white px-[11px] text-left hover:border-[var(--spur-blue)]"
              >
                <span className="flex h-[29px] w-[29px] items-center justify-center rounded-[6px] bg-[var(--spur-blue-soft)] text-[var(--spur-blue)]">
                  <x.icon size={14} />
                </span>
                <span className="flex-1">{x.q}</span>
                <ChevronRight size={14} className="text-[var(--spur-muted)]" />
              </button>
            ))}
          </div>
        </div>
      )}
      <Composer value={text} onChange={setText} onSubmit={submit} placeholder="Ask anything a customer would…" className="mx-[14px] mb-[14px] mt-[18px]" />
    </div>
  );
}

function Composer({
  value,
  onChange,
  onSubmit,
  placeholder,
  className,
  autoFocus,
}: {
  value: string;
  onChange: (v: string) => void;
  onSubmit: (e: FormEvent) => void;
  placeholder: string;
  className: string;
  autoFocus?: boolean;
}) {
  return (
    <form
      onSubmit={onSubmit}
      className={`flex min-h-[45px] shrink-0 items-center rounded-[8px] border border-[var(--spur-blue-line)] bg-white pl-[16px] pr-[6px] focus-within:border-[var(--spur-blue)] ${className}`}
    >
      <input
        aria-label={placeholder}
        autoFocus={autoFocus}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-[var(--spur-muted)]"
      />
      <button
        type="submit"
        aria-label="Send"
        disabled={!value.trim()}
        className="s-tap flex h-[31px] w-[31px] items-center justify-center rounded-[6px] bg-[var(--spur-blue)] text-white disabled:bg-[#7f97f1]"
      >
        <ArrowUp size={14} />
      </button>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* 02 · Is this number on WhatsApp?                                    */
/* ------------------------------------------------------------------ */

const NUMBERS = [
  {
    title: "No, it's a new number",
    text: "A SIM that has never had WhatsApp on it.",
    tag: "Fastest, about 3 minutes",
    next: "Next, Meta sends a code to this SIM by SMS or call.",
    ready: "Keep this phone close. Meta will send it a code.",
    art: asset.sim,
    w: 96,
    h: 78,
  },
  {
    title: "Yes, in the WhatsApp app",
    text: "Regular or Business, on someone's phone.",
    tag: "",
    next: "Business app: keep replying from it. Regular: switch to Business first, chats included.",
    ready: "Keep this phone close, with the WhatsApp Business app open.",
    art: asset.app,
    w: 130,
    h: 88,
  },
  {
    title: "Yes, with another company",
    text: "Like Wati or Interakt. We'll guide you to move it.",
    tag: "",
    next: "You'll turn off one setting there, then your number moves to Spur.",
    ready: "First, turn off two-step verification with your current company.",
    art: asset.move,
    w: 184,
    h: 48,
  },
];

const ring = (on: boolean) => ({
  boxShadow: on ? "inset 0 0 0 1.5px var(--spur-blue), 0 0 0 3px var(--spur-blue-soft)" : "inset 0 0 0 1px var(--spur-border)",
});

function NumberChoice({ cards }: { cards: boolean }) {
  const { go, number, setNumber } = useCtx();

  return (
    <Connect
      title={
        <Mark inline n={4} className="mx-auto w-fit">
          <span className="block px-[28px]">Is this number on WhatsApp right now?</span>
        </Mark>
      }
      sub="Pick one. We'll set up the rest."
    >
      <Mark n={5}>
        <div
          role="radiogroup"
          aria-label="Is this number on WhatsApp right now?"
          onKeyDown={(e) => arrowKeys(e, number, 3, setNumber)}
          className={cards ? "grid grid-cols-3 gap-[12px]" : "flex flex-col gap-[10px]"}
        >
          {NUMBERS.map((o, i) => {
            const on = number === i;
            const shared = { role: "radio", "aria-checked": on, tabIndex: on ? 0 : -1, onClick: () => setNumber(i), style: ring(on) } as const;
            return cards ? (
              <button key={o.title} {...shared} className="relative flex h-[290px] flex-col overflow-hidden rounded-[8px] bg-white p-[2px] text-left">
                <span className="flex h-[104px] w-full items-center justify-center rounded-t-[7px] border-b border-[var(--spur-divider)] bg-[var(--spur-fill)]">
                  <img src={o.art} alt="" style={{ width: o.w, height: o.h }} />
                </span>
                <span className="absolute right-[12px] top-[12px]">
                  <Tick on={on} />
                </span>
                <span className="flex w-full flex-1 flex-col p-[15px]">
                  <span className="text-[14px] font-semibold leading-[18px]">{o.title}</span>
                  <span className="mt-[6px] text-[13px] leading-[18px] text-[var(--spur-muted)]">{o.text}</span>
                  <span className={`mt-auto text-[12px] leading-[16px] ${o.tag ? "font-medium text-[var(--spur-blue)]" : "text-[var(--spur-muted)]"}`}>
                    {o.tag || o.next}
                  </span>
                </span>
              </button>
            ) : (
              <button key={o.title} {...shared} className="flex items-stretch overflow-hidden rounded-[8px] bg-white p-[2px] text-left hover:bg-[#fafbff]">
                <span className="s-art flex w-[156px] shrink-0 items-center justify-center rounded-l-[7px] border-r border-[var(--spur-divider)] bg-[var(--spur-fill)]">
                  <img src={o.art} alt="" style={{ width: o.w * 0.74, height: o.h * 0.74 }} />
                </span>
                <span className="flex min-h-[82px] flex-1 flex-col justify-center py-[14px] pl-[18px]">
                  <span className="flex flex-wrap items-center gap-x-[8px] gap-y-[2px]">
                    <span className="text-[14px] font-semibold leading-[20px]">{o.title}</span>
                    {o.tag && (
                      <span className="rounded-[4px] bg-[var(--spur-blue-soft)] px-[7px] text-[12px] font-medium leading-[19px] text-[var(--spur-blue)]">
                        {o.tag}
                      </span>
                    )}
                  </span>
                  <span className="mt-[2px] text-[var(--spur-muted)]">{o.text}</span>
                  {/* Exactly one option is open at a time, so the list never changes height. */}
                  {on && (
                    <span className="s-small spur-in mt-[8px] flex min-h-[18px] gap-[6px] text-[13px] text-[var(--spur-blue)]">
                      <Info size={13} className="mt-[3px] shrink-0" /> {o.next}
                    </span>
                  )}
                </span>
                <span className="flex w-[54px] shrink-0 items-center justify-center">
                  <Tick on={on} />
                </span>
              </button>
            );
          })}
        </div>
      </Mark>

      <div className="s-cta">
        <Primary onClick={() => go("meta")}>Continue</Primary>
        <p className="mt-[16px] flex items-center justify-center gap-[8px] text-[var(--spur-muted)]">
          <Gift size={14} className="text-[var(--spur-danger)]" />{" "}
          <span>
            Connect now and get <span className="font-medium text-[#111]">₹100 in free credits</span>
          </span>
        </p>
      </div>
    </Connect>
  );
}

function Tick({ on }: { on: boolean }) {
  return on ? (
    <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[var(--spur-blue)] text-white">
      <Check size={11} strokeWidth={3} />
    </span>
  ) : (
    <span className="block h-[18px] w-[18px] rounded-full border border-[#c9cad2] bg-white" />
  );
}

/* ------------------------------------------------------------------ */
/* 03 · Almost there                                                   */
/* ------------------------------------------------------------------ */

const LOGIN: [string, string][] = [
  ["Log in", "Use your page's Facebook account"],
  ["Pick business", "Or create one there"],
];

/** Meta's steps depend on the number: new, already in the Business app, or moving from another company. */
const META: [string, string][][] = [
  [...LOGIN, ["Create account", "Choose “Create new”"], ["Add phone number", "Then type the code Meta sends"]],
  [...LOGIN, ["Connect your app", "Choose your existing account"], ["Confirm on phone", "Type the code or scan the QR"]],
  [...LOGIN, ["Create account", "Choose “Create new”"], ["Move your number", "Then type the code Meta sends"]],
];

/** Meta's four steps: the same strip before its window opens (03) and after it closes (04). */
function MetaSteps({ at, hints }: { at?: number; hints?: boolean }) {
  const { number } = useCtx();
  return (
    <ol className="s-steps overflow-hidden rounded-[6px] border border-[var(--spur-border)] bg-white">
      {META[number].map(([title, hint], i) => {
        const now = i === at;
        const done = at !== undefined && i < at;
        return (
          <li key={title} aria-current={now ? "step" : undefined} className={`p-[13px] ${now ? "bg-[var(--spur-blue-soft)]" : ""}`}>
            <div className={`flex items-center gap-[8px] whitespace-nowrap ${done ? "text-[var(--spur-muted)]" : "font-medium"}`}>
              {done ? (
                <Check size={18} strokeWidth={2} className="p-[2px] text-[var(--spur-success)]" aria-label="Done" />
              ) : (
                <span
                  className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${now ? "bg-[var(--spur-blue)] text-white" : "bg-[#dedfe4] text-[var(--spur-ink-soft)]"}`}
                >
                  {i + 1}
                </span>
              )}
              {title}
            </div>
            {hints && <div className="s-hint s-small mt-[6px] text-[13px] leading-[18px] text-[var(--spur-muted)]">{hint}</div>}
          </li>
        );
      })}
    </ol>
  );
}

/** The two saved details, shared by 03 and 04. Edit opens the fields in place. */
function Details() {
  const { biz, setBiz, number } = useCtx();
  return (
    <div className="rounded-[8px] border border-[var(--spur-border)] bg-white">
      <Detail
        title="Your business"
        value={`${biz.name}${biz.site.trim() ? ` · ${biz.site}` : ""}`}
        draft={biz}
        check={(d) => (d.name.trim() ? "" : "Add your business name")}
        onSave={setBiz}
      >
        {(d, set, error) => (
          <div className="s-fields grid grid-cols-2 gap-[14px]">
            <TextField focus label="Business name" error={error} value={d.name} onChange={(name) => set({ ...d, name })} />
            <TextField label="Website" optional value={d.site} onChange={(site) => set({ ...d, site })} hint="No website? Your Instagram works." />
          </div>
        )}
      </Detail>
      <div className="h-px bg-[var(--spur-divider)]" />
      <Detail
        title="Your number"
        value={biz.phone}
        note={NUMBERS[number].ready}
        draft={biz}
        check={(d) => (d.phone.replace(/\D/g, "").length >= 10 ? "" : "Enter the full number, with country code")}
        onSave={setBiz}
      >
        {(d, set, error) => <TextField focus type="tel" label="WhatsApp number" error={error} value={d.phone} onChange={(phone) => set({ ...d, phone })} />}
      </Detail>
    </div>
  );
}

type Biz = { name: string; site: string; phone: string };

/** Edits are a draft until saved: Enter saves, Escape cancels, and a mistake is never saved. */
function Detail({
  title,
  value,
  note,
  draft,
  check,
  onSave,
  children,
}: {
  title: string;
  value: string;
  note?: string;
  draft: Biz;
  check: (d: Biz) => string;
  onSave: (d: Biz) => void;
  children: (d: Biz, set: (d: Biz) => void, error: string) => ReactNode;
}) {
  const [d, setD] = useState<Biz | null>(null);
  const [tried, setTried] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const close = () => {
    setD(null);
    setTried(false);
    button.current?.focus({ preventScroll: true });
  };
  const toggle = () => {
    if (!d) return setD(draft);
    if (check(d)) return setTried(true);
    onSave(d);
    close();
  };
  return (
    <form
      className="px-[16px]"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        toggle();
      }}
      onKeyDown={(e) => e.key === "Escape" && d && close()}
    >
      <div className="s-detail flex min-h-[66px] items-center py-[8px] gap-[12px]">
        <Done />
        <div className="min-w-0 flex-1">
          <div className="font-medium leading-[18px]">{title}</div>
          <div className="s-small text-[13px] leading-[18px] text-[var(--spur-muted)]">
            {value}
            {note && <span> · {note}</span>}
          </div>
        </div>
        {d && (
          <button
            type="button"
            onClick={close}
            className="s-edit h-[32px] rounded-[6px] px-[10px] font-medium text-[var(--spur-muted)] hover:bg-[var(--spur-hover)]"
          >
            Cancel
          </button>
        )}
        <button
          ref={button}
          type="submit"
          aria-label={`${d ? "Save" : "Edit"} ${title.toLowerCase()}`}
          className="s-edit -mr-[10px] shrink-0 h-[32px] rounded-[6px] px-[10px] text-[13px] font-medium text-[var(--spur-blue)] hover:bg-[var(--spur-blue-wash)]"
        >
          {d ? "Save" : "Edit"}
        </button>
      </div>
      {d && <div className="spur-in pb-[16px] pl-[34px]">{children(d, setD, tried ? check(d) : "")}</div>}
    </form>
  );
}

/** Every way into Meta's window: shows it's opening, so the click never feels ignored. */
function MetaButton({ children, className = "", quiet }: { children: ReactNode; className?: string; quiet?: string }) {
  const { setMetaOpen } = useCtx();
  const [opening, setOpening] = useState(false);
  useEffect(() => {
    if (!opening) return;
    const t = setTimeout(() => {
      setOpening(false);
      setMetaOpen(true);
    }, 450);
    return () => clearTimeout(t);
  }, [opening]);
  const label = opening ? "Opening Meta…" : children;
  const open = () => setOpening(true);
  return quiet ? (
    <button onClick={open} aria-busy={opening} className={quiet}>
      {label}
    </button>
  ) : (
    <Primary tone="facebook" className={`w-full ${className}`} onClick={open}>
      <FacebookGlyph /> <span aria-live="polite">{label}</span>
    </Primary>
  );
}

function Ready() {
  const { number } = useCtx();
  return (
    <Connect tab={1} title="Almost there" sub="Your details are filled in. Just log in to Meta, about 3 minutes.">
      <Details />

      <Mark n={6} className="mt-[24px]">
        <h2 className="mb-[10px] font-semibold">What you'll do in Meta's window</h2>
        <MetaSteps hints />
        <Mark n={7} pad={1} className="mt-[8px] w-fit">
          <p className="s-small flex gap-[8px] py-[5px] pr-[30px] text-[13px] text-[var(--spur-muted)]">
            <ShieldCheck size={14} className="mt-[2px] shrink-0" /> If Meta can't connect you, we'll tell you exactly what to fix.
          </p>
        </Mark>
      </Mark>

      <div className="s-cta">
        <Mark n={8} className="mx-auto max-w-[402px]">
          <MetaButton>Continue with Facebook</MetaButton>
        </Mark>
        <p className="s-small mt-[12px] text-center text-[13px] text-[var(--spur-muted)]">
          Opens in a new window. {number === 2 ? "Your current WhatsApp account needs a payment method on file." : "No payment needed."}
        </p>
      </div>
    </Connect>
  );
}

function Access() {
  const { biz } = useCtx();
  const [copied, setCopied] = useState<"" | "yes" | "failed">("");
  const text = useRef<HTMLQuoteElement>(null);
  const msg = `Hi! I'm connecting our WhatsApp to Spur. Please give me full access to ${biz.name} in Meta Business settings, under People.`;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(msg);
      setCopied("yes");
    } catch {
      // Copying was blocked: select the message so Ctrl/Cmd+C works.
      if (text.current) getSelection()?.selectAllChildren(text.current);
      setCopied("failed");
    }
  };
  return (
    <Connect tab={1} title="Ask for full access" sub="It's the only thing missing. Everything else is saved.">
      <div className="rounded-[8px] border border-[var(--spur-border)] bg-[var(--spur-notice)] p-[16px]">
        <div className="flex gap-[10px]">
          <TriangleAlert size={15} className="mt-[2px] shrink-0 text-[var(--spur-warning)]" />
          <div>
            <h2 className="font-semibold">You have partial access to {biz.name}</h2>
            <p className="mt-[4px] text-[var(--spur-ink-soft)]">Only someone with full access can connect a number. Send this to whoever manages your page:</p>
          </div>
        </div>
        <blockquote ref={text} className="mt-[14px] rounded-[6px] border border-[var(--spur-border)] bg-white p-[14px]">
          {msg}
        </blockquote>
      </div>
      <div className="s-cta">
        <div className="mx-auto flex max-w-[402px] flex-col gap-[10px]">
          {/* The buttons stay put, so a double-click on Copy can't open Meta. */}
          <Primary onClick={copy}>
            {copied === "yes" ? <Check size={13} /> : <Copy size={13} />}
            <span aria-live="polite">{copied === "yes" ? "Message copied" : copied === "failed" ? "Selected. Now press copy" : "Copy message"}</span>
          </Primary>
          <MetaButton quiet="s-primary s-second flex h-[35px] w-full items-center justify-center gap-[6px] rounded-[4px] border border-[var(--spur-border)] bg-white font-medium hover:bg-[var(--spur-hover)]">
            I have access, try again
          </MetaButton>
        </div>
        <HelpLink />
      </div>
    </Connect>
  );
}

/* ------------------------------------------------------------------ */
/* 04 · Pick up where you left off                                     */
/* ------------------------------------------------------------------ */

function Resume() {
  const { metaStep, number, biz, go } = useCtx();
  const left = META[number].length - metaStep;
  return (
    <Connect tab={2} title="Pick up where you left off" sub="Your details are saved. Nothing to fill in again.">
      <Mark n={9}>
        <div className="rounded-[8px] border border-[var(--spur-border)] bg-[var(--spur-notice)] p-[16px]">
          <div className="mb-[14px] flex gap-[10px]">
            <Info size={15} className="mt-[2px] shrink-0 text-[var(--spur-muted)]" />
            <div>
              <h2 className="font-semibold">Meta's window closed at “{META[number][metaStep][0]}”</h2>
              <p className="mt-[4px] text-[var(--spur-ink-soft)]">
                {left === 1 ? "Just 1 step left." : `${left} steps left.`} We've saved your details, so getting back is quick.
              </p>
            </div>
          </div>
          <MetaSteps at={metaStep} />
        </div>
      </Mark>
      <p className="s-small mt-[12px] flex flex-wrap items-center justify-center gap-x-[6px] text-[13px] text-[var(--spur-muted)]">
        <Check size={13} strokeWidth={2.4} className="text-[var(--spur-success)]" /> {biz.name} · {biz.phone}
        <button
          onClick={() => go("meta")}
          className="s-edit h-[28px] rounded-[6px] px-[8px] font-medium text-[var(--spur-blue)] hover:bg-[var(--spur-blue-wash)]"
        >
          Edit
        </button>
      </p>
      <div className="s-cta">
        <MetaButton className="mx-auto w-full max-w-[402px]">Resume in Meta</MetaButton>
        <HelpLink />
      </div>
    </Connect>
  );
}

function HelpLink() {
  const { setHelp } = useCtx();
  return (
    <Mark n={11} className="mx-auto mt-[10px] w-fit" pad={1}>
      <button
        onClick={() => setHelp(true)}
        className="s-second flex h-[32px] items-center gap-[6px] rounded-[6px] px-[26px] text-[var(--spur-muted)] hover:bg-[var(--spur-hover)]"
      >
        <MessageCircle size={14} /> Stuck? <span className="font-medium text-[var(--spur-blue)]">Chat with us</span>
      </button>
    </Mark>
  );
}

/* ------------------------------------------------------------------ */
/* Live                                                                */
/* ------------------------------------------------------------------ */

function Live() {
  const { biz, answers, voice, go } = useCtx();
  const [ended, setEnded] = useState(false);
  const known = ASK.filter((x) => answers[x.id].trim());
  const first = known.find((x) => x.id === "delivery") ?? known[0];
  const rows: [string, string, boolean][] = [
    ["WhatsApp connected", biz.phone, true],
    known.length
      ? ["AI agent is answering", `Trained on your ${known.length} ${known.length === 1 ? "answer" : "answers"}`, true]
      : ["Your agent doesn't know your store yet", "It will pass every question to you until you teach it.", false],
    ["Free credits added", "700 AI credits and ₹100 for messages", true],
  ];
  return (
    <Connect
      tab={2}
      title="You're live on WhatsApp"
      sub={known.length ? "Customers can message you now. Your agent replies first." : "Customers can message you now."}
    >
      <div className="rounded-[8px] border border-[var(--spur-border)] bg-white">
        {rows.map(([t, d, ok], i) => (
          <div key={t} className={`flex min-h-[66px] items-center gap-[12px] px-[16px] py-[8px] ${i ? "border-t border-[var(--spur-divider)]" : ""}`}>
            {ok ? <Done /> : <Info size={22} strokeWidth={1.6} className="shrink-0 text-[var(--spur-warning)]" />}
            <div className="flex-1">
              <div className="font-medium">{t}</div>
              <div className="text-[13px] leading-[18px] text-[var(--spur-muted)]">{d}</div>
            </div>
            {!ok && (
              <button
                onClick={() => go("agent")}
                className="s-edit -mr-[10px] shrink-0 h-[32px] rounded-[6px] px-[10px] font-medium text-[var(--spur-blue)] hover:bg-[var(--spur-blue-wash)]"
              >
                Teach it now
              </button>
            )}
          </div>
        ))}
      </div>
      {first && (
        <div className="mt-[16px] flex gap-[10px] rounded-[8px] border border-[var(--spur-blue-line)] bg-[var(--spur-blue-wash)] p-[16px]">
          <MessageCircle size={15} className="mt-[2px] shrink-0 text-[var(--spur-blue)]" />
          <div className="flex-1">
            <div className="font-semibold">See it work</div>
            <p className="mt-[3px] text-[var(--spur-ink-soft)]">
              Message {biz.phone} from another phone and ask “{first.q}”
            </p>
            {/* Small screens have no phone preview, so the reply shows here. */}
            <div className="s-only mt-[12px] flex-col gap-[6px]">
              <span className="self-end rounded-[10px] rounded-br-[3px] bg-[var(--spur-blue)] px-[12px] py-[8px] text-white">{first.q}</span>
              <span className="self-start rounded-[10px] rounded-bl-[3px] border border-[var(--spur-blue-line)] bg-white px-[12px] py-[8px]">
                {replyFor(first.id, answers, voice)}
              </span>
            </div>
          </div>
        </div>
      )}
      <div className="s-cta">
        <Primary onClick={() => setEnded(true)}>Go to my inbox</Primary>
        {ended && (
          <p className="s-small spur-in mt-[12px] text-center text-[var(--spur-muted)]" role="status">
            That's the end of the prototype.{" "}
            <button onClick={() => go("agent")} className="font-medium text-[var(--spur-blue)]">
              Start again
            </button>
          </p>
        )}
      </div>
    </Connect>
  );
}

/* ------------------------------------------------------------------ */
/* Meta's window (stand-in) and the one help chat                      */
/* ------------------------------------------------------------------ */

function MetaWindow() {
  const { metaStep, setMetaStep, setMetaOpen, setConnected, go, biz, number } = useCtx();
  const close = (to: Step) => {
    setMetaOpen(false);
    go(to);
  };
  const title = META[number][metaStep][0];
  const choice = [
    "Continue as Jagdish Moundekar",
    biz.name,
    number === 1 ? "Existing WhatsApp Business account" : "Create new WhatsApp Business account",
    biz.phone,
  ][metaStep];
  const cta = metaStep < 3 ? "Continue" : "Verify and finish";
  const dialog = useRef<HTMLDivElement>(null);
  useEffect(() => dialog.current?.focus({ preventScroll: true }), []);
  return (
    <div className="s-scrim absolute inset-0 z-40 flex bg-black/45" onKeyDown={(e) => e.key === "Escape" && close("resume")}>
      <div
        ref={dialog}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label="Meta's window, stand-in"
        className="s-window spur-in overflow-hidden outline-none bg-white shadow-[0_24px_64px_rgba(10,16,40,.28)]"
      >
        <div className="flex h-[44px] items-center border-b border-[var(--spur-divider)] bg-[var(--spur-fill)] pl-[16px] pr-[8px]">
          <span className="flex-1 text-[12px] text-[var(--spur-muted)]">Stand-in for Meta's window</span>
          <button
            aria-label="Close Meta's window"
            onClick={() => close("resume")}
            className="s-tap flex h-[32px] w-[32px] items-center justify-center rounded-[6px] hover:bg-[var(--spur-divider)]"
          >
            <X size={15} />
          </button>
        </div>
        <div className="p-[24px]">
          <div className="text-[12px] text-[var(--spur-muted)]">Step {metaStep + 1} of 4</div>
          <h2 className="mt-[4px] text-[18px] font-semibold leading-[25px] tracking-[-0.01em]">{title}</h2>
          <div className="mt-[16px] flex h-[54px] items-center gap-[12px] rounded-[6px] border border-[var(--spur-facebook)] bg-[#f0f6ff] px-[14px]">
            <Radio on />
            <span className="font-medium">{choice}</span>
          </div>
          <Primary
            tone="facebook"
            className="mt-[20px] w-full"
            onClick={() => {
              if (metaStep < 3) return setMetaStep(metaStep + 1);
              setMetaStep(0);
              setConnected(true);
              close("live");
            }}
          >
            {cta}
          </Primary>
          <div className="mt-[8px] h-[32px] text-center">
            {metaStep === 1 && (
              <button
                onClick={() => close("access")}
                className="s-tap h-[32px] rounded-[6px] px-[10px] text-[12px] text-[var(--spur-muted)] hover:bg-[var(--spur-hover)]"
              >
                I don't have full access
              </button>
            )}
            {metaStep === 0 && (
              <span className="text-[12px] leading-[32px] text-[var(--spur-muted)]">In the real flow: no window? Allow pop-ups and try again.</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const HELP: Record<Step, { hello: string; quick: [string, string][] }> = {
  agent: {
    hello: "Hi Jagdish! Need a hand teaching your agent?",
    quick: [["What should I write?", "One short line each is plenty. Write it the way you'd tell a customer."]],
  },
  number: {
    hello: "Hi Jagdish! Not sure which one to pick?",
    quick: [["Help me choose", "Does anyone reply to customers from a phone with this number? If yes, pick the WhatsApp app."]],
  },
  meta: {
    hello: "Hi Jagdish! Want us to stay with you while you log in to Meta?",
    quick: [["Yes, stay with me", "Great. Press Continue with Facebook. We'll be right here."]],
  },
  access: {
    hello: "Hi Jagdish! Not sure who manages your page?",
    quick: [["How do I find out?", "Open your Facebook page, go to Settings, then Page access. Ask anyone listed with full control."]],
  },
  resume: {
    hello: "",
    quick: [
      ["Guide me step by step", "Sure. Press Resume in Meta and keep this chat open. We'll take it one step at a time."],
      ["Call me", "Happy to. We'll call you in a few minutes."],
    ],
  },
  live: { hello: "Hi Jagdish! Congratulations, you're live. Anything we can help with?", quick: [] },
};

function HelpChat({ autoFocus }: { autoFocus: boolean }) {
  const flow = useCtx();
  const { step, setHelp, number } = flow;
  // The greeting stays about where the chat was opened, even as the seller moves on.
  const [{ step: from, metaStep }] = useState({ step: flow.step, metaStep: flow.metaStep });
  const [log, setLog] = useState<[string, string][]>([]);
  const [text, setText] = useState("");
  const h = HELP[from];
  const hello = from === "resume" ? `Hi Jagdish! We can see Meta's window closed at “${META[number][metaStep][0]}”. Want us to walk you through it?` : h.hello;

  const panel = (
    <div
      role="complementary"
      aria-label="Chat with Spur support"
      className="spur-in flex h-full flex-col overflow-hidden rounded-[10px] border border-[var(--spur-border)] bg-white shadow-[0_8px_28px_rgba(16,24,64,.09)]"
    >
      <div className="flex h-[62px] shrink-0 items-center gap-[12px] border-b border-[var(--spur-blue-line)] bg-[var(--spur-blue-wash)] px-[14px]">
        <span className="flex h-[34px] w-[34px] items-center justify-center rounded-[6px] bg-[var(--spur-blue)]">
          <SpurLogo size={19} color="#fff" />
        </span>
        <div className="flex-1">
          <div className="font-semibold leading-[17px]">Spur support</div>
          <div className="flex items-center gap-[6px] text-[12px] leading-[16px] text-[var(--spur-muted)]">
            <span className="h-[7px] w-[7px] rounded-full bg-[var(--spur-success)]" /> Online, replies in about 2 min
          </div>
        </div>
        <button
          aria-label="Close chat"
          onClick={() => setHelp(false)}
          className="s-tap flex h-[32px] w-[32px] items-center justify-center rounded-[6px] text-[var(--spur-muted)] hover:bg-[var(--spur-blue-soft)]"
        >
          <X size={16} />
        </button>
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-[10px] overflow-y-auto p-[14px]" aria-live="polite">
        <div className="text-center text-[12px] leading-[16px] text-[var(--spur-muted)]">Our team can see which step you're on</div>
        <div className="max-w-[270px] self-start rounded-[10px] rounded-bl-[3px] bg-[var(--spur-notice)] px-[12px] py-[9px]">{hello}</div>
        {log.map(([q, a], i) => (
          <div key={i} className="spur-in flex flex-col gap-[10px]">
            <div className="max-w-[270px] self-end rounded-[10px] rounded-br-[3px] bg-[var(--spur-blue)] px-[12px] py-[8px] text-white">{q}</div>
            <div className="max-w-[270px] self-start rounded-[10px] rounded-bl-[3px] bg-[var(--spur-notice)] px-[12px] py-[9px]">{a}</div>
          </div>
        ))}
        {log.length === 0 && h.quick.length > 0 && (
          <div className="flex gap-[8px]">
            {h.quick.map((q) => (
              <button
                key={q[0]}
                onClick={() => setLog([q])}
                className="s-tap h-[32px] rounded-[6px] border border-[var(--spur-blue)] px-[11px] text-[12px] font-medium text-[var(--spur-blue)] hover:bg-[var(--spur-blue-wash)]"
              >
                {q[0]}
              </button>
            ))}
          </div>
        )}
      </div>
      <Composer
        value={text}
        onChange={setText}
        autoFocus={autoFocus}
        placeholder="Type a message…"
        className="m-[12px]"
        onSubmit={(e) => {
          e.preventDefault();
          if (!text.trim()) return;
          setLog([...log, [text.trim(), "Thanks! A teammate will reply right here in about 2 minutes."]]);
          setText("");
        }}
      />
    </div>
  );
  // Takes the phone preview's place; a full sheet on phones.
  return (
    <div className={`s-help ${step === "agent" ? "is-agent" : ""} ${flow.metaOpen ? "is-beside" : ""}`} onKeyDown={(e) => e.key === "Escape" && setHelp(false)}>
      {step === "resume" ? (
        <Mark n={10} className="h-full">
          {panel}
        </Mark>
      ) : (
        panel
      )}
    </div>
  );
}
