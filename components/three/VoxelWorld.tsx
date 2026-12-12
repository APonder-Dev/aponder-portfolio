'use client'

/**
 * VoxelWorld: a procedurally generated floating voxel island rendered with
 * plain three.js (no React renderer). It builds itself on load, slowly turns,
 * can be dragged, and blocks can be "mined" with a click.
 *
 * Emits window events:  'voxel:ready'  once the island has finished building
 *                       'voxel:mine'   every time a block is mined
 */

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/* ── Deterministic noise ───────────────────────────────────── */
function hash(x: number, y: number, s = 0): number {
  let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(s | 0, 1442695041)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  h ^= h >>> 16
  return (h >>> 0) / 4294967296
}
const smooth = (t: number) => t * t * (3 - 2 * t)
function noise(x: number, y: number, s = 0): number {
  const xi = Math.floor(x), yi = Math.floor(y)
  const xf = x - xi, yf = y - yi
  const a = hash(xi, yi, s), b = hash(xi + 1, yi, s), c = hash(xi, yi + 1, s), d = hash(xi + 1, yi + 1, s)
  const u = smooth(xf), v = smooth(yf)
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v
}
const fbm = (x: number, y: number, s = 0) =>
  noise(x, y, s) * 0.6 + noise(x * 2, y * 2, s + 7) * 0.28 + noise(x * 4, y * 4, s + 13) * 0.12

/* ── Easing ────────────────────────────────────────────────── */
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)
const easeOutBack  = (t: number) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2) }
const clamp01 = (t: number) => Math.max(0, Math.min(1, t))

/* ── Palette ───────────────────────────────────────────────── */
type BlockType = 'grass' | 'dirt' | 'stone' | 'deep' | 'sand' | 'wood' | 'leaf' | 'ore' | 'beacon'
const COLORS: Record<Exclude<BlockType, 'grass'>, string> = {
  dirt:   '#7b5434',
  stone:  '#616977',
  deep:   '#454b56',
  sand:   '#dcc98f',
  wood:   '#6e4a2a',
  leaf:   '#2f9d52',
  ore:    '#b5f26b',
  beacon: '#3ee0a1',
}

type Voxel = { x: number; y: number; z: number; type: BlockType }

