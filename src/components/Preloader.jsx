import { useEffect, useState } from 'react'

const lines = [
  { id:'pl1', text:'$ initializing arif.dev...', dim:true },
  { id:'pl2', text:'$ loading — React, Three.js, WebGL', dim:true },
  { id:'pl3', text:'$ credentials verified — JEE Advanced ✓', dim:true },
  { id:'pl4', text:'$ Harvard HPAIR delegate ✓', dim:true },
  { id:'pl5', text:'$ Zeneta Technologies founding intern ✓', dim:true },
  { id:'pl6', text:'$ welcome, visitor. 👋', dim:false },
]

export default function Preloader({ onDone }) {
  const [visible, setVisible] = useState([])
  const [showName, setShowName] = useState(false)
  const [showBar, setShowBar] = useState(false)
  const [barFill, setBarFill] = useState(false)
  const [hiding, setHiding] = useState(false)

  useEffect(() => {
    const delays = [0, 300, 580, 840, 1080, 1320]
    delays.forEach((d, i) => setTimeout(() => setVisible(v => [...v, i]), d))
    setTimeout(() => setShowName(true), 1580)
    setTimeout(() => { setShowBar(true); setTimeout(() => setBarFill(true), 60) }, 1620)
    setTimeout(() => { setHiding(true); setTimeout(onDone, 900) }, 3400)
  }, [])

  return (
    <div id="preloader" className={hiding ? 'hide' : ''}>
      <div className="font-mono text-[12px] tracking-wider leading-[1.9] w-[min(480px,85vw)]">
        {lines.map((l, i) => (
          <span key={l.id}
            className={`pre-line block${visible.includes(i) ? ' in' : ''}${l.dim ? ' opacity-40' : ''}`}
            style={{color:'var(--neon)'}}>
            {l.text}
          </span>
        ))}
      </div>

      <div className={`font-serif text-[clamp(2.2rem,7vw,5rem)] tracking-tight mt-8 transition-all duration-700${showName ? ' opacity-100 translate-y-0' : ' opacity-0 translate-y-5'}`}
        style={{color:'var(--cream)'}}>
        Mohammad <em className="italic" style={{color:'var(--neon)'}}>Arif</em>
      </div>

      {showBar && (
        <div className="w-[min(480px,85vw)] h-px mt-6"
          style={{background:'rgba(200,240,96,.1)'}}>
          <div className="h-full transition-all duration-[1700ms] ease-[cubic-bezier(.4,0,.2,1)]"
            style={{width: barFill ? '100%' : '0%',
                    background:'var(--neon)',
                    boxShadow:'0 0 12px var(--neon)'}}/>
        </div>
      )}
    </div>
  )
}
