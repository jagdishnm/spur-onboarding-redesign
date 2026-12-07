import "@fontsource-variable/geist";
import { useContext, useId, useState, type ReactNode } from "react";
import { Check, ChevronLeft, ChevronsUpDown, MessageCircle } from "lucide-react";
import { Annotate } from "./annotate";

/* Values below are measured from the live Spur screenshots (2000 x 1082 viewport). */

export const FONT = '"Geist Variable", "Geist", system-ui, sans-serif';

export const asset = {
  avatar: new URL("./assets/avatar.png", import.meta.url).href,
  sim: new URL("./assets/art-sim.png", import.meta.url).href,
  move: new URL("./assets/art-move.png", import.meta.url).href,
  app: new URL("./assets/art-app.png", import.meta.url).href,
  phoneCart: new URL("./assets/phone-cart.png", import.meta.url).href,
  phoneOrders: new URL("./assets/phone-orders.png", import.meta.url).href,
  phoneAi: new URL("./assets/phone-ai.png", import.meta.url).href,
  today: [
    new URL("./assets/today-1.png", import.meta.url).href,
    new URL("./assets/today-2.png", import.meta.url).href,
    new URL("./assets/today-3.png", import.meta.url).href,
    new URL("./assets/today-4.png", import.meta.url).href,
  ],
};

/* ---------- Annotations: outline only, so the UI colors underneath stay true ---------- */

export function Pin({ n, tone }: { n: number; tone: "bad" | "good" }) {
  return (
    <span
      className="absolute z-30 flex h-[42px] w-[42px] items-center justify-center rounded-full border-[3px] border-white text-[19px] font-bold text-white shadow-[0_2px_8px_rgba(0,0,0,.22)]"
      style={{ right: -24, top: -24, background: tone === "bad" ? "#e5202e" : "#0c9a68" }}
    >
      {n}
    </span>
  );
}

export function Mark({ n, children, className = "", pad = 5, inline }: { n: number; children: ReactNode; className?: string; pad?: number; inline?: boolean }) {
  const Tag = inline ? "span" : "div";
  const on = useContext(Annotate);
  return (
    <Tag className={`relative block ${className}`}>
      {children}
      {on && (
        <span className="pointer-events-none absolute z-20 block rounded-[12px] border-[3px] border-[#0c9a68]" style={{ inset: -pad }}>
          <Pin n={n} tone="good" />
        </span>
      )}
    </Tag>
  );
}

/* ---------- Logos ---------- */

export function SpurLogo({ size = 24, color = "var(--spur-blue)" }: { size?: number; color?: string }) {
  return (
    <svg height={size} viewBox="92 36 236 292" fill="none" stroke={color} strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M141 120H282Q314 120 306 152L290 214Q273 279 207 279H168L140 303Q126 314 118 303Q114 298 114 290V147Q114 120 141 120Z" />
      <path d="M163 116V96A39 39 0 0 1 241 96V116" />
      <path d="M163 193A39 39 0 0 0 241 193" />
    </svg>
  );
}

export function WhatsAppLogo({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#25D366" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function FacebookGlyph() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M16 7.5h-1.6c-1.5 0-2.4 1-2.4 2.5v12M8.5 13h6.5" />
    </svg>
  );
}

/* ---------- App shell ---------- */

/* Scoped to .spur-ui so neighbouring storyboards are untouched.
   Layout follows the frame's own width, so one flow serves every board size. */