/* ── World generation ──────────────────────────────────────── */
function generate(R: number) {
  const map = new Map<string, BlockType>()
  const key = (x: number, y: number, z: number) => `${x},${y},${z}`
  const tops: { x: number; z: number; h: number; d: number }[] = []

  for (let x = -R; x <= R; x++) {
    for (let z = -R; z <= R; z++) {
      const d = Math.sqrt(x * x + z * z) / R
      const edge = 1 + (fbm(x * 0.18 + 40, z * 0.18 + 40) - 0.5) * 0.45
      if (d > edge) continue

      const n = fbm(x * 0.11 + 10, z * 0.11 + 3)
      const h = Math.max(1, Math.round(1 + n * 6 * (1 - d * 0.7) + (1 - d) * 3))
      const bottom = -Math.round(Math.pow(Math.max(0, 1 - d), 1.25) * 10 + fbm(x * 0.3, z * 0.3, 5) * 3)

      const beach = d > 0.9 && h <= 1
      for (let y = bottom; y <= h; y++) {
        let t: BlockType
        if (y === h)        t = beach ? 'sand' : 'grass'
        else if (y >= h - 2) t = beach ? 'sand' : 'dirt'
        else if (y > bottom + 2) t = 'stone'
        else t = 'deep'
        map.set(key(x, y, z), t)
      }
      tops.push({ x, z, h, d })
    }
  }

  // Glowing ore veins on the underside
  for (const [k, t] of map) {
    if ((t === 'stone' || t === 'deep')) {
      const [x, y, z] = k.split(',').map(Number)
      if (hash(x * 3, z * 7, y + 99) > 0.955) map.set(k, 'ore')
    }
  }

  // Trees
  const grassTops = tops.filter(t => t.d < 0.72 && map.get(key(t.x, t.h, t.z)) === 'grass')
  const trees: typeof grassTops = []
  for (const t of grassTops) {
    if (hash(t.x, t.z, 21) > 0.955 && trees.every(o => Math.abs(o.x - t.x) + Math.abs(o.z - t.z) > 5)) trees.push(t)
  }
  for (const t of trees.slice(0, 9)) {
    const trunk = 3 + Math.floor(hash(t.x, t.z, 4) * 2)
    for (let i = 1; i <= trunk; i++) map.set(key(t.x, t.h + i, t.z), 'wood')
    const top = t.h + trunk
    for (let dx = -2; dx <= 2; dx++) for (let dz = -2; dz <= 2; dz++) for (let dy = -1; dy <= 1; dy++) {
      const r = Math.abs(dx) + Math.abs(dz) + Math.abs(dy) * 1.5
      if (r > 3 || (dx === 0 && dz === 0 && dy < 1)) continue
      if (hash(t.x + dx, t.z + dz, dy + 50) < 0.12 && r > 2) continue
      const k = key(t.x + dx, top + dy, t.z + dz)
      if (!map.has(k)) map.set(k, 'leaf')
    }
    map.set(key(t.x, top + 2, t.z), 'leaf')
  }

  // Beacon on the highest central column
  const peak = tops.filter(t => t.d < 0.35).sort((a, b) => b.h - a.h)[0]
  let beaconTop: THREE.Vector3 | null = null
  if (peak) {
    map.set(key(peak.x, peak.h + 1, peak.z), 'beacon')
    beaconTop = new THREE.Vector3(peak.x, peak.h + 1.5, peak.z)
  }

  // Keep only blocks with at least one exposed face
  const dirs = [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]
  const voxels: Voxel[] = []
  let minY = Infinity, maxY = -Infinity
  for (const [k, type] of map) {
    const [x, y, z] = k.split(',').map(Number)
    const exposed = type === 'leaf' || dirs.some(([a, b, c]) => {
      const n = map.get(key(x + a, y + b, z + c))
      return !n || n === 'leaf'
    })
    if (!exposed) continue
    voxels.push({ x, y, z, type })
    minY = Math.min(minY, y); maxY = Math.max(maxY, y)
  }
  return { voxels, minY, maxY, beaconTop }
}

