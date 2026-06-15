const items = [
  { text:'Mohammad Arif Abdullah', bold:true },
  { text:'JEE Advanced Qualified' },
  { text:'944 / 1000 Boards' },
  { text:'Harvard HPAIR Delegate 2026' },
  { text:'Founding Intern · Zeneta Technologies' },
  { text:'5 Projects Shipped' },
  { text:'Bangalore · India' },
]

export default function Marquee() {
  const all = [...items, ...items]
  return (
    <div className="overflow-hidden py-5"
      style={{borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)'}}>
      <div className="marquee-anim flex w-max">
        {all.map((item, i) => (
          <div key={i}
            className="flex items-center gap-7 px-11 whitespace-nowrap text-[.7rem] tracking-[.16em] uppercase"
            style={{color: item.bold ? 'rgba(237,232,223,0.65)' : 'rgba(237,232,223,0.25)'}}>
            <span className="w-[5px] h-[5px] rounded-full flex-shrink-0" style={{background:'var(--neon)'}}/>
            {item.text}
          </div>
        ))}
      </div>
    </div>
  )
}
