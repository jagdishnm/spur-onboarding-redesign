import { useState } from 'react'

/* Small inline icons (no icon library needed) */
const Bag = ({ s = 18 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
    <path d="M5.5 8h13l-1.2 12.5H6.7L5.5 8z" stroke="#143DE1" strokeWidth="2" strokeLinejoin="round" />
    <path d="M9 8V6.5a3 3 0 0 1 6 0V8" stroke="#143DE1" strokeWidth="2" />
    <path d="M9.3 13.5c1.4 1.6 4 1.6 5.4 0" stroke="#143DE1" strokeWidth="2" strokeLinecap="round" />
  </svg>
)
const WhatsApp = ({ s = 34 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="11" fill="#25D366" />
    <path d="M8.6 7.4c.4-.4 1-.4 1.3 0l1.1 1.6c.3.4.2.9-.1 1.2l-.6.6c.6 1.3 1.6 2.3 2.9 2.9l.6-.6c.3-.3.8-.4 1.2-.1l1.6 1.1c.4.3.4.9 0 1.3l-.8.8c-.7.7-1.8.8-2.7.3-2.2-1.2-4-3-5.2-5.2-.5-.9-.4-2 .3-2.7z" fill="#fff" />
  </svg>
)
const Check = () => <span className="num done">✓</span>

const STEPS = ['agent', 'number', 'connect', 'live']

function Shell({ step, onBack, children }) {
  const i = STEPS.indexOf(step)
  return (
    <div className="shell">
      <div className="topbar">
        <div className="logo"><Bag /> Spur</div>
        <div className="progress">
          {[0, 1, 2].map(n => <span key={n} className={n < Math.min(i, 2) ? 'done' : n === Math.min(i, 2) ? 'now' : ''} />)}
        </div>
        <div className="top-right">
          <span>Book a call</span>
          <span className="user"><i className="avatar" /><span>Jagdish Moundekar<small>Workspace 13853 · Free</small></span></span>
        </div>
      </div>
      <main className="panel">
        {onBack && <button className="back" onClick={onBack}>‹ Back</button>}
        {children}
      </main>
    </div>
  )
}

function Phone({ msgs }) {
  return (
    <div className="phone">
      <div className="screen">
        <header><i />Your store</header>
        <div className="wa-msgs">
          {msgs.map((m, k) => (
            <div key={k} className={'wa' + (m.me ? ' me' : '')}>{m.t}{m.cta && <a>{m.cta}</a>}</div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ---------- 1 · Agent setup: honest about 0 posts, learns from 3 answers ---------- */
function answerFrom(q, info) {
  const s = q.toLowerCase()
  if (/(ship|deliver|delivery|pune|days)/.test(s)) return info.delivery ? `Yes! ${info.delivery}.` : null
  if (/(return|refund|exchange)/.test(s)) return info.returns ? `Of course. ${info.returns}.` : null
  if (/(sell|product|have|make)/.test(s)) return info.sell ? `We sell ${info.sell.charAt(0).toLowerCase() + info.sell.slice(1)}.` : null
  return null
}

function AgentSetup({ info, setInfo, onNext }) {
  const [thread, setThread] = useState([
    { me: true, t: 'Do you deliver to Pune?' },
  ])
  const [q, setQ] = useState('')
  const ask = text => {
    if (!text.trim()) return
    const a = answerFrom(text, info)
    setThread(t => [...t, { me: true, t: text }, { me: false, t: a || "I don't know that yet. Add it to your answers and I'll learn it.", ok: !!a }])
    setQ('')
  }
  const first = answerFrom('Do you deliver to Pune?', info)
  const shown = [thread[0], { me: false, t: first || "I don't know yet. Fill in Delivery on the left.", ok: !!first }, ...thread.slice(1)]
  const set = k => e => setInfo({ ...info, [k]: e.target.value })

  return (
    <>
      <h1 style={{ marginTop: 4 }}>Set up your agent</h1>
      <p className="sub" style={{ marginTop: 4 }}>Choose how it sounds, what it follows and what it can do.<br />Your chat answers again after every change.</p>
      <div className="stage" style={{ marginTop: 18 }}>
        <div className="col left">
          <div className="credits">
            <div className="gift">🎁</div>
            <div><b>700</b><strong style={{ fontSize: 13 }}>free AI credits</strong><p>Your 14-day trial starts today. Use them to test and go live.</p></div>
          </div>
          <div className="found">
            <h3>We found 0 posts on @stories.alongtheway</h3>
            <p>Answer 3 quick questions so your agent has something to say.</p>
            <label className="field">What do you sell?<input value={info.sell} onChange={set('sell')} /></label>
            <label className="field">Delivery<input value={info.delivery} onChange={set('delivery')} /></label>
            <label className="field">Returns<input value={info.returns} onChange={set('returns')} /></label>
            <button className="link" style={{ alignSelf: 'flex-start', fontSize: 12 }}>Upload a catalog instead</button>
          </div>
          <div className="row-select">Voice &amp; tone
            <select defaultValue="Friendly"><option>Friendly</option><option>Professional</option><option>Direct</option></select>
          </div>
          <button className="btn full" onClick={onNext}>Next: go live</button>
          <button className="muted-link">Skip for now</button>
        </div>
        <div className="preview">
          <span className="preview-label">Live test</span>
          <div className="thread">
            {shown.map((m, k) => <div key={k} className={'bubble ' + (m.me ? 'me' : 'bot')}>{m.t}</div>)}
            {shown.some(m => m.ok) && <span className="source">✓ Answered from your answers</span>}
          </div>
          <span className="preview-label">Try asking</span>
          <div className="chips">
            {['What do you sell?', 'Can I return it?', 'Do you do gift wrapping?'].map(c => <button key={c} className="chip" onClick={() => ask(c)}>{c}</button>)}
          </div>
          <form className="ask" onSubmit={e => { e.preventDefault(); ask(q) }}>
            <input placeholder="Ask anything a customer would…" value={q} onChange={e => setQ(e.target.value)} />
            <button aria-label="Send">↑</button>
          </form>
        </div>
      </div>
    </>
  )
}

/* ---------- 2 · One plain question instead of provider jargon ---------- */
const NUMBER_OPTIONS = [
  { id: 'new', t: "No, it's a new number", d: 'A SIM that has never had WhatsApp. Fastest, about 3 minutes.', tag: 'Recommended' },
  { id: 'app', t: 'Yes, I use the WhatsApp Business app', d: 'You or your team reply from a phone today. You can keep doing that.' },
  { id: 'other', t: 'Yes, with another company', d: "Like Wati or Interakt. We'll guide you to move it." },
]
const cartMsgs = [{ t: 'Hi Priya, you left something behind 👀 Linen Overshirt · ₹2,499', cta: 'Complete my order' }, { t: 'Use COMEBACK10 for 10% off, today only.' }]

function NumberType({ choice, setChoice, onNext }) {
  return (
    <div className="stage">
      <div className="col">
        <div className="pair"><Bag s={34} /> + <WhatsApp /></div>
        <h1>Is this number on WhatsApp right now?</h1>
        <p className="sub">Pick one. We'll set up the rest.</p>
        <div className="credit-pill"><div className="gift" style={{ width: 24, height: 24, fontSize: 12 }}>₹</div><div><b>Get ₹100 in free credits</b><p>Your first messages to customers are on us.</p></div></div>
        {NUMBER_OPTIONS.map(o => (
          <button key={o.id} className={'choice' + (choice === o.id ? ' on' : '')} onClick={() => setChoice(o.id)}>
            <i className="radio" />
            <div><b>{o.t}</b><span>{o.d}</span></div>
            {o.tag && <em className="tag">{o.tag}</em>}
          </button>
        ))}
        <button className="btn full" onClick={onNext}>Continue</button>
        <button className="muted-link">Contact a Meta expert</button>
      </div>
      <Phone msgs={cartMsgs} />
    </div>
  )
}

/* ---------- 3 · Two pre-filled steps, tips for Meta's window ---------- */
function Connect({ biz, setBiz, failedAt, onOpenMeta, onHelp }) {
  const set = k => e => setBiz({ ...biz, [k]: e.target.value })
  if (failedAt) {
    return (
      <div className="stage">
        <div className="col">
          <div className="pair"><Bag s={34} /> + <WhatsApp /></div>
          <h1>Pick up where you left off</h1>
          <p className="sub">Your details are saved. Nothing to fill in again.</p>
          <div className="card">
            <div className="step"><div className="step-head"><Check /><div className="grow">Your business<small>{biz.name} · {biz.website || 'No website'}</small></div></div></div>
            <div className="step"><div className="step-head"><Check /><div className="grow">Your number<small>{biz.phone}</small></div></div></div>
            <div className="step"><div className="step-head"><span className="num err">!</span><div className="grow">Meta's window<small style={{ color: 'var(--red)' }}>Closed at “{failedAt}”</small></div></div></div>
          </div>
          <div className="error"><b>Meta's window closed at “{failedAt}”</b><p>Resume and we'll take you straight back to that step.</p></div>
          <button className="btn wide" onClick={onOpenMeta}>Resume in Meta</button>
          <span style={{ fontSize: 13, color: 'var(--gray)' }}>Stuck? <button className="link" onClick={onHelp}>Chat with us</button></span>
        </div>
        <Phone msgs={cartMsgs} />
      </div>
    )
  }
  return (
    <div className="stage">
      <div className="col">
        <div className="pair"><Bag s={34} /> + <WhatsApp /></div>
        <h1>Almost there</h1>
        <p className="sub">Check 2 things, then log in to Meta. About 3 minutes.</p>
        <div className="card">
          <div className="step">
            <div className="step-head"><span className="num on">1</span><div className="grow">Your business<small>We filled this in from your sign-up</small></div></div>
            <div className="step-body">
              <label className="field">Business name<input value={biz.name} onChange={set('name')} /></label>
              <label className="field"><span>Website<span className="opt">Optional</span></span><input value={biz.website} onChange={set('website')} />
                <span className="hint ok">No website? Your Instagram works.</span></label>
              <div className="span note">{biz.email} · India <button className="link" style={{ fontSize: 12 }}>Edit</button></div>
            </div>
          </div>
          <div className="step">
            <div className="step-head"><span className="num on">2</span><div className="grow">Your number<small>We'll send a 6-digit code to verify it</small></div></div>
            <div className="step-body"><label className="field span">WhatsApp number<input value={biz.phone} onChange={set('phone')} /></label></div>
          </div>
        </div>
        <div className="tips">
          <b>In Meta's window</b>
          <ol>
            <li>Log in with the Facebook account that runs your business page</li>
            <li>Pick your business (or create one)</li>
            <li>Choose “Create new WhatsApp Business account”</li>
          </ol>
          <p>If Meta asks for access, we'll tell you exactly what to fix.</p>
        </div>
        <button className="btn wide" onClick={onOpenMeta}>Continue with Facebook</button>
        <button className="muted-link" onClick={onHelp}>Need help? Chat with us</button>
      </div>
      <Phone msgs={cartMsgs} />
    </div>
  )
}

/* ---------- Simulated Meta window (stands in for Meta's embedded signup) ---------- */
const META_STEPS = ['Log in', 'Choose your business', 'Add phone number', 'Verify code']
function MetaWindow({ start, onClose, onDone }) {
  const [i, setI] = useState(start)
  const last = i === META_STEPS.length - 1
  return (
    <div className="overlay">
      <div className="meta">
        <div className="meta-bar"><span>facebook.com · WhatsApp signup</span><button onClick={() => onClose(META_STEPS[i], i)} aria-label="Close">×</button></div>
        <div className="meta-body">
          <span className="meta-steps">Step {i + 1} of {META_STEPS.length}</span>
          <h2>{META_STEPS[i]}</h2>
          <button className="btn fb full" onClick={() => (last ? onDone() : setI(i + 1))}>{last ? 'Finish' : 'Next'}</button>
          <p className="sim-tip">Prototype: close this window (×) to see how Spur resumes from the same step.</p>
        </div>
      </div>
    </div>
  )
}

function Help({ failedAt, onClose }) {
  return (
    <aside className="help">
      <header><Bag s={22} /><div><b>Spur support</b><small>● Online · replies in ~2 min</small></div><button onClick={onClose} aria-label="Close">×</button></header>
      <div className="help-body">
        <span className="context">Shared with the team: Workspace 13853{failedAt ? ` · stopped at “${failedAt}”` : ' · on WhatsApp setup'}</span>
        <div className="bubble bot" style={{ maxWidth: '100%' }}>Hi Jagdish 👋 {failedAt ? `We can see Meta's window closed at “${failedAt}”.` : 'Setting up WhatsApp?'} Want us to walk you through it?</div>
        <div className="chips"><button className="chip" style={{ color: 'var(--blue)', borderColor: 'var(--blue)' }}>Guide me step by step</button><button className="chip" style={{ color: 'var(--blue)', borderColor: 'var(--blue)' }}>Call me</button></div>
        <div className="ask"><input placeholder="Type a message…" /><button>↑</button></div>
      </div>
    </aside>
  )
}

function Live({ biz, onRestart }) {
  return (
    <div className="stage">
      <div className="col">
        <div className="pair"><Bag s={34} /> + <WhatsApp /></div>
        <h1>You're live on WhatsApp</h1>
        <div className="live"><div style={{ flex: 1 }}><b>Customers can now message {biz.phone}</b><span>Your AI agent replies for you.</span></div><button className="btn">Send a test message</button></div>
        <button className="muted-link" onClick={onRestart}>Restart prototype</button>
      </div>
      <Phone msgs={[{ me: true, t: 'Do you deliver to Pune?' }, { t: 'Yes! All India in 3–5 days, free above ₹999.' }]} />
    </div>
  )
}

export default function App() {
  const [step, setStep] = useState('agent')
  const [info, setInfo] = useState({ sell: 'Handmade journals and notebooks', delivery: 'We deliver across India in 3–5 days, free above ₹999', returns: 'You have 7 days for an easy return' })
  const [choice, setChoice] = useState('new')
  const [biz, setBiz] = useState({ name: 'Notes From Life', website: 'instagram.com/stories.alongtheway', email: 'jagdishnmoundekar@gmail.com', phone: '+91 77219 90086' })
  const [meta, setMeta] = useState(null) // index of Meta step to open at, or null
  const [failed, setFailed] = useState(null) // { label, index } where the window was closed
  const [help, setHelp] = useState(false)

  const go = s => { setStep(s); setHelp(false); setMeta(null) }
  const jump = s => {
    if (s === 'error') { go('connect'); setFailed({ label: 'Add phone number', index: 2 }); return }
    setFailed(null); go(s)
  }
  const back = { number: 'agent', connect: 'number' }[step]
  const current = step === 'connect' && failed ? 'error' : step

  return (
    <Shell step={step} onBack={back ? () => go(back) : null}>
      {step === 'agent' && <AgentSetup info={info} setInfo={setInfo} onNext={() => go('number')} />}
      {step === 'number' && <NumberType choice={choice} setChoice={setChoice} onNext={() => go('connect')} />}
      {step === 'connect' && (
        <Connect biz={biz} setBiz={setBiz} failedAt={failed?.label}
          onOpenMeta={() => setMeta(failed ? failed.index : 0)} onHelp={() => setHelp(true)} />
      )}
      {step === 'live' && <Live biz={biz} onRestart={() => jump('agent')} />}
      {help && <Help failedAt={failed?.label} onClose={() => setHelp(false)} />}
      {meta !== null && (
        <MetaWindow start={meta}
          onClose={(label, index) => { setMeta(null); setFailed({ label, index }) }}
          onDone={() => { setMeta(null); setFailed(null); setStep('live') }} />
      )}
      <nav className="review" aria-label="Jump to screen">
        <em>Redesign</em>
        {[['agent', '1 Agent'], ['number', '2 Number'], ['connect', '3 Connect'], ['error', '4 Window closed'], ['live', '5 Live']].map(([k, l]) => (
          <button key={k} className={current === k ? 'on' : ''} onClick={() => jump(k)}>{l}</button>
        ))}
      </nav>
    </Shell>
  )
}