/* ── Grass geometry: green top, dirt sides fading up into green ── */
function grassGeometry() {
  const g = new THREE.BoxGeometry(1, 1, 1)
  const pos = g.attributes.position
  const colors = new Float32Array(pos.count * 3)
  const top = new THREE.Color('#79cf55'), fringe = new THREE.Color('#5e9c3c'), dirt = new THREE.Color(COLORS.dirt)
  for (let i = 0; i < pos.count; i++) {
    const face = Math.floor(i / 4) // px, nx, py, ny, pz, nz
    let c = dirt
    if (face === 2) c = top
    else if (face !== 3 && pos.getY(i) > 0) c = fringe
    colors.set([c.r, c.g, c.b], i * 3)
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  return g
}

/* ── A batch of instanced blocks with per-instance animation state ── */
class Layer {
  mesh: THREE.InstancedMesh
  pos: Float32Array
  delay: Float32Array
  scale: Float32Array      // mining scale multiplier (1 = present)
  constructor(geo: THREE.BufferGeometry, mat: THREE.Material, list: Voxel[], color: (v: Voxel) => THREE.Color | null, delayFn: (v: Voxel) => number) {
    this.mesh = new THREE.InstancedMesh(geo, mat, Math.max(1, list.length))
    this.mesh.count = list.length
    this.mesh.castShadow = true
    this.mesh.receiveShadow = true
    this.pos = new Float32Array(list.length * 3)
    this.delay = new Float32Array(list.length)
    this.scale = new Float32Array(list.length).fill(1)
    list.forEach((v, i) => {
      this.pos.set([v.x, v.y, v.z], i * 3)
      this.delay[i] = delayFn(v)
      const c = color(v)
      if (c) this.mesh.setColorAt(i, c)
    })
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true
  }
}

const dummy = new THREE.Object3D()

export default function VoxelWorld({ className = '' }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    const reduced  = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isMobile = window.matchMedia('(max-width: 767px)').matches || navigator.maxTouchPoints > 1 && window.innerWidth < 1024
    const R = isMobile ? 11 : 14

    /* Renderer */
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' })
    } catch {
      return // no WebGL: the CSS backdrop still looks fine
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.05
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.domElement.style.touchAction = 'pan-y'
    renderer.domElement.setAttribute('aria-hidden', 'true')
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.fog = new THREE.Fog(0x06090a, 75, 170)

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 400)

    /* Lights */
    scene.add(new THREE.HemisphereLight(0xa8dcff, 0x1a2b22, 1.1))
    const sun = new THREE.DirectionalLight(0xffe0b3, 2.6)
    sun.position.set(18, 30, 12)
    sun.castShadow = true
    sun.shadow.mapSize.set(isMobile ? 1024 : 2048, isMobile ? 1024 : 2048)
    const sc = sun.shadow.camera
    sc.left = -24; sc.right = 24; sc.top = 24; sc.bottom = -24; sc.near = 1; sc.far = 90
    sun.shadow.bias = -0.0015
    sun.shadow.normalBias = 0.02
    scene.add(sun)
    const rim = new THREE.DirectionalLight(0x3ee0a1, 1.6)
    rim.position.set(-20, 6, -24)
    scene.add(rim)

    /* World */
    const world = new THREE.Group()
    scene.add(world)
    sun.target = world

    const { voxels, minY, maxY, beaconTop } = generate(R)
    const ySpan = Math.max(1, maxY - minY)
    const delayFn = (v: Voxel) => {
      const d = Math.sqrt(v.x * v.x + v.z * v.z) / R
      return 0.15 + d * 1.0 + ((v.y - minY) / ySpan) * 0.9 + hash(v.x, v.z, v.y) * 0.35
    }
    const jitter = (base: string, v: Voxel, amt = 0.07) => {
      const c = new THREE.Color(base)
      const k = 1 + (hash(v.x, v.y * 3, v.z) - 0.5) * 2 * amt
      return c.multiplyScalar(k)
    }

    const box = new THREE.BoxGeometry(1, 1, 1)
    const grassGeo = grassGeometry()
    const matSolid = new THREE.MeshLambertMaterial()
    const matGrass = new THREE.MeshLambertMaterial({ vertexColors: true })
    const matGlow  = new THREE.MeshLambertMaterial({ emissive: new THREE.Color('#9ae65a'), emissiveIntensity: 1.4 })

    const grassL = new Layer(grassGeo, matGrass, voxels.filter(v => v.type === 'grass'),
      v => new THREE.Color(1, 1, 1).multiplyScalar(0.93 + hash(v.x, v.z, 3) * 0.14), delayFn)
    const solidL = new Layer(box, matSolid, voxels.filter(v => !['grass', 'ore', 'beacon'].includes(v.type)),
      v => jitter(COLORS[v.type as Exclude<BlockType, 'grass'>], v, v.type === 'leaf' ? 0.12 : 0.07), delayFn)
    const glowL  = new Layer(box, matGlow, voxels.filter(v => v.type === 'ore' || v.type === 'beacon'),
      v => new THREE.Color(v.type === 'beacon' ? COLORS.beacon : COLORS.ore), delayFn)
    const layers = [grassL, solidL, glowL]
    layers.forEach(l => world.add(l.mesh))
    // Keep the per-type colour list for burst particles
    const typeOf = [voxels.filter(v => v.type === 'grass'), voxels.filter(v => !['grass', 'ore', 'beacon'].includes(v.type)), voxels.filter(v => v.type === 'ore' || v.type === 'beacon')]

    // Under-glow from the ore
    const oreLight = new THREE.PointLight(0xb5f26b, 60, 30, 2)
    oreLight.position.set(0, minY + 2, 0)
    world.add(oreLight)

    /* Beacon beam */
    let beam: THREE.Mesh | null = null, beamCore: THREE.Mesh | null = null
    if (beaconTop) {
      const beamGeo = new THREE.BoxGeometry(0.9, 60, 0.9)
      beamGeo.translate(0, 30, 0)
      beam = new THREE.Mesh(beamGeo, new THREE.MeshBasicMaterial({ color: 0x3ee0a1, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }))
      beam.position.copy(beaconTop)
      const coreGeo = new THREE.BoxGeometry(0.35, 60, 0.35)
      coreGeo.translate(0, 30, 0)
      beamCore = new THREE.Mesh(coreGeo, new THREE.MeshBasicMaterial({ color: 0xd9ffb0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }))
      beamCore.position.copy(beaconTop)
      world.add(beam, beamCore)
    }

    /* Clouds */
    const clouds = new THREE.Group()
    const cloudMat = new THREE.MeshLambertMaterial({ color: 0xf2f7f5, transparent: true, opacity: 0.55 })
    const cloudGeo = new THREE.BoxGeometry(1, 0.7, 1)
    const cloudParts: THREE.Mesh[] = []
    for (let c = 0; c < (isMobile ? 4 : 7); c++) {
      const g = new THREE.Group()
      const w = 3 + Math.floor(hash(c, 1, 77) * 4), dpt = 2 + Math.floor(hash(c, 2, 77) * 2)
      for (let i = 0; i < w; i++) for (let j = 0; j < dpt; j++) {
        if (hash(c * 10 + i, j, 78) < 0.2) continue
        const m = new THREE.Mesh(cloudGeo, cloudMat)
        m.position.set(i * 1.0, hash(i, j, c) > 0.75 ? 0.7 : 0, j * 1.0)
        g.add(m); cloudParts.push(m)
      }
      g.position.set(-50 + hash(c, 3, 9) * 100, maxY + 10 + hash(c, 4, 9) * 6, -45 + hash(c, 5, 9) * 30)
      g.userData.speed = 0.6 + hash(c, 6, 9) * 0.8
      clouds.add(g)
    }
    scene.add(clouds)

    /* Floating motes */
    const MOTES = isMobile ? 90 : 220
    const motePos = new Float32Array(MOTES * 3)
    const moteSpd = new Float32Array(MOTES)
    for (let i = 0; i < MOTES; i++) {
      const a = Math.random() * Math.PI * 2, r = Math.random() * (R + 6)
      motePos.set([Math.cos(a) * r, minY + Math.random() * (ySpan + 18), Math.sin(a) * r], i * 3)
      moteSpd[i] = 0.4 + Math.random() * 1.2
    }
    const moteGeo = new THREE.BufferGeometry()
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3))
    const motes = new THREE.Points(moteGeo, new THREE.PointsMaterial({ color: 0xc8ff8a, size: 0.16, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }))
    world.add(motes)

    /* Stars */
    const STARS = isMobile ? 350 : 800 // on a 160-radius dome, outside the fog
    const starPos = new Float32Array(STARS * 3)
    for (let i = 0; i < STARS; i++) {
      const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2, r = 160
      const s = Math.sqrt(1 - u * u)
      starPos.set([Math.cos(th) * s * r, Math.abs(u) * r * 0.9 + 10, Math.sin(th) * s * r], i * 3)
    }
    const starGeo = new THREE.BufferGeometry()
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3))
    const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.55, transparent: true, opacity: 0.6, depthWrite: false, fog: false }))
    scene.add(stars)

    /* Hover highlight */
    const outline = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(1.04, 1.04, 1.04)),
      new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95 }),
    )
    outline.visible = false
    world.add(outline)

    /* Burst fragments */
    const FRAGS = 64
    const fragGeo = new THREE.BoxGeometry(0.2, 0.2, 0.2)
    const frags = new THREE.InstancedMesh(fragGeo, new THREE.MeshLambertMaterial(), FRAGS)
    frags.frustumCulled = false
    const fragState = Array.from({ length: FRAGS }, () => ({ life: 0, p: new THREE.Vector3(), v: new THREE.Vector3(), r: new THREE.Vector3() }))
    for (let i = 0; i < FRAGS; i++) {
      dummy.position.set(0, -999, 0); dummy.scale.setScalar(0); dummy.updateMatrix()
      frags.setMatrixAt(i, dummy.matrix); frags.setColorAt(i, new THREE.Color(1, 1, 1))
    }
    world.add(frags)
    let fragCursor = 0

    /* Layout: island sits right of the copy on wide screens */
    let wide = true
    const resize = () => {
      const w = host.clientWidth, h = host.clientHeight
      if (!w || !h) return
      renderer.setSize(w, h, false)
      renderer.domElement.style.width = '100%'
      renderer.domElement.style.height = '100%'
      camera.aspect = w / h
      wide = camera.aspect > 1.15
      camera.fov = wide ? 32 : 50
      // Portrait: fit the island to the screen width using the horizontal FOV
      const hHalf = Math.atan(Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect)
      const dist = wide ? 4.6 * R : (R * 1.55) / Math.tan(hHalf)
      camera.position.set(dist * 0.72, dist * 0.42, dist * 0.72)
      camera.lookAt(0, 0, 0)
      // Keep fog relative to the camera so the island never sinks into it
      const fog = scene.fog as THREE.Fog
      fog.near = dist * 1.15
      fog.far = dist * 2.6
      if (wide) camera.setViewOffset(w, h, -w * 0.22, h * 0.03, w, h)
      else camera.setViewOffset(w, h, 0, h * 0.33, w, h) // portrait: island floats in the top third
      camera.updateProjectionMatrix()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(host)
    resize()

    /* Interaction */
    const pointer = new THREE.Vector2(9, 9)
    let pointerDirty = false
    let dragging = false, dragDist = 0, lastX = 0
    let spinVel = 0
    let tiltX = 0, tiltY = 0
    let hovered: { layer: number; index: number } | null = null
    const raycaster = new THREE.Raycaster()
    const mining = new Map<string, { t0: number; phase: 'out' | 'gone' | 'in' }>()

    const toNdc = (e: PointerEvent) => {
      const r = renderer.domElement.getBoundingClientRect()
      pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
      tiltX = pointer.x; tiltY = pointer.y
      pointerDirty = true
    }
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return
      dragging = e.pointerType === 'mouse'
      dragDist = 0; lastX = e.clientX
      toNdc(e)
    }
    const onMove = (e: PointerEvent) => {
      toNdc(e)
      if (dragging) {
        const dx = e.clientX - lastX
        lastX = e.clientX
        dragDist += Math.abs(dx)
        spinVel = dx * 0.0025
        world.rotation.y += dx * 0.006
      }
    }
    const onUp = (e: PointerEvent) => {
      const wasClick = dragDist < 6
      dragging = false
      if (!wasClick) return
      toNdc(e)
      pick()
      if (hovered) mine(hovered.layer, hovered.index)
    }
    const onLeave = () => { pointer.set(9, 9); hovered = null; outline.visible = false; dragging = false; renderer.domElement.style.cursor = '' }

    const el = renderer.domElement
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    window.addEventListener('pointerup', onUp)

    let built = reduced
    function pick() {
      if (!built) return
      raycaster.setFromCamera(pointer, camera)
      const hits = raycaster.intersectObjects(layers.map(l => l.mesh), false)
      const hit = hits.find(h => {
        const li = layers.findIndex(l => l.mesh === h.object)
        return h.instanceId !== undefined && !mining.has(`${li}:${h.instanceId}`)
      })
      if (hit && hit.instanceId !== undefined) {
        const li = layers.findIndex(l => l.mesh === hit.object)
        hovered = { layer: li, index: hit.instanceId }
        const p = layers[li].pos
        outline.position.set(p[hit.instanceId * 3], p[hit.instanceId * 3 + 1], p[hit.instanceId * 3 + 2])
        outline.visible = true
        el.style.cursor = 'pointer'
      } else {
        hovered = null
        outline.visible = false
        el.style.cursor = dragging ? 'grabbing' : 'grab'
      }
    }

    function mine(li: number, i: number) {
      const k = `${li}:${i}`
      if (mining.has(k)) return
      mining.set(k, { t0: clock.elapsedTime, phase: 'out' })
      outline.visible = false
      hovered = null
      const L = layers[li]
      const origin = new THREE.Vector3(L.pos[i * 3], L.pos[i * 3 + 1], L.pos[i * 3 + 2])
      const v = typeOf[li][i]
      const col = v.type === 'grass' ? new THREE.Color('#79cf55') : new THREE.Color(COLORS[v.type as Exclude<BlockType, 'grass'>])
      for (let n = 0; n < 10; n++) {
        const f = fragState[fragCursor]
        f.life = 1
        f.p.copy(origin).add(new THREE.Vector3((Math.random() - .5) * .6, (Math.random() - .5) * .6, (Math.random() - .5) * .6))
        f.v.set((Math.random() - .5) * 5, 3 + Math.random() * 4, (Math.random() - .5) * 5)
        f.r.set(Math.random() * 6, Math.random() * 6, Math.random() * 6)
        frags.setColorAt(fragCursor, col.clone().multiplyScalar(0.8 + Math.random() * 0.4))
        fragCursor = (fragCursor + 1) % FRAGS
      }
      if (frags.instanceColor) frags.instanceColor.needsUpdate = true
      window.dispatchEvent(new CustomEvent('voxel:mine'))
    }

    /* Visibility: pause when hero is off-screen or tab hidden */
    let visible = true
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) loop() }, { threshold: 0 })
    io.observe(host)
    const onVis = () => { if (!document.hidden) loop() }
    document.addEventListener('visibilitychange', onVis)

    /* Animation loop */
    const clock = new THREE.Clock()
    const buildEnd = Math.max(...layers.map(l => (l.delay.length ? Math.max(...l.delay) : 0))) + 0.8
    let raf = 0
    let readySent = false

    function writeLayer(L: Layer, t: number, force: boolean) {
      const n = L.delay.length
      let dirty = false
      for (let i = 0; i < n; i++) {
        const local = built ? 1 : clamp01((t - L.delay[i]) / 0.7)
        if (!force && built && L.scale[i] === 1) continue
        const e = easeOutCubic(local)
        const s = Math.max(0.0001, (built ? 1 : easeOutBack(local)) * L.scale[i])
        dummy.position.set(L.pos[i * 3], L.pos[i * 3 + 1] + (1 - e) * 9, L.pos[i * 3 + 2])
        dummy.rotation.set(0, 0, 0)
        dummy.scale.setScalar(local <= 0 ? 0.0001 : s)
        dummy.updateMatrix()
        L.mesh.setMatrixAt(i, dummy.matrix)
        dirty = true
      }
      if (dirty) L.mesh.instanceMatrix.needsUpdate = true
    }

    // initial write
    layers.forEach(L => writeLayer(L, 0, true))

    function frame() {
      const dt = Math.min(clock.getDelta(), 0.05)
      const t = clock.elapsedTime

      // Build-in
      if (!built) {
        layers.forEach(L => writeLayer(L, t, true))
        if (t > buildEnd) {
          built = true
          layers.forEach(L => writeLayer(L, t, true))
        }
      }
      if (built && !readySent) { readySent = true; window.dispatchEvent(new CustomEvent('voxel:ready')) }

      // Mining animations
      if (mining.size) {
        const touched = new Set<Layer>()
        for (const [k, m] of mining) {
          const [li, i] = k.split(':').map(Number)
          const L = layers[li]
          const age = t - m.t0
          if (m.phase === 'out') {
            L.scale[i] = 1 - clamp01(age / 0.12)
            if (age > 0.12) { m.phase = 'gone'; L.scale[i] = 0 }
          } else if (m.phase === 'gone' && age > 4) {
            m.phase = 'in'; m.t0 = t
          } else if (m.phase === 'in') {
            const p = clamp01(age / 0.5)
            L.scale[i] = easeOutBack(p)
            if (p >= 1) { L.scale[i] = 1; mining.delete(k) }
          }
          touched.add(L)
          // write just this instance
          dummy.position.set(L.pos[i * 3], L.pos[i * 3 + 1], L.pos[i * 3 + 2])
          dummy.rotation.set(0, 0, 0)
          dummy.scale.setScalar(Math.max(0.0001, L.scale[i]))
          dummy.updateMatrix()
          L.mesh.setMatrixAt(i, dummy.matrix)
        }
        touched.forEach(L => { L.mesh.instanceMatrix.needsUpdate = true })
      }

      // Fragments
      let fragDirty = false
      for (let i = 0; i < FRAGS; i++) {
        const f = fragState[i]
        if (f.life <= 0) continue
        f.life -= dt * 1.1
        f.v.y -= 14 * dt
        f.p.addScaledVector(f.v, dt)
        dummy.position.copy(f.p)
        dummy.rotation.set(f.r.x * t, f.r.y * t, f.r.z * t)
        dummy.scale.setScalar(Math.max(0.0001, f.life))
        dummy.updateMatrix()
        frags.setMatrixAt(i, dummy.matrix)
        fragDirty = true
      }
      if (fragDirty) frags.instanceMatrix.needsUpdate = true

      // Spin + drag inertia
      if (!dragging) {
        spinVel *= 0.95
        world.rotation.y += (reduced ? 0 : 0.0016) + spinVel
      }

      // Scroll: lift the island and tilt as the hero scrolls away
      const sp = clamp01(window.scrollY / Math.max(1, window.innerHeight))
      world.position.y = sp * 6 + Math.sin(t * 0.6) * (reduced ? 0 : 0.25)
      world.rotation.x += ((tiltY * 0.06 + sp * 0.25) - world.rotation.x) * 0.05
      world.rotation.z += ((-tiltX * 0.04) - world.rotation.z) * 0.05

      // Beacon pulse
      if (beam && beamCore) {
        const on = built ? 1 : clamp01((t - buildEnd + 0.6) / 0.6)
        ;(beam.material as THREE.MeshBasicMaterial).opacity = on * (0.16 + Math.sin(t * 2.2) * 0.04)
        ;(beamCore.material as THREE.MeshBasicMaterial).opacity = on * (0.55 + Math.sin(t * 2.2) * 0.1)
      }
      oreLight.intensity = 50 + Math.sin(t * 1.7) * 12

      // Motes rise and wrap
      const mp = moteGeo.attributes.position as THREE.BufferAttribute
      for (let i = 0; i < MOTES; i++) {
        let y = mp.getY(i) + moteSpd[i] * dt * (reduced ? 0 : 1)
        if (y > maxY + 18) y = minY
        mp.setY(i, y)
      }
      mp.needsUpdate = true

      // Clouds drift
      for (const g of clouds.children) {
        g.position.x += g.userData.speed * dt * (reduced ? 0 : 1)
        if (g.position.x > 50) g.position.x = -50
      }
      stars.rotation.y += dt * 0.004

      if (pointerDirty && !dragging) { pick(); pointerDirty = false }

      renderer.render(scene, camera)
    }

    function loop() {
      cancelAnimationFrame(raf)
      const tick = () => {
        if (!visible || document.hidden) return
        frame()
        raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }
    loop()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect(); io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('pointerup', onUp)
      scene.traverse(o => {
        const m = o as THREE.Mesh
        if (m.geometry) m.geometry.dispose()
        const mat = m.material as THREE.Material | THREE.Material[] | undefined
        if (Array.isArray(mat)) mat.forEach(x => x.dispose()); else mat?.dispose()
      })
      cloudParts.length = 0
      renderer.dispose()
      el.remove()
    }
  }, [])

  return <div ref={hostRef} className={className} />
}
