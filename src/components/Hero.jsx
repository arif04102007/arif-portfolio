import { useState, useEffect } from 'react'
import HeroCanvas from './HeroCanvas'

export default function Hero({ started }) {
  const [show, setShow] = useState({ eyebrow:false, w1:false, w2:false, w3:false, sub:false, cta:false, scroll:false })

  useEffect(() => {
    if (!started) return
    setTimeout(() => setShow(s=>({...s,eyebrow:true})), 80)
    setTimeout(() => setShow(s=>({...s,w1:true})), 240)
    setTimeout(() => setShow(s=>({...s,w2:true})), 380)
    setTimeout(() => setShow(s=>({...s,w3:true})), 520)
    setTimeout(() => setShow(s=>({...s,sub:true})), 760)
    setTimeout(() => setShow(s=>({...s,cta:true})), 920)
    setTimeout(() => setShow(s=>({...s,scroll:true})), 1180)
  }, [started])

  const slide = v => ({
    display: 'block', overflow: 'hidden',
    transform: v ? 'translateY(0)' : 'translateY(110%)',
    transition: 'transform 1s cubic-bezier(.16,1,.3,1)',
  })

  const fade = (v, delay='0s') => ({
    transition: `opacity .9s ease ${delay}, transform .9s ease ${delay}`,
    opacity: v ? 1 : 0,
    transform: v ? 'translateY(0)' : 'translateY(18px)',
  })

  return (
    <section id="hero" className="relative w-screen min-h-screen flex flex-col justify-end px-8 md:px-16 pb-16 overflow-hidden">
      <HeroCanvas started={started} />

      {/* gradient vignette bottom */}
      <div className="absolute inset-0 pointer-events-none z-[5]"
        style={{background:'radial-gradient(ellipse 120% 80% at 50% 60%, transparent 30%, rgba(8,8,8,.7) 100%)'}}/>

      {/* Centered name */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center z-10 pointer-events-none w-full px-6">
        <div className="text-[.6rem] tracking-[.3em] uppercase mb-8" style={{...fade(show.eyebrow), color:'var(--neon)'}}>
          Creative Developer · CS Student · Bangalore
        </div>
        <h1 className="font-serif leading-[.84] tracking-tight" style={{fontSize:'clamp(3.5rem,14vw,13rem)'}}>
          <span className="block overflow-hidden"><span style={slide(show.w1)}>Mohammad</span></span>
          <span className="block overflow-hidden"><span style={slide(show.w2)}>Arif</span></span>
          <span className="block overflow-hidden">
            <span style={{...slide(show.w3), color:'var(--neon)', fontStyle:'italic'}}>Abdullah</span>
          </span>
        </h1>
      </div>

      {/* Bottom row */}
      <div className="relative z-10 flex items-end justify-between gap-8 flex-wrap">
        <div style={fade(show.sub, '.1s')}>
          <p className="text-[.9rem] leading-[2] max-w-[30ch]"
            style={{color:'rgba(237,232,223,0.4)'}}>
            <strong style={{color:'var(--cream)', fontWeight:400}}>Most people my age scroll.</strong><br/>
            I build. First-year CS — doing things<br/>that shouldn't be possible yet.
          </p>
          <div className="flex items-center gap-5 mt-8" style={fade(show.cta, '.2s')}>
            <a href="#work"
              className="inline-flex items-center gap-2.5 text-[.72rem] tracking-[.1em] uppercase no-underline rounded-full px-7 py-3.5 transition-all duration-300 hover:opacity-90"
              style={{background:'var(--neon)', color:'#000', fontWeight:500, boxShadow:'0 0 40px rgba(200,240,96,.18)'}}>
              See my work
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                <path d="M2 10L10 2M10 2H5M10 2V7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
              </svg>
            </a>
            <a href="#about"
              className="text-[.72rem] tracking-[.1em] uppercase no-underline transition-all duration-300 hover:opacity-80"
              style={{color:'rgba(237,232,223,0.3)', borderBottom:'1px solid rgba(237,232,223,0.12)', paddingBottom:'2px'}}>
              About me
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex flex-col items-center gap-3 mb-1" style={{opacity: show.scroll ? 1 : 0, transition:'opacity .8s ease'}}>
          <span className="text-[.5rem] tracking-[.3em] uppercase" style={{color:'rgba(237,232,223,0.15)', writingMode:'vertical-rl'}}>Scroll</span>
          <div className="w-px h-16 scroll-line-anim"
            style={{background:'linear-gradient(to bottom, var(--neon), transparent)'}}/>
        </div>
      </div>
    </section>
  )
}
