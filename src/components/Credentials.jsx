const creds = [
  {
    num:'01', org:'Harvard HPAIR · 2026', name:'HPAIR Asia Conference Delegate',
    desc:'Selected from hundreds of global applicants for the Harvard-affiliated Asia Conference 2026 in Hanoi, Vietnam. Theme: Rising with Resolve.',
    badge:'Accepted · Aug 2026', accent:true,
  },
  {
    num:'02', org:'Zeneta Technologies · Bangalore', name:'Founding Intern',
    desc:'Appointed as Founding Intern — responsible for software development, UI/UX prototyping, and collaborative project execution at a Bangalore tech startup.',
    badge:'Active · 2026', accent:false,
  },
  {
    num:'03', org:'IIT Kanpur · JEE Advanced 2025', name:'JEE Advanced Qualified',
    desc:"Cleared India's toughest engineering entrance. CRL Rank 32,197 · OBC Rank 9,368 out of over 1.4 million candidates nationwide.",
    badge:'Verified · IIT Kanpur', accent:false,
  },
  {
    num:'04', org:'APCFSS · March 2025', name:'944 / 1000 in 12th Boards',
    desc:'Scored 944/1000 in Intermediate Public Examinations, Andhra Pradesh. Grade A. Strong results across Maths, Sciences, and Sanskrit.',
    badge:'Grade A', accent:false,
  },
  {
    num:'05', org:'Self-Built · 2025–2026', name:'5 Projects Shipped',
    desc:'Built Abyss, DeepSea, Fintrack, SoundCircle, and SpeechPad — solo, end-to-end, zero backend, all running live in the browser.',
    badge:'Open Source', accent:false,
  },
  {
    num:'06', org:'Current Status', name:'Open to Opportunities',
    desc:'Looking for internships, collaborations, and projects where I can build something that matters. If you have an idea — I want to hear it.',
    badge:'Open to work', accent:true,
  },
]

export default function Credentials() {
  return (
    <section id="credentials" style={{borderTop:'1px solid var(--border)'}}>
      <div className="container-xl"
        style={{paddingTop:'clamp(6rem,10vw,11rem)', paddingBottom:'clamp(6rem,10vw,11rem)'}}>

        <p className="reveal flex items-center gap-3 text-[.6rem] tracking-[.28em] uppercase mb-6"
          style={{color:'var(--neon)'}}>
          <span className="w-7 h-px" style={{background:'var(--neon)'}}/>Achievements
        </p>
        <h2 className="reveal font-serif leading-[.88] mb-24"
          style={{fontSize:'clamp(3rem,7.5vw,7rem)'}}>
          Credentials<br/>that <em className="italic" style={{color:'var(--neon)'}}>speak.</em>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px"
          style={{background:'var(--border)', borderRadius:'1.25rem', overflow:'hidden', border:'1px solid var(--border)'}}>
          {creds.map((c, i) => (
            <div key={c.num}
              className="cred-card reveal relative overflow-hidden"
              style={{
                padding:'clamp(2rem,3.5vw,3.2rem)',
                background: c.accent ? 'rgba(200,240,96,.018)' : 'rgba(9,9,9,1)',
                animationDelay:`${i*55}ms`
              }}>

              {/* hover sweep line */}
              <div className="cred-line absolute top-0 left-0 right-0 h-[1.5px]"
                style={{background:'var(--neon)'}}/>

              {/* num */}
              <div className="font-mono text-[.55rem] tracking-[.26em] mb-12"
                style={{color:'rgba(200,240,96,.35)'}}>
                {c.num}
              </div>

              {/* org */}
              <div className="text-[.56rem] tracking-[.18em] uppercase mb-3"
                style={{color:'rgba(237,232,223,0.22)'}}>
                {c.org}
              </div>

              {/* title */}
              <div className="font-serif leading-[1.14] mb-6"
                style={{fontSize:'clamp(1.2rem,2vw,1.45rem)', color:'var(--cream)'}}>
                {c.name}
              </div>

              {/* desc */}
              <p className="text-[.82rem] leading-[1.95]"
                style={{color:'rgba(237,232,223,0.38)'}}>
                {c.desc}
              </p>

              {/* badge */}
              <div className="flex items-center gap-2 mt-10 text-[.56rem] tracking-[.18em] uppercase"
                style={{color:'var(--neon)'}}>
                <span className="w-[5px] h-[5px] rounded-full flex-shrink-0 glow-dot"
                  style={{background:'var(--neon)'}}/>
                {c.badge}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
