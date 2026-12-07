import type { ReactNode } from "react";
import { ArrowRight, Check, ChevronRight, X } from "lucide-react";
import { Annotate } from "./annotate";
import { asset, FONT, Pin } from "./spur";

const RED = "#d81f2c";
const GREEN = "#08835a";

export type Box = { n: number; x: number; y: number; w: number; h: number };

function Tag({ bad, children }: { bad?: boolean; children: ReactNode }) {
  return (
    <span
      className="inline-flex items-center gap-[14px] rounded-full px-[34px] py-[20px] text-[36px] font-semibold leading-[44px]"
      style={{ background: bad ? "#fdeaea" : "#e4f5ee", color: bad ? RED : GREEN }}
    >
      {bad ? <X size={34} strokeWidth={2.6} /> : <Check size={34} strokeWidth={2.8} />}
      {children}
    </span>
  );
}

export function RowBoard({
  no,
  title,
  bad,
  good,
  today,
  boxes,
  fixes,
  children,
}: {
  no: string;
  title: string;
  bad: string;
  good: string;
  today: number;
  boxes: Box[];
  fixes: [number, string, string][];
  children: ReactNode;
}) {
  return (
    <div className="w-[4288px] rounded-[40px] bg-white p-[88px] text-[#111]" style={{ fontFamily: FONT }}>
      <div className="flex items-center gap-[32px]">
        <span className="flex h-[104px] w-[104px] items-center justify-center rounded-[24px] bg-[#111] text-[44px] font-bold text-white">{no}</span>
        <h2 className="mr-[52px] text-[70px] font-bold leading-[84px] tracking-[-0.02em]">{title}</h2>
        <Tag bad>{bad}</Tag>
        <ArrowRight size={44} className="text-[#7a7b83]" />
        <Tag>{good}</Tag>
      </div>

      <div className="mt-[56px] flex">
        <div>
          <Label bad>Today</Label>
          <div className="relative h-[1082px] w-[2000px] outline outline-1 outline-[#dcdde3]">
            <img src={asset.today[today]} alt={`Today: ${title}`} className="h-full w-full" />
            {boxes.map((b, i) => (
              <div
                key={i}
                className="absolute rounded-[12px] border-[3px] border-[#e5202e]"
                style={{ left: b.x - 5, top: b.y - 5, width: b.w + 10, height: b.h + 10 }}
              >
                <Pin n={b.n} tone="bad" />
              </div>
            ))}
          </div>
        </div>
        <div className="flex w-[112px] items-center justify-center pt-[80px]">
          <span className="flex h-[88px] w-[88px] items-center justify-center rounded-full bg-[#111] text-white">
            <ArrowRight size={44} strokeWidth={2.4} />
          </span>
        </div>
        <div>
          <Label>Redesign</Label>
          <div className="outline outline-1 outline-[#dcdde3]">
            <Annotate.Provider value={true}>{children}</Annotate.Provider>
          </div>
        </div>
      </div>

      <div className="mt-[56px] grid grid-cols-3 gap-[32px]">
        {fixes.map(([n, before, after]) => (
          <div key={n} className="flex items-center gap-[28px] rounded-[28px] bg-[#f5f6f8] px-[32px] py-[30px]">
            <span className="flex h-[66px] w-[66px] shrink-0 items-center justify-center rounded-full bg-[#111] text-[30px] font-bold text-white">{n}</span>
            <div>
              <div className="flex items-center gap-[14px] text-[30px] leading-[40px]" style={{ color: RED }}>
                <X size={28} /> {before}
              </div>
              <div className="mt-[4px] flex items-center gap-[14px] text-[36px] font-semibold leading-[46px]" style={{ color: GREEN }}>
                <Check size={30} strokeWidth={2.8} /> {after}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Label({ bad, children }: { bad?: boolean; children: ReactNode }) {
  return (
    <div
      className="mb-[24px] w-fit rounded-full px-[26px] py-[10px] text-[28px] font-bold leading-[36px]"
      style={{ background: bad ? "#fdeaea" : "#e4f5ee", color: bad ? RED : GREEN }}
    >
      {children}
    </div>
  );
}

const JOURNEY: [string, number, string][] = [
  ["Sign up", 0, ""],
  ["Company", 0, ""],
  ["Add a source", 0, ""],
  ["Set up agent", 3, "01"],
  ["Pick channel", 0, ""],
  ["Number type", 2, "02"],
  ["Meta checks", 3, "03"],
  ["Meta window", 3, "04"],
  ["Live", 0, ""],
];

export function OverviewBoard() {
  const stats = [
    ["11", "problems", "#fdeaea", RED],
    ["4", "screens fixed", "#e4f5ee", GREEN],
    ["0", "new screens", "#f1f3fe", "#143de1"],
  ];
  return (
    <div className="w-[4288px] rounded-[40px] bg-white p-[88px] text-[#111]" style={{ fontFamily: FONT }}>
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[34px] font-semibold text-[#143de1]">Spur onboarding redesign</div>
          <h1 className="mt-[24px] text-[92px] font-bold leading-[104px] tracking-[-0.025em]">New brands get stuck before their AI agent ever helps them.</h1>
          <p className="mt-[20px] text-[38px] leading-[50px] text-[#55565d]">
            Tested as a brand-new seller with only an Instagram page (0 posts), from sign-up to WhatsApp.
          </p>
        </div>
        <div className="flex gap-[28px]">
          {stats.map(([n, l, bg, c]) => (
            <div key={l} className="w-[324px] rounded-[32px] px-[44px] py-[34px]" style={{ background: bg, color: c }}>
              <div className="text-[120px] font-bold leading-[132px]">{n}</div>
              <div className="text-[34px] font-semibold leading-[44px]">{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-[64px] flex items-center gap-[10px]">
        {JOURNEY.map(([name, p, row], i) => (
          <div key={name} className="contents">
            {i > 0 && <ChevronRight size={36} className="shrink-0 text-[#a0a1a9]" />}
            <div className="h-[142px] flex-1 rounded-[22px] px-[28px] pt-[26px]" style={{ background: p ? "#fdeaea" : "#f5f6f8" }}>
              <div className={`text-[34px] font-semibold leading-[42px] ${p ? "" : "text-[#7a7b83]"}`}>{name}</div>
              {p ? (
                <div className="mt-[8px] flex items-center gap-[14px] text-[24px] leading-[36px]">
                  <span className="rounded-full px-[16px] font-semibold text-white" style={{ background: RED }}>
                    {p} problems
                  </span>
                  Row {row}
                </div>
              ) : (
                <Check size={30} className="mt-[10px] text-[#7a7b83]" />
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-[56px] flex items-center justify-between rounded-[32px] bg-[#f1f3fe] px-[44px] py-[40px]">
        <div>
          <div className="text-[28px] font-semibold text-[#143de1]">Goal</div>
          <div className="text-[46px] font-bold leading-[58px] tracking-[-0.01em]">First real AI reply in under 5 minutes</div>
        </div>
        <div className="flex gap-[26px]">
          {["Be honest about what the agent knows", "Ask only what Meta needs", "Never make them start over"].map((t, i) => (
            <div key={t} className="flex items-center gap-[20px] rounded-[20px] bg-white px-[26px] py-[22px] text-[34px] font-semibold">
              <span className="flex h-[50px] w-[50px] items-center justify-center rounded-full bg-[#143de1] text-[26px] text-white">{i + 1}</span>
              {t}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
