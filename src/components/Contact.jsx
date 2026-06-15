export default function Contact() {
  return (
    <section id="contact" style={{borderTop:'1px solid var(--border)'}}>
      <div className="container-xl text-center"
        style={{paddingTop:'clamp(7rem,13vw,14rem)', paddingBottom:'clamp(7rem,13vw,14rem)'}}>

        <span className="reveal block text-[.6rem] tracking-[.3em] uppercase mb-10"
          style={{color:'var(--neon)'}}>
          Get in touch
        </span>

        <h2 className="reveal font-serif leading-[.84] tracking-tight mb-14"
          style={{fontSize:'clamp(4rem,13vw,13rem)'}}>
          Got something<br/>
          <em className="italic" style={{color:'var(--neon)'}}>wild</em> in mind?
        </h2>

        <p className="reveal text-[.95rem] leading-[2.1] mb-16 mx-auto"
          style={{color:'rgba(237,232,223,0.38)', maxWidth:'36ch'}}>
          I'm 18, I'm fast, and I actually ship things.<br/>
          If you have a project — let's build it.
        </p>

        <div className="reveal flex flex-col sm:flex-row items-center justify-center gap-4 mb-28">
          <a href="mailto:mohdarifabdullah786@gmail.com"
            className="inline-flex items-center gap-3 rounded-full no-underline transition-all duration-300 hover:opacity-90 hover:scale-[1.02]"
            style={{background:'var(--neon)', color:'#000',
                    fontSize:'.85rem', fontWeight:500, letterSpacing:'.06em',
                    padding:'.9rem 2.4rem',
                    boxShadow:'0 0 50px rgba(200,240,96,.2)'}}>
            Say hello
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M2.5 13.5L13.5 2.5M13.5 2.5H6.5M13.5 2.5V9.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
            </svg>
          </a>

          <a href="https://github.com/arif-abdullah" target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-3 rounded-full no-underline transition-all duration-300 hover:opacity-80"
            style={{border:'1px solid var(--border-mid)', color:'var(--cream)',
                    fontSize:'.85rem', letterSpacing:'.06em',
                    padding:'.9rem 2.4rem'}}>
            View GitHub
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{opacity:.55}}>
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
            </svg>
          </a>
        </div>

        {/* Watermark email */}
        <div className="reveal overflow-hidden select-none">
          <div className="font-serif leading-none tracking-tight"
            style={{fontSize:'clamp(.9rem,3.5vw,3.4rem)',
                    color:'rgba(237,232,223,0.03)',
                    whiteSpace:'nowrap'}}>
            mohdarifabdullah786@gmail.com
          </div>
        </div>
      </div>
    </section>
  )
}
