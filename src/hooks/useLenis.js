import { useEffect } from 'react'
import Lenis from '@studio-freight/lenis'

export default function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
      // prevent Lenis from swallowing keyboard arrow / space / pageup/down events
      keyEvents: false,
    })

    // Also ensure the html/body aren't blocking native keyboard scroll
    document.documentElement.style.scrollBehavior = 'auto'

    let raf
    function animate(time) {
      lenis.raf(time)
      raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      document.documentElement.style.scrollBehavior = ''
    }
  }, [])
}
