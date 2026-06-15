import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const skills = [
  {name:'React',      r:1.2,  neon:true},
  {name:'Three.js',   r:1.1,  neon:true},
  {name:'TypeScript', r:1.05, neon:false},
  {name:'WebGL',      r:1.0,  neon:true},
  {name:'Tailwind',   r:0.95, neon:false},
  {name:'Node.js',    r:0.92, neon:false},
  {name:'UI / UX',    r:0.98, neon:true},
  {name:'Game Dev',   r:1.0,  neon:true},
  {name:'Vite',       r:0.82, neon:false},
  {name:'Figma',      r:0.80, neon:false},
  {name:'Git',        r:0.75, neon:false},
  {name:'Python',     r:0.85, neon:false},
]

const positions = [
  [-4.5,1.8,0],[-1.5,2.2,.3],[1.5,2.0,0],[4.5,1.8,.2],
  [-5.0,-.2,0],[-2.0,-.5,.2],[2.0,-.3,0],[5.0,-.2,.3],
  [-3.5,-2.2,0],[-.5,-2.5,.2],[2.5,-2.3,0],[5.2,-2.0,.2],
]

function makeTexture(name, neon) {
  const c = document.createElement('canvas')
  c.width = c.height = 512
  const ctx = c.getContext('2d')

  // Solid base fill first so the sphere is never near-invisible
  ctx.fillStyle = neon ? '#1a2e08' : '#222020'
  ctx.beginPath(); ctx.arc(256,256,252,0,Math.PI*2); ctx.fill()

  const base = ctx.createRadialGradient(256,220,20,256,256,252)
  if(neon){
    base.addColorStop(0,'rgba(170,230,50,0.85)')
    base.addColorStop(0.55,'rgba(90,150,15,0.55)')
    base.addColorStop(1,'rgba(20,30,5,0.9)')
  } else {
    base.addColorStop(0,'rgba(150,145,135,0.85)')
    base.addColorStop(0.55,'rgba(75,72,65,0.55)')
    base.addColorStop(1,'rgba(25,24,22,0.9)')
  }
  ctx.fillStyle = base
  ctx.beginPath(); ctx.arc(256,256,250,0,Math.PI*2); ctx.fill()

  ctx.beginPath(); ctx.arc(256,256,248,0,Math.PI*2)
  ctx.strokeStyle = neon ? 'rgba(200,240,96,0.95)' : 'rgba(237,232,223,0.4)'
  ctx.lineWidth = neon ? 5 : 3; ctx.stroke()

  const spec = ctx.createRadialGradient(180,160,0,190,170,90)
  spec.addColorStop(0,'rgba(255,255,255,0.55)')
  spec.addColorStop(1,'rgba(255,255,255,0)')
  ctx.fillStyle = spec
  ctx.beginPath(); ctx.arc(190,170,85,0,Math.PI*2); ctx.fill()

  if(neon){
    const glow = ctx.createRadialGradient(256,340,5,256,320,130)
    glow.addColorStop(0,'rgba(200,240,96,0.35)')
    glow.addColorStop(1,'rgba(200,240,96,0)')
    ctx.fillStyle = glow
    ctx.beginPath(); ctx.arc(256,320,120,0,Math.PI*2); ctx.fill()
  }

  const fontSize = name.length > 8 ? 50 : name.length > 5 ? 58 : 66
  ctx.font = `900 ${fontSize}px Arial, sans-serif`
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
  ctx.shadowColor = 'rgba(0,0,0,0.95)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 3
  ctx.strokeStyle = 'rgba(0,0,0,0.85)'
  ctx.lineWidth = 8; ctx.strokeText(name.toUpperCase(), 256, 256)
  ctx.fillStyle = neon ? '#0d1a02' : '#ffffff'
  ctx.fillText(name.toUpperCase(), 256, 256)
  ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0

  const tex = new THREE.CanvasTexture(c)
  tex.needsUpdate = true
  return tex
}

