import { useEffect } from 'react'

export default function useCursor() {
  useEffect(() => {
    const dot = document.getElementById('c-dot')
    const ring = document.getElementById('c-ring')
    let mx=0,my=0,rx=0,ry=0
    const onMove = e => { mx=e.clientX; my=e.clientY }
    document.addEventListener('mousemove', onMove)
    const onEnter = () => document.body.classList.add('hov')
    const onLeave = () => document.body.classList.remove('hov')
    const addHover = () => {
      document.querySelectorAll('a,button,.work-row,.cred-card,.stat-card').forEach(el => {
        el.addEventListener('mouseenter', onEnter)
        el.addEventListener('mouseleave', onLeave)
      })
    }
    addHover()
    let raf
    const loop = () => {
      rx += (mx-rx)*0.1; ry += (my-ry)*0.1
      if(dot) { dot.style.left=mx+'px'; dot.style.top=my+'px' }
      if(ring) { ring.style.left=rx+'px'; ring.style.top=ry+'px' }
      raf = requestAnimationFrame(loop)
    }
    loop()
    return () => { document.removeEventListener('mousemove', onMove); cancelAnimationFrame(raf) }
  }, [])
}