const CSS = `
.spur-ui{--spur-blue:#143de1;--spur-blue-soft:#e4e9fd;--spur-blue-wash:#f3f4fd;--spur-blue-line:#e0e4f7;--spur-facebook:#1669ef;--spur-ink-soft:#3f4046;--spur-muted:#5c5d64;--spur-border:#dedfe5;--spur-divider:#e6e7ec;--spur-notice:#edeef1;--spur-hover:#f3f4f7;--spur-fill:#f5f4f7;--spur-success:#00762d;--spur-warning:#a85f00;--spur-danger:#c8133f;}
.spur-ui{overflow-wrap:break-word;container:spur/inline-size;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums}
.spur-ui button{cursor:pointer;transition:background-color .16s cubic-bezier(.16,1,.3,1),border-color .16s cubic-bezier(.16,1,.3,1),color .16s cubic-bezier(.16,1,.3,1),filter .16s cubic-bezier(.16,1,.3,1)}
.spur-ui button:disabled{cursor:default}
.spur-ui ::selection{background:#cdd7fb}
.spur-ui h1,.spur-ui h2{text-wrap:balance}
.spur-ui p{text-wrap:pretty}
.spur-ui h1:focus{outline:none}
.spur-ui .s-next{animation:spur-next .28s cubic-bezier(.16,1,.3,1)}
.spur-ui .s-prev{animation:spur-prev .28s cubic-bezier(.16,1,.3,1)}
@keyframes spur-next{from{opacity:0;transform:translateX(14px)}}
@keyframes spur-prev{from{opacity:0;transform:translateX(-14px)}}
.spur-ui button:focus-visible{outline:2px solid var(--spur-blue);outline-offset:2px}
.spur-ui .spur-in{animation:spur-in .2s cubic-bezier(.2,.7,.2,1) both}
.spur-ui .spur-dot{animation:spur-dot 1s ease-in-out infinite}
@keyframes spur-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes spur-dot{0%,100%{opacity:.3}50%{opacity:1}}
.spur-ui .s-body{display:flex;flex-direction:column;height:100%;font-size:13px;line-height:18px}
.spur-ui .s-main{position:relative;flex:1;min-height:0;margin:0 7px 8px 11px;border:1px solid #e2e3e9;border-radius:8px;background:#fff;overflow-y:auto;display:grid;grid-template-columns:minmax(0,1fr)}
.spur-ui .s-step{display:grid;grid-template-columns:minmax(0,1fr)}
.spur-ui .s-title{font-size:18px;line-height:25px;font-weight:600;letter-spacing:-.01em}
.spur-ui .s-h{margin-top:21px}
.spur-ui .s-agent{padding:35px 24px 32px}
.spur-ui .s-two{display:flex;justify-content:center;gap:27px;margin-top:30px}
.spur-ui .s-left{width:474px}
.spur-ui .s-right{width:361px;display:flex;flex-direction:column}
.spur-ui .s-connect{display:flex;justify-content:center;gap:54px;padding:35px 24px 32px}
.spur-ui .s-col{width:684px;max-width:100%;min-width:0;display:flex;flex-direction:column}
.spur-ui .s-side{width:274px;flex-shrink:0}
.spur-ui .s-cta{margin-top:24px}
.spur-ui .s-help{position:absolute;z-index:30;top:88px;width:340px;height:545px;left:calc(50% + 234px)}
.spur-ui .s-help.is-agent{left:auto;right:20px;top:60px}
.spur-ui .s-help.is-beside{z-index:50}
.spur-ui .s-label label,.spur-ui .s-quick button{white-space:nowrap}
.spur-ui .s-steps{display:grid;grid-template-columns:repeat(4,1fr)}
.spur-ui .s-steps>li+li{border-left:1px solid var(--spur-divider)}
.spur-ui .s-only{display:none}
.spur-ui .s-scrim{align-items:center;justify-content:center}
.spur-ui .s-window{width:460px;border-radius:10px}
@container spur (max-width:1120px){
  .spur-ui .s-side{display:none}
  .spur-ui .s-help,.spur-ui .s-help.is-agent{left:auto;right:20px;top:60px}
}
@container spur (max-width:900px){
  .spur-ui .s-who{display:none}
  .spur-ui .s-two{flex-direction:column;align-items:center}
  .spur-ui .s-left,.spur-ui .s-right{width:min(474px,100%)}
}
@container spur (max-width:640px){
  .spur-ui .s-body{font-size:15px;line-height:21px}
  .spur-ui .s-word,.spur-ui .s-account,.spur-ui .s-chat-word{display:none}
  .spur-ui .s-top{grid-template-columns:44px 1fr 44px;padding:0 12px;height:56px}
  .spur-ui .s-chat{width:44px;height:44px;justify-content:center;padding:0}
  .spur-ui .s-main{margin:0;border-width:1px 0 0;border-radius:0}
  .spur-ui .s-back{position:absolute;left:4px;top:4px;height:44px;padding:0 12px}
  .spur-ui .s-title{font-size:20px;line-height:27px}
  .spur-ui .s-agent,.spur-ui .s-connect{padding:52px 16px 0}
  .spur-ui .s-two{gap:16px}
  .spur-ui .s-left{display:contents}
  .spur-ui .s-left>*{width:100%}
  .spur-ui .s-two>*,.spur-ui .s-left>*{margin-top:0}
  .spur-ui .s-cta{order:9;position:sticky;bottom:0;z-index:10;margin:auto -16px 0;width:calc(100% + 32px);padding:20px 16px 16px;background:#fff}
  .spur-ui .s-primary{width:100%;height:48px;font-size:16px}
  .spur-ui .s-second{height:44px}
  .spur-ui .s-input{height:46px;font-size:16px}
  .spur-ui .s-label{height:auto;min-height:30px;flex-wrap:wrap;font-size:14px}
  .spur-ui .s-quick{margin-left:0;flex-basis:100%;flex-wrap:wrap}
  .spur-ui .s-quick button{height:44px;font-size:13px;padding:0 13px}
  .spur-ui .s-small{font-size:14px;line-height:19px}
  .spur-ui .s-edit{height:44px;font-size:14px}
  .spur-ui .s-detail{height:auto;min-height:76px;padding:12px 0}
  .spur-ui .s-fields{grid-template-columns:1fr}
  .spur-ui .s-art{width:88px}
  .spur-ui .s-art img{max-width:72px;height:auto!important}
  .spur-ui .s-help.is-beside{z-index:50}
.spur-ui .s-steps{grid-template-columns:1fr}
  .spur-ui .s-steps>li+li{border-left:0;border-top:1px solid var(--spur-divider)}
  .spur-ui .s-h{margin-top:0}
  .spur-ui .s-hint{display:none}
  .spur-ui .s-tap{min-height:44px;min-width:44px;font-size:14px}
  .spur-ui .s-logos{display:none}
  .spur-ui .s-panel{min-height:520px;flex:none}
  .spur-ui .s-help,.spur-ui .s-help.is-agent{inset:56px 0 0;width:auto;height:auto}
  .spur-ui .s-help>*,.spur-ui .s-help>*>*{height:100%;border-radius:0}
  .spur-ui .s-help.is-beside{z-index:30}
  .spur-ui .s-only{display:flex}
  .spur-ui .s-scrim{align-items:flex-end}
  .spur-ui .s-window{width:100%;border-radius:14px 14px 0 0}
}
@media (prefers-reduced-motion:reduce){.spur-ui *{animation:none!important;transition:none!important}}
`;

