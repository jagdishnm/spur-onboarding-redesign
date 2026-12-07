import { useState } from "react";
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
import {
  asset,
  ConnectHeader,
  Done,
  FacebookGlyph,
  Mark,
  MetaExpert,
  Phone,
  Primary,
  Radio,
  Shell,
  SpurLogo,
  TextField,
} from "./spur";

/* ------------------------------------------------------------------ */
/* 01 · Set up your agent                                              */
/* ------------------------------------------------------------------ */

type Topic = "sell" | "delivery" | "returns";

const ASK: { id: Topic; q: string; label: string; icon: typeof Package; ph: string }[] = [
  { id: "sell", q: "What do you sell?", label: "What do you sell?", icon: ShoppingBag, ph: "e.g. Handmade journals and notebooks" },
  { id: "delivery", q: "Do you deliver to Pune?", label: "Where do you deliver, and how fast?", icon: Package, ph: "e.g. Across India in 3–5 days" },
  { id: "returns", q: "Can I return it?", label: "Can customers return things?", icon: CornerDownLeft, ph: "e.g. 7-day easy returns" },
];

const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1).replace(/\.$/, "");

const VOICES = [
  ["Friendly", "Warm and conversational"],
  ["Professional", "Polished and composed"],
  ["Direct", "Concise and to the point"],
  ["Custom", "Describe it in your own words"],
];