export default function SkillBalls() {
  const stageRef = useRef()

  useEffect(() => {
    const stage = stageRef.current

    // Create a fresh canvas each time the effect runs.
    // Reusing a single canvas across React StrictMode's
    // double-mount can leave the WebGL context dead.
    const canvas = document.createElement('canvas')
    canvas.style.display = 'block'
    canvas.style.width = '100%'
    canvas.style.height = '100%'
    stage.insertBefore(canvas, stage.firstChild)

    const dims = () => {
      const w = stage.clientWidth || stage.getBoundingClientRect().width || window.innerWidth
      const h = stage.clientHeight || stage.getBoundingClientRect().height || 680
      return { w: Math.max(w, 1), h: Math.max(h, 1) }
    }

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    } catch (e) {
      return () => { canvas.remove() }
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setClearColor(0x000000, 0)

    const { w: w0, h: h0 } = dims()
    renderer.setSize(w0, h0, false)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(52, w0 / h0, .1, 100)
    camera.position.z = 12

    const orbs = []
    skills.forEach((sk, i) => {
      const tex = makeTexture(sk.name, sk.neon)
      const mat = new THREE.SpriteMaterial({
        map: tex,
        transparent: true,
        depthWrite: false,
      })
      const sprite = new THREE.Sprite(mat)
      const p = positions[i] || [0, 0, 0]
      const d = sk.r * 2 // diameter
      sprite.scale.set(d, d, 1)
      sprite.position.set(p[0], p[1], p[2])
      sprite.userData = {
        bp: new THREE.Vector3(p[0], p[1], p[2]),
        fo: i * 0.52, fs: 0.28 + (i % 4) * 0.07,
        vel: new THREE.Vector2(0, 0),
      }
      scene.add(sprite); orbs.push(sprite)
    })

    const mp = new THREE.Vector3(9999, 9999, 0)
    let inStage = false
    const onEnter = () => inStage = true
    const onLeave = () => { inStage = false; mp.set(9999, 9999, 0) }
    const onMove = e => {
      const rect = stage.getBoundingClientRect()
      const nx = (e.clientX - rect.left) / rect.width * 2 - 1
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1
      const v = new THREE.Vector3(nx, ny, 0.5).unproject(camera)
      const d = v.sub(camera.position).normalize()
      const t = -camera.position.z / d.z
      mp.copy(camera.position).addScaledVector(d, t)
    }
    stage.addEventListener('mouseenter', onEnter)
    stage.addEventListener('mouseleave', onLeave)
    stage.addEventListener('mousemove', onMove)

    const applySize = () => {
      const { w, h } = dims()
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    window.addEventListener('resize', applySize)
    const ro = new ResizeObserver(applySize)
    ro.observe(stage)
    // Re-measure after first paint in case initial dims were 0
    const t0 = setTimeout(applySize, 50)
    const t1 = setTimeout(applySize, 400)

    const clk = new THREE.Clock()
    let rafId
    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const t = clk.getElapsedTime()
      orbs.forEach(o => {
        const {bp, fo, fs, vel} = o.userData
        const fy = Math.sin(t*fs+fo) * 0.2
        const fx = Math.cos(t*fs*0.6+fo) * 0.1
        const dx = o.position.x - mp.x; const dy = o.position.y - mp.y
        const dist = Math.sqrt(dx*dx+dy*dy) || 1
        if(dist < 2.4 && inStage) {
          const f = Math.pow(1-dist/2.4, 1.5) * 1.8
          vel.x += dx/dist * f * 0.14; vel.y += dy/dist * f * 0.14
        }
        vel.x *= 0.80; vel.y *= 0.80
        o.position.x += (bp.x+fx+vel.x - o.position.x) * 0.06
        o.position.y += (bp.y+fy+vel.y - o.position.y) * 0.06
      })
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(rafId)
      clearTimeout(t0); clearTimeout(t1)
      ro.disconnect()
      stage.removeEventListener('mouseenter', onEnter)
      stage.removeEventListener('mouseleave', onLeave)
      stage.removeEventListener('mousemove', onMove)
      window.removeEventListener('resize', applySize)
      orbs.forEach(s => {
        s.material.map?.dispose()
        s.material.dispose()
      })
      renderer.dispose()
      renderer.forceContextLoss()
      canvas.remove()
    }
  }, [])

  return (
    <section id="skills" style={{borderTop:'1px solid var(--border)'}}>
      <div className="container-xl"
        style={{paddingTop:'clamp(6rem,10vw,11rem)'}}>
        <p className="reveal flex items-center gap-3 text-[.6rem] tracking-[.28em] uppercase mb-6"
          style={{color:'var(--neon)'}}>
          <span className="w-7 h-px" style={{background:'var(--neon)'}}/>Tech Stack
        </p>
        <h2 className="reveal font-serif leading-[.9]"
          style={{fontSize:'clamp(3rem,7.5vw,7rem)'}}>
          Skills that <em className="italic" style={{color:'var(--neon)'}}>move.</em>
        </h2>
      </div>
      <div ref={stageRef} style={{position:'relative', height:'680px', width:'100%'}}>
        <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[.58rem] tracking-[.28em] uppercase pointer-events-none select-none"
          style={{color:'rgba(237,232,223,0.08)'}}>
          Move your mouse
        </p>
      </div>
    </section>
  )
}
