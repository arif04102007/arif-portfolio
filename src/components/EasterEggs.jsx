import { useEffect, useState } from 'react'

const COMMANDS = {
  arif: {
    lines: ['// you found me 👀', 'JEE Advanced · Harvard HPAIR · Founding Intern', "all before 19. what's your excuse?"],
    color: 'var(--neon)'
  },
  override: { breach: true },
  exit: { exitBreach: true },
  memory: {
    lines: ['// memory fragment #001', '2am. laptop fan screaming.', 'abyss.js line 847. undefined is not a function.', 'fixed it at 4am. shipped at 5.', '// this is what i do for fun.'],
    color: 'var(--neon)'
  },
  void: {
    lines: ['// entering the void...', '> no tutorials here.', '> no stack overflow.', '> just you, the spec, and silence.', "// that's where the real building happens."],
    color: '#888'
  },
  beyond: {
    lines: ['// classified transmission', 'harvard. bangalore. jee. 18 years old.', 'most people spend 18 figuring out what they want.', 'i already know.', '// watch.'],
    color: 'var(--neon)'
  },
}

function playTick(freq = 440) {
  try {
    const ac = new (window.AudioContext || window.webkitAudioContext)()
    const o = ac.createOscillator(), g = ac.createGain()
    o.connect(g); g.connect(ac.destination)
    o.frequency.value = freq; o.type = 'sine'
    g.gain.setValueAtTime(.035, ac.currentTime)
    g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + .022)
    o.start(ac.currentTime); o.stop(ac.currentTime + .022)
  } catch(e) {}
}

function playBreach() {
  try {
    const ac = new (window.AudioContext || window.webkitAudioContext)()
    ;[80, 160, 60].forEach((freq, i) => {
      const o = ac.createOscillator(), g = ac.createGain()
      o.connect(g); g.connect(ac.destination)
      o.type = 'sawtooth'; o.frequency.value = freq
      g.gain.setValueAtTime(.06, ac.currentTime + i * .1)
      g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + i * .1 + .3)
      o.start(ac.currentTime + i * .1); o.stop(ac.currentTime + i * .1 + .3)
    })
  } catch(e) {}
}

export default function EasterEggs({ breach, setBreach }) {
  const [popup, setPopup] = useState(null)
  const [buf, setBuf] = useState('')

  useEffect(() => {
    const onKey = e => {
      // Only capture printable letters — arrows, space, etc. are left alone for scrolling
      if (e.key.length !== 1 || !/[a-z]/i.test(e.key)) return
      const next = (buf + e.key.toLowerCase()).slice(-12)
      setBuf(next)
      for (const [cmd, action] of Object.entries(COMMANDS)) {
        if (next.endsWith(cmd)) {
          if (action.breach)      { setBreach(true);  playBreach(); setBuf(''); return }
          if (action.exitBreach)  { setBreach(false); setBuf(''); return }
          if (action.lines) {
            setPopup({ lines: action.lines, color: action.color })
            setTimeout(() => setPopup(null), 5000)
            setBuf(''); return
          }
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [buf])

  useEffect(() => {
    const onEnter = () => playTick(1100)
    const els = document.querySelectorAll('a, .work-row, .cred-card, .stat-card')
    els.forEach(el => el.addEventListener('mouseenter', onEnter))
    return () => els.forEach(el => el.removeEventListener('mouseenter', onEnter))
  }, [])

  return (
    <>
      {/* Breach overlay */}
      {breach && (
        <>
          <div className="fixed inset-0 z-[7999] pointer-events-none"
            style={{background:'rgba(255,0,30,.035)'}}/>
          <div className="fixed bottom-8 right-8 z-[8500] font-mono text-[.73rem] leading-[1.95] tracking-wider rounded-xl p-6 w-80 breach-terminal-in"
            style={{background:'#0a0000', border:'1px solid #ff2244', color:'#ff2244',
                    boxShadow:'0 0 50px rgba(255,34,68,.18)'}}>
            <div className="text-[.78rem] tracking-[.1em] mb-3" style={{color:'#ff6677'}}>⚠ SYSTEM BREACH DETECTED</div>
            <div>// operator: Mohammad Arif Abdullah</div>
            <div>// clearance: FOUNDING INTERN</div>
            <div>// harvard hpair delegate ✓</div>
            <div>// jee advanced qualified ✓</div>
            <div>// projects online: 5</div>
            <div>// status: <span style={{color:'#ff6677'}}>unstoppable</span></div>
            <div className="mt-2.5" style={{color:'rgba(255,34,68,.35)'}}>// type "exit" to restore</div>
            <button onClick={() => setBreach(false)}
              className="mt-4 text-[.62rem] tracking-[.1em] uppercase px-3.5 py-1.5 rounded-lg transition-colors duration-200 hover:opacity-80"
              style={{border:'1px solid rgba(255,34,68,.22)', color:'rgba(255,34,68,.45)', background:'transparent', cursor:'pointer'}}>
              × EXIT BREACH MODE
            </button>
          </div>
        </>
      )}

      {/* Easter egg popup */}
      {popup && (
        <div className="easter-popup fixed bottom-8 left-1/2 font-mono text-[.76rem] tracking-wider text-center rounded-xl px-9 py-6 z-[9990]"
          style={{background:'#080808', border:`1px solid ${popup.color}`,
                  color:popup.color, boxShadow:`0 0 40px ${popup.color}20`,
                  transform:'translateX(-50%)'}}>
          {popup.lines.map((l, i) => (
            <div key={i} style={{opacity: i === 0 || i === popup.lines.length-1 ? .4 : 1}}>{l}</div>
          ))}
        </div>
      )}

      {/* Subtle hint */}
      <div className="fixed bottom-6 left-7 z-50 font-mono text-[.48rem] tracking-[.16em] uppercase pointer-events-none select-none"
        style={{color:'rgba(237,232,223,0.06)'}}>
        try typing something...
      </div>
    </>
  )
}