export type Size = "wide" | "desktop" | "phone" | "fluid";

const SIZE: Record<Size, string> = {
  wide: "w-[2000px] h-[1082px]",
  desktop: "w-[1440px] h-[900px]",
  phone: "w-[390px] h-[844px]",
  fluid: "w-full h-screen",
};

export function Shell({
  size,
  step,
  label,
  onBack,
  onHelp,
  onAccount,
  helpOpen,
  children,
  overlay,
  modal,
}: {
  size: Size;
  step: 2 | 3 | 4;
  label: string;
  onBack?: () => void;
  onHelp: () => void;
  onAccount: () => void;
  helpOpen: boolean;
  children: ReactNode;
  overlay: ReactNode;
  modal: boolean;
}) {
  return (
    <div className={`spur-ui relative overflow-hidden bg-[#ebecf1] text-left text-[#111] ${SIZE[size]}`} style={{ fontFamily: FONT }}>
      <style>{CSS}</style>
      <div className="s-body">
        <header {...(modal ? { inert: "" } : {})} className="s-top grid h-[52px] shrink-0 grid-cols-[1fr_auto_1fr] items-center pl-[23px] pr-[24px]">
          <div className="flex items-center gap-[6px]">
            <SpurLogo size={22} />
            <span className="s-word text-[14px] font-semibold">Spur</span>
          </div>

          <div className="text-center" role="progressbar" aria-valuemin={1} aria-valuemax={3} aria-valuenow={Math.min(step, 3)} aria-label={label}>
            <div className="flex justify-center gap-[4px]">
              {[1, 2, 3].map((i) => (
                <span
                  key={i}
                  className="h-[4px] rounded-full"
                  style={{ width: i === step ? 36 : 25, background: i === step || step === 4 ? "var(--spur-blue)" : i < step ? "#8fa3eb" : "#cdced3" }}
                />
              ))}
            </div>
            <div className="mt-[4px] text-[11px] leading-[14px] text-[var(--spur-muted)]">{label}</div>
          </div>

          <div className="flex items-center justify-end">
            <button
              onClick={onHelp}
              aria-expanded={helpOpen}
              aria-label="Chat with us"
              className="s-chat flex h-[32px] items-center gap-[6px] rounded-[6px] px-[9px] font-medium hover:bg-[#dfe0e6]"
            >
              <MessageCircle size={15} strokeWidth={1.8} />
              <span className="s-chat-word">Chat with us</span>
            </button>
            <div className="s-account flex items-center">
              <span className="mx-[10px] h-[18px] w-px bg-[var(--spur-border)]" />
              <button
                onClick={onAccount}
                aria-label="Account menu, Jagdish Moundekar"
                className="-mr-[8px] flex items-center rounded-[6px] p-[4px] pr-[8px] text-left hover:bg-[#dfe0e6]"
              >
                <img src={asset.avatar} alt="" className="h-[25px] w-[25px] rounded-full" />
                <span className="s-who ml-[7px] mr-[8px] block">
                  <span className="block font-medium leading-[15px]">Jagdish Moundekar</span>
                  <span className="block text-[11px] leading-[14px] text-[var(--spur-muted)]">Workspace 13853 · Free</span>
                </span>
                <ChevronsUpDown size={12} className="text-[var(--spur-muted)]" />
              </button>
            </div>
          </div>
        </header>

        <main key={label} className="s-main" {...(modal ? { inert: "" } : {})}>
          {children}
          {onBack && (
            <button
              onClick={onBack}
              className="s-back absolute left-[12px] top-[8px] flex h-[32px] items-center gap-[4px] rounded-[6px] px-[8px] text-[var(--spur-muted)] hover:bg-[var(--spur-hover)]"
            >
              <ChevronLeft size={13} /> Back
            </button>
          )}
        </main>
        {overlay}
      </div>
    </div>
  );
}

