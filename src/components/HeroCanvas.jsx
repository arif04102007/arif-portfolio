import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function HeroCanvas({ started }) {
  const canvasRef = useRef()
  const startedRef = useRef(false)

  useEffect(() => {
    if (started) startedRef.current = true
  }, [started])

  useEffect(() => {
    const canvas = canvasRef.current
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    renderer.setSize(innerWidth, innerHeight)
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.1, 100)
    camera.position.z = 5

    // Sample "ARIF" into particle positions
    const off = document.createElement('canvas')
    off.width = 900; off.height = 260
    const c2 = off.getContext('2d')
    c2.fillStyle = '#fff'
    c2.font = `bold 210px serif`
    c2.textAlign = 'center'; c2.textBaseline = 'middle'
    c2.fillText('ARIF', 450, 130)
    const px = c2.getImageData(0, 0, 900, 260).data
    const targets = []
    for (let y = 0; y < 260; y += 6)
      for (let x = 0; x < 900; x += 6)
        if (px[(y * 900 + x) * 4 + 3] > 120)
          targets.push([((x / 900) - .5) * 10, -((y / 260) - .5) * 3.5, 0])

    const COUNT = Math.min(targets.length, 1800)
    const pos = new Float32Array(COUNT * 3)
    const ori = new Float32Array(COUNT * 3)
    const rnd = new Float32Array(COUNT * 3)
    for (let i = 0; i < COUNT; i++) {
      const t = targets[Math.floor(i / COUNT * targets.length)]
      ori[i*3]=t[0]; ori[i*3+1]=t[1]; ori[i*3+2]=0
      pos[i*3]=(Math.random()-.5)*16; pos[i*3+1]=(Math.random()-.5)*8; pos[i*3+2]=(Math.random()-.5)*4
      rnd[i*3]=Math.random(); rnd[i*3+1]=Math.random(); rnd[i*3+2]=Math.random()
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    const mat = new THREE.PointsMaterial({ size:.055, color:0xc8f060, transparent:true, opacity:.85, blending:THREE.AdditiveBlending, depthWrite:false })
    scene.add(new THREE.Points(geo, mat))

    // Wireframe shapes
    const shapes = []
    const shapeConfigs = [
      [new THREE.IcosahedronGeometry(1,0), true, -5.5,1.8,-1],
      [new THREE.OctahedronGeometry(.85,0), false, 5.8,-1.2,-2],
      [new THREE.TetrahedronGeometry(.7,0), true, 3.2,2.6,-1.5],
      [new THREE.IcosahedronGeometry(.55,0), false, -4.2,-2.2,-.5],
      [new THREE.OctahedronGeometry(.65,0), true, 6.8,1.2,-3],
      [new THREE.TetrahedronGeometry(.9,0), false, -6.2,-.6,-2],
    ]
    shapeConfigs.forEach(([g, neon, x, y, z]) => {
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color:neon?0xc8f060:0x1e1e1e, wireframe:true, transparent:true, opacity:neon?.5:.28 }))
      m.position.set(x,y,z)
      m.rotation.set(Math.random()*Math.PI, Math.random()*Math.PI, 0)
      m.userData = { rx:(Math.random()-.5)*.006, ry:(Math.random()-.5)*.008, by:y, fa:.15+Math.random()*.25, fs:.0003+Math.random()*.0004, fo:Math.random()*Math.PI*2 }
      scene.add(m); shapes.push(m)
    })

    let msx=0, msy=0
    const onMove = e => { msx=(e.clientX/innerWidth-.5)*2; msy=(e.clientY/innerHeight-.5)*2 }
    window.addEventListener('mousemove', onMove)

    let fp = 0
    const clk = new THREE.Clock()
    let rafId

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const t = clk.getElapsedTime()
      const p = geo.attributes.position.array
      if (startedRef.current && fp < 1) fp = Math.min(1, fp + .012)
      const ease = fp < .5 ? 2*fp*fp : 1-Math.pow(-2*fp+2,2)/2
      for (let i=0; i<COUNT; i++) {
        const i3=i*3
        p[i3]   += (ori[i3]   + Math.sin(t*.5+rnd[i3]*3)*.03 - p[i3])   * (.04+ease*.06)
        p[i3+1] += (ori[i3+1] + Math.cos(t*.4+rnd[i3+1]*3)*.03 - p[i3+1]) * (.04+ease*.06)
        p[i3+2] += (ori[i3+2] - p[i3+2]) * (.03+ease*.04)
      }
      if (fp > .6) {
        const rx=msx*5, ry=-msy*2.5
        for (let i=0; i<COUNT; i++) {
          const i3=i*3
          const dx=p[i3]-rx, dy=p[i3+1]-ry
          const d=Math.sqrt(dx*dx+dy*dy)||1
          if(d<1.5){const f=(1-d/1.5)*.025; p[i3]+=dx/d*f; p[i3+1]+=dy/d*f}
        }
      }
      geo.attributes.position.needsUpdate = true
      shapes.forEach(s => {
        s.rotation.x += s.userData.rx; s.rotation.y += s.userData.ry
        s.position.y = s.userData.by + Math.sin(t*s.userData.fs*1000+s.userData.fo)*s.userData.fa
      })
      camera.position.x += (msx*.35 - camera.position.x) * .04
      camera.position.y += (-msy*.2 - camera.position.y) * .04
      camera.lookAt(scene.position)
      renderer.render(scene, camera)
    }
    animate()

    const onResize = () => {
      camera.aspect = innerWidth/innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(innerWidth, innerHeight)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
}
