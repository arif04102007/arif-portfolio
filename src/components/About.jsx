export default function About() {
  const stats = [
    ['944', 'Board Score'],
    ['5+',  'Projects Shipped'],
    ['18',  'Years Old'],
    ['∞',   'Ideas Queued'],
  ]

  return (
    <section id="about" style={{borderTop:'1px solid var(--border)'}}>
      <div className="container-xl"
        style={{paddingTop:'clamp(6rem,10vw,11rem)', paddingBottom:'clamp(6rem,10vw,11rem)'}}>

        <p className="reveal flex items-center gap-3 text-[.6rem] tracking-[.28em] uppercase mb-12"
          style={{color:'var(--neon)'}}>
          <span className="w-7 h-px" style={{background:'var(--neon)'}}/>About me
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-40 items-start">

          {/* Photo */}
          <div className="reveal-left flex justify-center lg:justify-start">
            <div className="relative" style={{width:'clamp(230px,52%,360px)'}}>
              {/* Neon border glow */}
              <div className="absolute rounded-[1.25rem] z-0"
                style={{inset:'-1px', background:'linear-gradient(135deg, var(--neon) 0%, transparent 50%, rgba(200,240,96,.1) 100%)'}}/>
              <img src="/arif_photo.png" alt="Mohammad Arif Abdullah"
                className="relative z-10 w-full block rounded-[1.15rem]"
                style={{filter:'grayscale(15%) contrast(1.06) brightness(.94)',
                        border:'2px solid var(--bg)'}}/>
              {/* Badge */}
              <div className="absolute z-20 flex items-center gap-2 px-4 py-2 rounded-full"
                style={{bottom:'-14px', right:'-14px',
                        background:'var(--neon)', color:'#000',
                        boxShadow:'0 0 36px rgba(200,240,96,.35)'}}>
                <span className="w-[6px] h-[6px] rounded-full glow-dot" style={{background:'#000'}}/>
                <span className="text-[.68rem] font-medium tracking-[.08em] uppercase">Arif · 18</span>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="reveal">
            <h2 className="font-serif leading-[1.06] mb-10"
              style={{fontSize:'clamp(1.9rem,3.8vw,3.4rem)'}}>
              I like making browsers do things<br/>
              they <em className="italic" style={{color:'var(--neon)'}}>probably</em> shouldn't.
            </h2>

            <p className="text-[.9rem] leading-[2.1] mb-6"
              style={{color:'rgba(237,232,223,0.45)'}}>
              I'm <span style={{color:'var(--cream)'}}>Mohammad Arif Abdullah</span> — first-year CS,
              based in <span style={{color:'var(--cream)'}}>Bangalore</span>.
              Cleared <span style={{color:'var(--cream)'}}>JEE Advanced</span>,
              scored <span style={{color:'var(--cream)'}}>944/1000</span> in boards,
              became a <span style={{color:'var(--cream)'}}>Founding Intern at Zeneta Technologies</span>,
              and got selected as a <span style={{color:'var(--cream)'}}>Harvard HPAIR delegate 2026</span> —
              all while building games at 2am.
            </p>

            <p className="text-[.9rem] leading-[2.1] mb-14" style={{color:'rgba(237,232,223,0.35)'}}>
              I didn't ask if I was ready. I just shipped.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[1rem]"
              style={{border:'1px solid var(--border)', background:'var(--border)'}}>
              {stats.map(([n, l]) => (
                <div key={l} className="stat-card px-8 py-7"
                  style={{background:'rgba(10,10,10,1)'}}>
                  <div className="font-serif leading-none mb-2.5 tracking-tight"
                    style={{fontSize:'clamp(2.2rem,5vw,3.2rem)', color:'var(--neon)'}}>{n}</div>
                  <div className="text-[.58rem] tracking-[.14em] uppercase"
                    style={{color:'rgba(237,232,223,0.22)'}}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