export function AgentScreen({ empty = false }: { empty?: boolean }) {
  const [a, setA] = useState<Record<Topic, string>>(
    empty
      ? { sell: "", delivery: "", returns: "" }
      : {
          sell: "Handmade journals and notebooks",
          delivery: "Across India in 3–5 days, free above ₹999",
          returns: "7-day easy returns",
        },
  );
  const [asked, setAsked] = useState<Topic[]>(empty ? [] : ["delivery", "returns"]);
  const [voice, setVoice] = useState("Friendly");
  const [voiceOpen, setVoiceOpen] = useState(false);
  const count = ASK.filter((x) => a[x.id].trim()).length;

  const reply = (t: Topic) => {
    const v = a[t].trim();
    if (!v) return "I don't know that yet. Let me check with the team and get back to you.";
    if (t === "sell") return `We sell ${lower(v)}. Looking for a gift, or something for you?`;
    if (t === "delivery") return `Yes! We deliver ${lower(v)}.`;
    return `Of course! We offer ${lower(v)}.`;
  };

  return (
    <Shell step={2}>
      <div className="absolute left-[702px] top-[88px] w-[600px] text-center">
        <h1 className="text-[18px] font-semibold leading-[25px] tracking-[-0.01em]">Set up your agent</h1>
        <p className="mt-[7px] text-[#66676e]">
          Tell it the basics about your store.
          <br />
          Your chat answers again after every change.
        </p>
      </div>

      <div className="absolute left-[573px] top-[177px] w-[474px]">
        <Mark n={3} pad={4}>
          <div className="flex h-[76px] items-center gap-[13px] rounded-[8px] border border-[#f8c9d6] bg-[#fef0f4] pl-[14px]">
            <span className="flex h-[40px] w-[40px] items-center justify-center rounded-[5px] bg-[#e70d51] text-white">
              <Gift size={18} strokeWidth={1.8} />
            </span>
            <div>
              <div className="flex items-baseline gap-[6px]">
                <span className="text-[22px] font-medium leading-[26px] text-[#e70d51]">700</span>
                <span className="text-[14px] font-semibold">free AI credits</span>
              </div>
              <div className="mt-[2px] text-[#66676e]">Your 14-day trial starts today. Use them to test and go live.</div>
            </div>
          </div>
        </Mark>

        <Mark n={1} pad={4} className="mt-[12px]">
          <div className="rounded-[8px] border border-[#dedfe5] bg-white">
            <div className="flex items-start gap-[11px] border-b border-[#e6e7ec] px-[14px] py-[13px]">
              <Info size={15} className="mt-[2px] shrink-0 text-[#bd6b00]" />
              <div className="flex-1">
                <div className="font-medium">We found 0 posts on @stories.alongtheway</div>
                <div className="text-[12px] leading-[17px] text-[#66676e]">So teach your agent with 3 quick answers instead.</div>
              </div>
              <span
                className={`mt-[1px] rounded-full px-[8px] py-[2px] text-[11px] font-medium leading-[16px] ${
                  count === 3 ? "bg-[#e4efe6] text-[#00692a]" : "bg-[#e4e9fd] text-[#143de1]"
                }`}
              >
                {count} of 3
              </span>
            </div>
            <div className="flex flex-col gap-[13px] px-[14px] py-[14px]">
              {ASK.map((x) => (
                <TextField
                  key={x.id}
                  label={x.label}
                  icon={<x.icon size={13} />}
                  placeholder={x.ph}
                  value={a[x.id]}
                  onChange={(v) => setA({ ...a, [x.id]: v })}
                />
              ))}
              <button className="self-start text-[12px] font-medium leading-[16px] text-[#143de1]">Upload a catalog instead</button>
            </div>
          </div>
        </Mark>

        <button
          onClick={() => setVoiceOpen(!voiceOpen)}
          aria-expanded={voiceOpen}
          className="mt-[20px] flex w-full items-center gap-[10px] py-[4px] text-left"
        >
          <MessagesSquare size={15} className="text-[#55565d]" />
          <span className="flex-1 font-medium">Voice &amp; tone</span>
          <span className="text-[#66676e]">{voice}</span>
          <ChevronDown size={14} className={`text-[#55565d] transition-transform ${voiceOpen ? "rotate-180" : ""}`} />
        </button>
        {voiceOpen && (
          <div className="mt-[8px] grid grid-cols-2 gap-[6px]">
            {VOICES.map(([name, d]) => (
              <button
                key={name}
                onClick={() => setVoice(name)}
                className={`flex h-[45px] items-center gap-[9px] rounded-[5px] border px-[10px] text-left ${
                  voice === name ? "border-[#143de1] bg-[#e4e9fd]" : "border-[#dedfe5] bg-white"
                }`}
              >
                <Radio on={voice === name} />
                <span>
                  <span className="block font-medium leading-[16px]">{name}</span>
                  <span className="block text-[11px] leading-[15px] text-[#66676e]">{d}</span>
                </span>
              </button>
            ))}
          </div>
        )}

        <Primary className="mt-[20px] w-full">Next: go live</Primary>
        <button className="mx-auto mt-[16px] block font-medium text-[#55565d]">Skip for now</button>
      </div>

      <div className="absolute left-[1074px] top-[178px] flex w-[361px] items-center justify-end gap-[8px]">
        <span className="text-[11px] font-medium text-[#55565d]">Agent purpose</span>
        <button className="flex h-[29px] w-[130px] items-center gap-[8px] rounded-[5px] border border-[#dcdde3] bg-white px-[10px]">
          <Headset size={13} />
          <span className="flex-1 text-left">Support</span>
          <ChevronsUpDown size={12} />
        </button>
      </div>

      <div className="absolute left-[1074px] top-[217px] flex h-[845px] w-[361px] flex-col rounded-[10px] border border-[#e0e4f7] bg-[#f3f4fd]">
        {asked.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-end pb-[44px]">
            <span className="relative flex h-[64px] w-[64px] items-center justify-center rounded-full bg-[#d9e0fa]">
              <span className="flex h-[51px] w-[51px] items-center justify-center rounded-full bg-[#143de1] text-white">
                <Bot size={23} strokeWidth={1.7} />
              </span>
              <span className="absolute bottom-[5px] right-[5px] h-[17px] w-[17px] rounded-full border-[2.5px] border-white bg-[#00762d]" />
            </span>
            <div className="mt-[14px] text-[16px] font-semibold tracking-[-0.01em]">Hi, I'm AI Agent.</div>
            <p className="mt-[5px] w-[250px] text-center text-[#66676e]">
              {count ? "Pick a question and I'll answer like your store would." : "I don't know your store yet. Your 3 answers teach me what to say."}
            </p>
          </div>
        ) : (
          <div className="flex flex-1 flex-col px-[20px] pt-[18px]">
            <div className="mb-[18px] flex items-center gap-[9px]">
              <span className="flex h-[28px] w-[28px] items-center justify-center rounded-full bg-[#143de1] text-white">
                <Bot size={15} />
              </span>
              <span className="flex-1 font-medium">AI Agent</span>
              <span className="text-[11px] font-medium text-[#143de1]">Live test</span>
            </div>
            <Mark n={2} pad={8}>
              <div className="flex flex-col gap-[10px]">
                {asked.map((t) => (
                  <div key={t} className="flex flex-col gap-[8px]">
                    <div className="max-w-[270px] self-end rounded-[10px] rounded-br-[3px] bg-[#143de1] px-[12px] py-[8px] text-white">
                      {ASK.find((x) => x.id === t)!.q}
                    </div>
                    <div className="max-w-[280px] self-start rounded-[10px] rounded-bl-[3px] border border-[#e0e4f2] bg-white px-[12px] py-[9px]">
                      {reply(t)}
                    </div>
                    <div className="mb-[6px] flex items-center gap-[5px] text-[11px] leading-[14px] text-[#55565d]">
                      {a[t].trim() ? (
                        <>
                          <Check size={12} strokeWidth={2.4} className="text-[#00762d]" /> From your answer
                        </>
                      ) : (
                        <>
                          <Info size={12} className="text-[#bd6b00]" /> Add this answer on the left
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Mark>
          </div>
        )}

        <div className="px-[20px]">
          <div className="mb-[7px] text-[11px] font-medium text-[#143de1]">Try asking</div>
          <div className="flex flex-col gap-[6px]">
            {ASK.map((x) => (
              <button
                key={x.id}
                onClick={() => setAsked([...asked.filter((t) => t !== x.id), x.id])}
                className="flex h-[51px] items-center gap-[11px] rounded-[7px] border border-[#e0e2ee] bg-white px-[11px] text-left hover:border-[#b9c4f3]"
              >
                <span className="flex h-[29px] w-[29px] items-center justify-center rounded-[5px] bg-[#e5eafe] text-[#143de1]">
                  <x.icon size={14} />
                </span>
                <span className="flex-1">{x.q}</span>
                <ChevronRight size={14} className="text-[#85868e]" />
              </button>
            ))}
          </div>
        </div>
        <div className="mx-[14px] mb-[14px] mt-[22px] flex h-[45px] items-center rounded-[8px] border border-[#e0e2ee] bg-white pl-[16px] pr-[6px]">
          <span className="flex-1 text-[#66676e]">Ask anything a customer would…</span>
          <button aria-label="Send" className="flex h-[31px] w-[31px] items-center justify-center rounded-[6px] bg-[#7f97f1] text-white">
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </Shell>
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
    next: "Next: Meta sends a code to this SIM by SMS or call.",
    art: asset.sim,
    w: 96,
    h: 78,
  },
  {
    title: "Yes, in the WhatsApp Business app",
    text: "You or your team reply from a phone. You can keep doing that.",
    tag: "",
    next: "On regular WhatsApp? Move to the Business app first. Your chats come along.",
    art: asset.app,
    w: 130,
    h: 88,
  },
  {
    title: "Yes, with another company",
    text: "Like Wati or Interakt. We'll guide you to move it.",
    tag: "",
    next: "Next: switch off one setting there, then your number moves to Spur.",
    art: asset.move,
    w: 184,
    h: 48,
  },
];

export function NumberScreen({ cards = false }: { cards?: boolean }) {
  const [sel, setSel] = useState(0);
  return (
    <Shell step={3}>
      <ConnectHeader title="" sub="" />
      <div className="absolute left-[498px] top-[157px] w-[684px] bg-white text-center">
        <Mark n={4} className="mx-auto w-fit">
          <h1 className="px-[6px] text-[18px] font-semibold leading-[25px] tracking-[-0.01em]">Is this number on WhatsApp right now?</h1>
        </Mark>
        <p className="mt-[8px] text-[#66676e]">Pick one. We'll set up the rest.</p>
      </div>

      <div className="absolute left-[498px] top-[232px] w-[684px]">
        <div className="mx-auto flex h-[64px] w-[404px] items-center gap-[12px] rounded-[8px] border border-[#f8d3dc] bg-white pl-[13px] pr-[20px]">
          <span className="flex h-[33px] w-[33px] shrink-0 items-center justify-center rounded-[5px] bg-[#ffe6ec] text-[#c8133f]">
            <Gift size={16} />
          </span>
          <div>
            <div className="font-medium">Get ₹100 in free credits</div>
            <div className="text-[11px] leading-[15px] text-[#66676e]">Connect your number and your first messages are on us.</div>
          </div>
        </div>

        <Mark n={5} className="mt-[28px]">
          {cards ? (
            <div className="grid grid-cols-3 gap-[11px]" role="radiogroup">
              {NUMBERS.map((o, i) => (
                <button
                  key={o.title}
                  role="radio"
                  aria-checked={sel === i}
                  onClick={() => setSel(i)}
                  className="relative flex h-[288px] flex-col overflow-hidden rounded-[8px] bg-white text-left"
                  style={{ boxShadow: sel === i ? "inset 0 0 0 1.5px #143de1, 0 0 0 2px #dbe2fb" : "inset 0 0 0 1px #dedfe5" }}
                >
                  <span className="m-px flex h-[100px] w-[calc(100%-2px)] items-center justify-center rounded-t-[7px] border-b border-[#dedfe5] bg-[#f5f4f7]">
                    <img src={o.art} alt="" style={{ width: o.w, height: o.h }} />
                  </span>
                  <span className="absolute right-[11px] top-[12px]">
                    <Tick on={sel === i} />
                  </span>
                  <span className="flex flex-1 flex-col p-[15px]">
                    <span className="text-[14px] font-semibold leading-[18px]">{o.title}</span>
                    <span className="mt-[6px] text-[12px] leading-[17px] text-[#55565d]">{o.text}</span>
                    <span className={`mt-auto text-[12px] leading-[16px] ${o.tag ? "font-medium text-[#143de1]" : "text-[#66676e]"}`}>
                      {o.tag || o.next}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-[10px]" role="radiogroup">
              {NUMBERS.map((o, i) => (
                <button
                  key={o.title}
                  role="radio"
                  aria-checked={sel === i}
                  onClick={() => setSel(i)}
                  className="flex h-[94px] items-stretch overflow-hidden rounded-[8px] bg-white text-left"
                  style={{ boxShadow: sel === i ? "inset 0 0 0 1.5px #143de1, 0 0 0 2px #dbe2fb" : "inset 0 0 0 1px #dedfe5" }}
                >
                  <span className="m-[1.5px] flex w-[160px] shrink-0 items-center justify-center rounded-l-[7px] border-r border-[#e6e7ec] bg-[#f5f4f7]">
                    <img src={o.art} alt="" style={{ width: o.w * (o.w > 150 ? 0.76 : 0.92), height: o.h * (o.w > 150 ? 0.76 : 0.92) }} />
                  </span>
                  <span className="flex flex-1 flex-col justify-center pl-[16px]">
                    <span className="flex items-center gap-[9px]">
                      <span className="text-[14px] font-semibold leading-[18px]">{o.title}</span>
                      {o.tag && <span className="rounded-[4px] bg-[#e4e9fd] px-[7px] text-[11px] font-medium leading-[18px] text-[#143de1]">{o.tag}</span>}
                    </span>
                    <span className="mt-[3px] text-[13px] text-[#55565d]">{o.text}</span>
                    <span className="mt-[3px] text-[12px] leading-[16px] text-[#66676e]">{o.next}</span>
                  </span>
                  <span className="flex w-[50px] items-center justify-center">
                    <Tick on={sel === i} />
                  </span>
                </button>
              ))}
            </div>
          )}
        </Mark>

        <Primary className="mt-[28px] w-full">Continue</Primary>
        <MetaExpert />
      </div>
      <Phone />
    </Shell>
  );
}

function Tick({ on }: { on: boolean }) {
  return on ? (
    <span className="flex h-[17px] w-[17px] items-center justify-center rounded-full bg-[#143de1] text-white">
      <Check size={10} strokeWidth={3} />
    </span>
  ) : (
    <span className="block h-[17px] w-[17px] rounded-full border border-[#d0d1d8] bg-white" />
  );
}

/* ------------------------------------------------------------------ */
/* 03 · Almost there                                                   */
/* ------------------------------------------------------------------ */

const META_STEPS = [
  ["Log in to Facebook", "Use the account that runs your business page"],
  ["Pick your business", "Or create one there"],
  ["Pick an account", "Choose “Create new WhatsApp Business account”"],
];

const ACCESS_MSG =
  "Hi! I'm connecting our WhatsApp to Spur. Please give me Full access to Notes From Life in Meta Business settings, under People.";

export function MetaScreen({ error = false }: { error?: boolean }) {
  const [name, setName] = useState("Notes From Life");
  const [site, setSite] = useState("instagram.com/stories.alongtheway");
  const [phone, setPhone] = useState("+91 77219 90086");
  const [copied, setCopied] = useState(false);

  return (
    <Shell step={3}>
      <ConnectHeader
        title={error ? "One thing to fix in Meta" : "Almost there"}
        sub={error ? "Your details are saved. Nothing to fill in again." : "Check 2 things, then log in to Meta. About 3 minutes."}
      />
      <div className="absolute left-[498px] top-[237px] w-[684px]">
        {error ? (
          <>
            <div className="rounded-[8px] border border-[#dedfe5] bg-white">
              <SavedRow title="Your business" sub="Notes From Life · instagram.com/stories.alongtheway" />
              <SavedRow title="Your number" sub="+91 77219 90086" last />
            </div>
            <div className="mt-[16px] rounded-[8px] border border-[#e2e2e5] bg-[#edeef1] p-[16px] pl-[13px]">
              <div className="flex gap-[9px]">
                <TriangleAlert size={15} className="mt-[2px] shrink-0 text-[#bd6b00]" />
                <div className="flex-1">
                  <div className="font-semibold">You have partial access to Notes From Life</div>
                  <p className="mt-[4px] text-[#3f4046]">Meta only lets people with full access connect a number. Send this to whoever manages your page:</p>
                  <div className="mt-[11px] rounded-[6px] border border-[#dcdde3] bg-white p-[12px]">{ACCESS_MSG}</div>
                  <button
                    onClick={() => {
                      void navigator.clipboard?.writeText(ACCESS_MSG).catch(() => {});
                      setCopied(true);
                    }}
                    className="mt-[10px] flex h-[29px] items-center gap-[6px] rounded-[4px] border border-[#d3d4da] bg-white px-[10px] font-medium"
                  >
                    {copied ? <Check size={13} /> : <Copy size={13} />}
                    {copied ? "Copied" : "Copy message"}
                  </button>
                </div>
              </div>
            </div>
            <Primary tone="facebook" className="mx-auto mt-[28px] w-[402px]">
              <FacebookGlyph /> I have access, try again
            </Primary>
          </>
        ) : (
          <>
            <div className="rounded-[8px] border border-[#dedfe5] bg-white">
              <div className="flex gap-[11px] border-b border-[#dad9df] px-[14px] py-[15px]">
                <Done />
                <div className="flex-1">
                  <div className="font-medium leading-[16px]">Your business</div>
                  <div className="mt-[2px] text-[11px] leading-[15px] text-[#66676e]">We filled this in from your sign-up</div>
                  <div className="mt-[13px] grid grid-cols-2 gap-[14px]">
                    <TextField label="Business name" value={name} onChange={setName} />
                    <TextField label="Website" optional value={site} onChange={setSite} hint="No website? Your Instagram works." />
                  </div>
                  <div className="mt-[8px] flex justify-between text-[12px] text-[#66676e]">
                    <span>jagdishnmoundekar@gmail.com · India</span>
                    <button className="font-medium text-[#55565d]">Edit</button>
                  </div>
                </div>
              </div>
              <div className="flex gap-[11px] px-[14px] py-[15px]">
                <Done />
                <div className="flex flex-1 items-center justify-between">
                  <div>
                    <div className="font-medium leading-[16px]">Your number</div>
                    <div className="mt-[2px] text-[11px] leading-[15px] text-[#66676e]">Keep this phone close. Meta will send it a code.</div>
                  </div>
                  <input
                    aria-label="Your number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="h-[34px] w-[298px] rounded-[6px] border border-[#dcdde3] px-[11px] outline-none focus:border-[#143de1]"
                  />
                </div>
              </div>
            </div>

            <Mark n={6} className="mt-[20px]">
              <div className="rounded-[8px] border border-[#e2e2e5] bg-[#edeef1] px-[15px] pb-[13px] pt-[14px]">
                <div className="font-semibold">What you'll do in Meta's window</div>
                <div className="mt-[11px] grid grid-cols-3 gap-[10px]">
                  {META_STEPS.map(([t, d], i) => (
                    <div key={t} className="rounded-[6px] border border-[#dedfe5] bg-white p-[12px]">
                      <div className="flex items-center gap-[8px] font-medium">
                        <span className="flex h-[19px] w-[19px] items-center justify-center rounded-full bg-[#dedfe4] text-[11px] font-semibold text-[#55565d]">{i + 1}</span>
                        {t}
                      </div>
                      <div className="mt-[6px] text-[12px] leading-[16px] text-[#55565d]">{d}</div>
                    </div>
                  ))}
                </div>
                <Mark n={7} pad={2} className="mt-[13px] w-fit">
                  <div className="flex items-center gap-[8px] px-[6px] py-[4px] pr-[24px] text-[12px] text-[#55565d]">
                    <ShieldCheck size={14} /> If Meta can't connect you, we'll tell you exactly what to fix.
                  </div>
                </Mark>
              </div>
            </Mark>

            <Mark n={8} className="mx-auto mt-[28px] w-[402px]">
              <Primary tone="facebook">
                <FacebookGlyph /> Continue with Facebook
              </Primary>
            </Mark>
          </>
        )}
        <MetaExpert />
        {!error && (
          <p className="mt-[14px] flex items-center justify-center gap-[7px] text-[11px] text-[#66676e]">
            <ShieldCheck size={13} /> No payment setup needed. Messaging runs on Spur's Meta credit line from day one.
          </p>
        )}
      </div>
      <Phone initial={1} />
    </Shell>
  );
}

function SavedRow({ title, sub, last }: { title: string; sub: string; last?: boolean }) {
  return (
    <div className={`flex h-[62px] items-center gap-[11px] px-[14px] ${last ? "" : "border-b border-[#dad9df]"}`}>
      <Done />
      <div className="flex-1">
        <div className="font-medium leading-[16px]">{title}</div>
        <div className="text-[11px] leading-[15px] text-[#66676e]">{sub}</div>
      </div>
      <button className="text-[11px] font-medium text-[#55565d]">Edit</button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 04 · Pick up where you left off                                     */
/* ------------------------------------------------------------------ */

const RESUME = ["Log in", "Pick business", "Create account", "Add phone number"];

export function ResumeScreen({ chatOpen = true }: { chatOpen?: boolean }) {
  const [open, setOpen] = useState(chatOpen);
  return (
    <Shell step={3} bookACall={false}>
      <ConnectHeader title="Pick up where you left off" sub="Your details are saved. Nothing to fill in again." />
      <div className="absolute left-[498px] top-[254px] w-[684px]">
        <div className="rounded-[8px] border border-[#dedfe5] bg-white">
          <SavedRow title="Your business" sub="Notes From Life · instagram.com/stories.alongtheway" />
          <SavedRow title="Your number" sub="+91 77219 90086" last />
        </div>

        <Mark n={9} className="mt-[18px]">
          <div className="rounded-[8px] border border-[#e2e2e5] bg-[#edeef1] p-[16px] pl-[13px]">
            <div className="flex gap-[9px]">
              <Info size={15} className="mt-[2px] shrink-0 text-[#55565d]" />
              <div>
                <div className="font-semibold">Meta's window closed at “Add phone number”</div>
                <p className="mt-[4px] text-[#3f4046]">You're on the last step. Resume and we'll take you straight back to it.</p>
              </div>
            </div>
            <ol className="ml-[24px] mt-[14px] flex overflow-hidden rounded-[6px] border border-[#dedfe5] bg-white">
              {RESUME.map((s, i) => {
                const now = i === 3;
                return (
                  <li
                    key={s}
                    className={`flex h-[44px] flex-1 items-center gap-[7px] whitespace-nowrap px-[11px] text-[12px] ${i ? "border-l border-[#e6e7ec]" : ""} ${
                      now ? "flex-[1.25] bg-[#e4e9fd] font-medium" : "text-[#55565d]"
                    }`}
                  >
                    {now ? (
                      <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#143de1] text-[11px] font-semibold text-white">4</span>
                    ) : (
                      <Check size={13} strokeWidth={2.4} className="text-[#00762d]" />
                    )}
                    {s}
                  </li>
                );
              })}
            </ol>
          </div>
        </Mark>

        <Primary tone="facebook" className="mx-auto mt-[28px] w-[402px]">
          <FacebookGlyph /> Resume in Meta
        </Primary>
        <Mark n={11} className="mx-auto mt-[12px] w-fit" pad={2}>
          <button onClick={() => setOpen(true)} className="flex items-center gap-[6px] px-[10px] py-[3px] pr-[20px] text-[#55565d]">
            <MessageCircle size={14} /> Stuck? <span className="font-medium text-[#143de1]">Chat with us</span>
          </button>
        </Mark>
      </div>
      {open ? <HelpChat onClose={() => setOpen(false)} /> : <Phone initial={2} />}
    </Shell>
  );
}

const ANSWERS: Record<string, string> = {
  "Guide me step by step": "Sure. Press Resume in Meta and keep this chat open. First, pick “Use a new number” and type +91 77219 90086.",
  "Call me": "Happy to. We'll call +91 77219 90086 in a few minutes.",
};

function HelpChat({ onClose }: { onClose: () => void }) {
  const [picked, setPicked] = useState("");
  return (
    <Mark n={10} className="!absolute left-[1236px] top-[88px] w-[340px]">
      <div className="flex h-[540px] flex-col overflow-hidden rounded-[10px] border border-[#dedfe5] bg-white shadow-[0_6px_24px_rgba(20,30,80,.08)]">
        <div className="flex h-[62px] items-center gap-[11px] border-b border-[#e0e4f7] bg-[#f3f4fd] px-[14px]">
          <span className="flex h-[34px] w-[34px] items-center justify-center rounded-[7px] bg-[#143de1]">
            <SpurLogo size={19} color="#fff" />
          </span>
          <div className="flex-1">
            <div className="font-semibold leading-[17px]">Spur support</div>
            <div className="flex items-center gap-[5px] text-[11px] leading-[15px] text-[#55565d]">
              <span className="h-[7px] w-[7px] rounded-full bg-[#00762d]" /> Online, replies in about 2 min
            </div>
          </div>
          <button aria-label="Close chat" onClick={onClose} className="text-[#55565d]">
            <X size={16} />
          </button>
        </div>
        <div className="flex flex-1 flex-col gap-[10px] p-[14px]">
          <div className="rounded-[6px] border border-[#e6e7ec] bg-[#f5f4f7] px-[11px] py-[8px] text-[11px] leading-[15px] text-[#55565d]">
            <span className="font-medium text-[#111]">We already shared this with the team</span>
            <br />
            Workspace 13853 · stopped at “Add phone number”
          </div>
          <div className="max-w-[270px] self-start rounded-[10px] rounded-bl-[3px] bg-[#edeef1] px-[12px] py-[9px]">
            Hi Jagdish 👋 We can see Meta's window closed at “Add phone number”. Want us to walk you through it?
          </div>
          {picked ? (
            <>
              <div className="self-end rounded-[10px] rounded-br-[3px] bg-[#143de1] px-[12px] py-[8px] text-white">{picked}</div>
              <div className="max-w-[270px] self-start rounded-[10px] rounded-bl-[3px] bg-[#edeef1] px-[12px] py-[9px]">{ANSWERS[picked]}</div>
            </>
          ) : (
            <div className="flex gap-[7px]">
              {Object.keys(ANSWERS).map((k) => (
                <button key={k} onClick={() => setPicked(k)} className="h-[31px] rounded-[6px] border border-[#143de1] px-[11px] text-[12px] font-medium text-[#143de1] hover:bg-[#f3f4fd]">
                  {k}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="m-[12px] flex h-[45px] items-center rounded-[8px] border border-[#e0e2ee] pl-[14px] pr-[6px]">
          <span className="flex-1 text-[#66676e]">Type a message…</span>
          <button aria-label="Send" className="flex h-[31px] w-[31px] items-center justify-center rounded-[6px] bg-[#7f97f1] text-white">
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </Mark>
  );
}