/* ---------- Shared controls ---------- */

export function Primary({
  children,
  onClick,
  tone = "spur",
  className = "w-full",
}: {
  children: ReactNode;
  onClick?: () => void;
  tone?: "spur" | "facebook";
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`s-primary flex h-[35px] items-center justify-center gap-[6px] rounded-[4px] font-medium text-white hover:brightness-90 active:brightness-75 ${className}`}
      style={{ background: tone === "spur" ? "var(--spur-blue)" : "var(--spur-facebook)" }}
    >
      {children}
    </button>
  );
}

export function Radio({ on }: { on: boolean }) {
  return <span className="h-[15px] w-[15px] shrink-0 rounded-full bg-white" style={{ border: on ? "4.5px solid var(--spur-blue)" : "1px solid #c9cad2" }} />;
}

export function Done() {
  return (
    <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border border-[#add8bb] bg-[#e4efe6] text-[var(--spur-success)]">
      <Check size={11} strokeWidth={2.6} />
    </span>
  );
}

export function TextField({
  label,
  value,
  onChange,
  hint,
  optional,
  placeholder,
  icon,
  trailing,
  error,
  type = "text",
  focus,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  hint?: string;
  optional?: boolean;
  placeholder?: string;
  icon?: ReactNode;
  trailing?: ReactNode;
  error?: string;
  type?: string;
  focus?: boolean;
}) {
  const id = useId();
  return (
    <div>
      <span className="s-label mb-[4px] flex h-[24px] items-center gap-[6px] text-[13px] font-medium">
        {icon && <span className="text-[var(--spur-blue)]">{icon}</span>}
        <label htmlFor={id}>{label}</label>
        {optional && <span className="font-normal text-[var(--spur-muted)]">Optional</span>}
        {trailing && <span className="s-quick ml-auto flex gap-[6px]">{trailing}</span>}
      </span>
      <input
        id={id}
        type={type}
        autoFocus={focus}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-e` : undefined}
        style={error ? { borderColor: "var(--spur-danger)" } : undefined}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="s-input h-[34px] w-full rounded-[6px] border border-[var(--spur-border)] bg-white px-[11px] outline-none placeholder:text-[var(--spur-muted)] focus:border-[var(--spur-blue)] focus:ring-2 focus:ring-[var(--spur-blue-soft)]"
      />
      {error && (
        <span id={`${id}-e`} role="alert" className="s-small mt-[5px] block text-[13px] leading-[18px] text-[var(--spur-danger)]">
          {error}
        </span>
      )}
      {hint && !error && <span className="s-small mt-[5px] block text-[13px] leading-[18px] text-[var(--spur-muted)]">{hint}</span>}
    </div>
  );
}

export function ConnectHeader({ title, sub }: { title: ReactNode; sub: string }) {
  return (
    <div className="mb-[30px] text-center">
      <div className="s-logos flex h-[48px] items-center justify-center gap-[22px] pl-[4px]">
        <SpurLogo size={48} />
        <span className="text-[22px] font-light text-[#8a8b92]">+</span>
        <WhatsAppLogo size={44} />
      </div>
      <h1 tabIndex={-1} className="s-title s-h">
        {title}
      </h1>
      <p className="mt-[7px] text-[var(--spur-muted)]">{sub}</p>
    </div>
  );
}

const TABS = [
  { name: "Cart recovery", img: asset.phoneCart, text: "Bring back shoppers who left items in their cart." },
  { name: "Order updates", img: asset.phoneOrders, text: "Keep customers posted from order to doorstep." },
  { name: "AI replies", img: asset.phoneAi, text: "Your AI agent answers questions instantly, day and night." },
];

/** The live product's phone, carrying the seller's own store name and, on "AI replies", their own agent. */
export function Phone({ initial = 0, store, ask, reply }: { initial?: number; store: string; ask: string; reply: string }) {
  const [i, set] = useState(initial);
  return (
    <div className="relative -mt-[4px] w-[274px]">
      <img src={TABS[i].img} alt={`WhatsApp preview: ${TABS[i].name}`} className="h-[550px] w-[274px]" />
      <div style={{ fontFamily: "Helvetica, Arial, sans-serif" }}>
        <div className="absolute left-[66px] top-[58px] h-[20px] w-[150px] truncate bg-[#00725d] pl-[2px] text-[11px] font-bold leading-[20px] text-white">
          {store}
        </div>
        {i === 2 && (
          <div key={ask + reply} className="absolute left-[26px] top-[94px] flex w-[222px] flex-col gap-[8px]" aria-live="polite">
            <div className="spur-in max-w-[180px] self-end rounded-[6px] rounded-tr-none bg-[#daf9d1] px-[8px] py-[5px] text-[13px] leading-[16px]">{ask}</div>
            <div
              className="spur-in max-w-[190px] self-start rounded-[6px] rounded-tl-none bg-white px-[8px] py-[5px] text-[13px] leading-[16px]"
              style={{ animationDelay: ".5s" }}
            >
              {reply}
            </div>
          </div>
        )}
      </div>
      <div className="mx-auto mt-[11px] flex h-[28px] w-[268px] rounded-[6px] bg-[#dedfe4] p-[2px] text-[11px] font-medium">
        {TABS.map((t, k) => (
          <button
            key={t.name}
            onClick={() => set(k)}
            className={`grow whitespace-nowrap rounded-[4px] px-[8px] ${k === i ? "bg-white text-[#111]" : "text-[var(--spur-muted)]"}`}
          >
            {t.name}
          </button>
        ))}
      </div>
      <p className="mx-auto mt-[15px] w-[200px] text-center text-[11px] leading-[14px] text-[var(--spur-muted)]">{TABS[i].text}</p>
    </div>
  );
}
