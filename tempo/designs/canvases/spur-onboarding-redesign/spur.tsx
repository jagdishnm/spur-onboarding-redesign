import "@fontsource-variable/geist";
import { createContext, useContext, useState, type ReactNode } from "react";
import {
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronsUpDown,
  CircleHelp,
  Headset,
} from "lucide-react";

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

export const Annotate = createContext(false);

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

export function Mark({
  n,
  children,
  className = "",
  pad = 5,
}: {
  n: number;
  children: ReactNode;
  className?: string;
  pad?: number;
}) {
  const on = useContext(Annotate);
  return (
    <div className={`relative ${className}`}>
      {children}
      {on && (
        <div
          className="pointer-events-none absolute z-20 rounded-[12px] border-[3px] border-[#0c9a68]"
          style={{ inset: -pad }}
        >
          <Pin n={n} tone="good" />
        </div>
      )}
    </div>
  );
}

/* ---------- Logos ---------- */

export function SpurLogo({ size = 24, color = "#143de1" }: { size?: number; color?: string }) {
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

export function Shell({
  step,
  children,
  bookACall = true,
}: {
  step: 2 | 3;
  children: ReactNode;
  bookACall?: boolean;
}) {
  return (
    <div
      className="relative h-[1082px] w-[2000px] overflow-hidden bg-[#ebecf1] text-[13px] leading-[18px] text-[#111]"
      style={{ fontFamily: FONT }}
    >
      <div className="absolute left-[23px] top-[14px] flex h-[24px] items-center gap-[6px]">
        <SpurLogo size={22} />
        <span className="text-[14px] font-semibold">Spur</span>
      </div>

      <div className="absolute left-[955px] top-[24px] flex gap-[4px]">
        {[1, 2, 3].map((i) => (
          <span
            key={i}
            className="h-[4px] rounded-full"
            style={{
              width: i === step ? 36 : 25,
              background: i === step ? "#143de1" : i < step ? "#8fa3eb" : "#cdced3",
            }}
          />
        ))}
      </div>

      <div className="absolute right-[24px] top-0 flex h-[52px] items-center">
        {bookACall && (
          <button className="mr-[21px] flex items-center gap-[4px] font-medium">
            <CalendarDays size={14} strokeWidth={1.8} />
            Book a call
          </button>
        )}
        <CircleHelp size={15} strokeWidth={1.8} aria-label="Help" />
        <span className="mx-[12px] ml-[15px] h-[18px] w-px bg-[#d6d7dd]" />
        <img src={asset.avatar} alt="" className="h-[25px] w-[25px] rounded-full" />
        <div className="ml-[7px] mr-[8px]">
          <div className="text-[13px] font-medium leading-[15px]">Jagdish Moundekar</div>
          <div className="text-[11px] leading-[14px] text-[#66676e]">Workspace 13853 · Free</div>
        </div>
        <ChevronsUpDown size={12} className="text-[#66676e]" />
      </div>

      <div className="absolute bottom-[8px] left-[11px] right-[7px] top-[52px] rounded-[8px] border border-[#e2e3e9] bg-white" />
      <button className="absolute left-[30px] top-[68px] flex items-center gap-[4px] text-[#55565d]">
        <ChevronLeft size={13} /> Back
      </button>
      {children}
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
      className={`flex h-[35px] items-center justify-center gap-[6px] rounded-[4px] text-[13px] font-medium text-white transition-[filter] hover:brightness-95 ${className}`}
      style={{ background: tone === "spur" ? "#143de1" : "#1669ef" }}
    >
      {children}
    </button>
  );
}

export function Radio({ on }: { on: boolean }) {
  return (
    <span
      className="h-[15px] w-[15px] shrink-0 rounded-full bg-white"
      style={{ border: on ? "4.5px solid #143de1" : "1px solid #d5d6dc" }}
    />
  );
}

export function Done() {
  return (
    <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border border-[#add8bb] bg-[#e4efe6] text-[#00762d]">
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
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  hint?: string;
  optional?: boolean;
  placeholder?: string;
  icon?: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-[6px] flex items-center gap-[6px] text-[12px] font-medium leading-[16px]">
        {icon && <span className="text-[#143de1]">{icon}</span>}
        {label}
        {optional && <span className="font-normal text-[#7a7b83]">Optional</span>}
      </span>
      <input
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="h-[34px] w-full rounded-[6px] border border-[#dcdde3] bg-white px-[11px] text-[13px] outline-none placeholder:text-[#85868e] focus:border-[#143de1] focus:ring-2 focus:ring-[#e4e9fd]"
      />
      {hint && <span className="mt-[5px] block text-[11px] leading-[14px] text-[#66676e]">{hint}</span>}
    </label>
  );
}

export function ConnectHeader({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="absolute left-[498px] top-[88px] w-[684px] text-center">
      <div className="flex h-[48px] items-center justify-center gap-[22px] pl-[4px]">
        <SpurLogo size={48} />
        <span className="text-[22px] font-light text-[#8a8b92]">+</span>
        <WhatsAppLogo size={44} />
      </div>
      <h1 className="mt-[21px] text-[18px] font-semibold leading-[25px] tracking-[-0.01em]">{title}</h1>
      <p className="mt-[7px] text-[#66676e]">{sub}</p>
    </div>
  );
}

export function MetaExpert() {
  return (
    <button className="mx-auto mt-[14px] flex items-center gap-[5px] font-medium text-[#55565d]">
      <Headset size={14} /> Contact a Meta expert
    </button>
  );
}

const TABS = [
  { name: "Cart recovery", img: asset.phoneCart, text: "Bring back shoppers who left items in their cart." },
  { name: "Order updates", img: asset.phoneOrders, text: "Keep customers posted from order to doorstep." },
  { name: "AI replies", img: asset.phoneAi, text: "Your AI agent answers questions instantly, day and night." },
];

export function Phone({ initial = 0 }: { initial?: number }) {
  const [i, set] = useState(initial);
  return (
    <div className="absolute left-[1236px] top-[84px] w-[274px]">
      <img src={TABS[i].img} alt={`WhatsApp preview: ${TABS[i].name}`} className="h-[550px] w-[274px]" />
      <div className="mx-auto mt-[11px] flex h-[28px] w-[252px] rounded-[6px] bg-[#dedfe4] p-[2px] text-[11px] font-medium">
        {TABS.map((t, k) => (
          <button
            key={t.name}
            onClick={() => set(k)}
            className={`flex-1 whitespace-nowrap rounded-[5px] ${k === i ? "bg-white text-[#111]" : "text-[#55565d]"}`}
          >
            {t.name}
          </button>
        ))}
      </div>
      <p className="mx-auto mt-[15px] w-[200px] text-center text-[11px] leading-[14px] text-[#66676e]">{TABS[i].text}</p>
    </div>
  );
}
