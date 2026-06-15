export default function Footer() {
  const socials = [
    { name:'GitHub',   href:'https://github.com/arif-abdullah' },
    { name:'LinkedIn', href:'https://linkedin.com/in/arif-abdullah' },
    { name:'Mail',     href:'mailto:mohdarifabdullah786@gmail.com' },
  ]
  return (
    <footer className="flex justify-between items-center flex-wrap gap-5 px-8 md:px-16 py-10"
      style={{borderTop:'1px solid var(--border)'}}>
      <span className="font-serif text-[.9rem]" style={{color:'rgba(237,232,223,0.28)'}}>
        Mohammad Arif Abdullah
      </span>
      <ul className="flex gap-8 list-none">
        {socials.map(l=>(
          <li key={l.name}>
            <a href={l.href} target="_blank" rel="noreferrer"
              className="text-[.6rem] tracking-[.12em] uppercase no-underline transition-opacity duration-200 hover:opacity-80"
              style={{color:'rgba(237,232,223,0.28)'}}>
              {l.name}
            </a>
          </li>
        ))}
      </ul>
      <span className="text-[.56rem] tracking-[.08em]"
        style={{color:'rgba(237,232,223,0.12)'}}>
        © 2026 Mohammad Arif Abdullah
      </span>
    </footer>
  )
}
