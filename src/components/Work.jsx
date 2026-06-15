const projects = [
  {
    num:'01', name:'Abyss', link:'#',
    desc:'Top-down 3D maze game set in deep space. Navigate procedurally themed corridors, avoid hazards, find the key — built entirely in the browser with Three.js.',
    tags:['Three.js','Game Dev','3D'], year:'2025',
  },
  {
    num:'02', name:'DeepSea', link:'#',
    desc:'Cinematic deep-sea diving simulation. Pilot a submarine, manage depth-based pressure mechanics, rack combo multipliers — pure browser WebGL.',
    tags:['WebGL','Game Dev','Simulation'], year:'2025',
  },
  {
    num:'03', name:'Fintrack', link:'#',
    desc:'Personal finance dashboard with categorised transactions, monthly budgets, and full analytics. Zero backend — all local storage.',
    tags:['React','Finance','Dashboard'], year:'2026',
  },
  {
    num:'04', name:'SoundCircle', link:'#',
    desc:"Stream screen audio to everyone's headphones — no cables, no install. Share a 4-digit code and friends tune in live instantly.",
    tags:['React','Web Audio','Real-time'], year:'2026',
  },
  {
    num:'05', name:'SpeechPad', link:'#',
    desc:'Live speech-to-text notepad using the Web Speech API. Speak and it types. Save and retrieve notes — zero backend, entirely in the browser.',
    tags:['Web Speech','Tool','React'], year:'2026',
  },
]

export default function Work() {
  return (
    <section id="work" style={{borderTop:'1px solid var(--border)'}}>
      <div className="container-xl"
        style={{paddingTop:'clamp(6rem,10vw,11rem)', paddingBottom:'clamp(6rem,10vw,11rem)'}}>

        <div className="flex items-end justify-between flex-wrap gap-8 mb-24">
          <div>
            <p className="reveal flex items-center gap-3 text-[.6rem] tracking-[.28em] uppercase mb-6"
              style={{color:'var(--neon)'}}>
              <span className="w-7 h-px" style={{background:'var(--neon)'}}/>Selected Work
            </p>
            <h2 className="reveal font-serif leading-[.88]"
              style={{fontSize:'clamp(3rem,7.5vw,7rem)'}}>
              What I've <em className="italic" style={{color:'var(--neon)'}}>built.</em>
            </h2>
          </div>
          <p className="reveal text-[.85rem] max-w-[30ch] leading-[2]"
            style={{color:'rgba(237,232,223,0.3)'}}>
            Five projects. Solo. Zero backend.<br/>All running live in a browser near you.
          </p>
        </div>

        <div>
          {projects.map((p, i) => (
            <a key={p.num} href={p.link} target="_blank" rel="noreferrer"
              className="work-row reveal grid items-center gap-6 md:gap-12 py-10 no-underline"
              style={{
                borderTop:'1px solid var(--border)',
                display:'grid',
                gridTemplateColumns:'4rem 1fr auto 3rem',
                animationDelay:`${i * 80}ms`,
              }}>

              {/* number */}
              <div>
                <span className="font-mono text-[.58rem] tracking-[.16em] block" style={{color:'rgba(237,232,223,0.18)'}}>{p.num}</span>
                <span className="font-mono text-[.54rem] tracking-[.1em] block mt-1.5" style={{color:'rgba(237,232,223,0.1)'}}>{p.year}</span>
              </div>

              {/* name + desc + tags */}
              <div>
                <div className="work-name font-serif leading-none mb-5"
                  style={{fontSize:'clamp(2rem,4.8vw,4.2rem)', color:'var(--cream)'}}>
                  {p.name}
                </div>
                <p className="text-[.84rem] leading-[1.9] mb-5 hidden md:block"
                  style={{color:'rgba(237,232,223,0.38)', maxWidth:'52ch'}}>
                  {p.desc}
                </p>
                <div className="flex gap-2 flex-wrap">
                  {p.tags.map(t=>(
                    <span key={t} className="tag-pill text-[.56rem] px-3 py-1 rounded-full tracking-[.1em] uppercase"
                      style={{border:'1px solid var(--border)', color:'rgba(237,232,223,0.28)'}}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* thumbnail */}
              <div className="work-img-wrap hidden lg:block rounded-xl overflow-hidden flex-shrink-0"
                style={{width:'220px', aspectRatio:'16/9',
                        border:'1px solid var(--border)',
                        background:'rgba(200,240,96,.03)'}}>
                <img src={`/${p.name.toLowerCase()}.png`} alt={p.name}
                  className="w-full h-full object-cover block opacity-70"
                  onError={e=>{e.target.style.display='none'}}/>
                <div className="w-full h-full flex items-center justify-center"
                  style={{display:'none', color:'rgba(200,240,96,.15)', fontSize:'.7rem', letterSpacing:'.1em'}}>
                  {p.name}
                </div>
              </div>

              {/* arrow */}
              <div className="work-arrow w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0"
                style={{border:'1px solid var(--border)', color:'var(--cream)'}}>
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <path d="M1.5 11.5L11.5 1.5M11.5 1.5H5M11.5 1.5V8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
            </a>
          ))}
          <div style={{borderTop:'1px solid var(--border)'}}/>
        </div>
      </div>
    </section>
  )
}
