import { useState, useEffect } from 'react'

const links = ['About','Skills','Work','Credentials','Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-[200] flex items-center justify-between px-8 md:px-12 py-6 transition-all duration-500"
        style={{
          background: scrolled ? 'rgba(14,14,14,0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(14px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        }}
      >
        <a href="#" className="font-serif text-[1.05rem] tracking-wide no-underline" style={{color:'var(--cream)'}}>
          Mohammad Arif Abdullah
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex gap-10 list-none items-center">
          {links.map(l => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`}
                className="text-[.72rem] tracking-[.12em] uppercase no-underline transition-colors duration-200 hover:opacity-100"
                style={{color:'rgba(232,224,208,0.45)'}}>
                {l}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(o => !o)}
          className="md:hidden flex flex-col gap-[5px] p-2 cursor-pointer"
          style={{background:'none', border:'none'}}
          aria-label="Toggle menu"
        >
          <span className="block w-5 h-px transition-all duration-300"
            style={{background:'var(--cream)', transform: open ? 'translateY(6px) rotate(45deg)' : 'none'}}/>
          <span className="block w-5 h-px transition-all duration-300"
            style={{background:'var(--cream)', opacity: open ? 0 : 1}}/>
          <span className="block w-5 h-px transition-all duration-300"
            style={{background:'var(--cream)', transform: open ? 'translateY(-6px) rotate(-45deg)' : 'none'}}/>
        </button>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className="fixed inset-0 z-[190] md:hidden flex flex-col items-center justify-center transition-all duration-500"
        style={{
          background: '#0e0e0e',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'all' : 'none',
        }}
      >
        <ul className="flex flex-col items-center gap-8 list-none">
          {links.map(l => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="font-serif no-underline transition-colors duration-200"
                style={{color:'var(--cream)', fontSize:'clamp(2rem,8vw,3.2rem)'}}>
                {l}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
