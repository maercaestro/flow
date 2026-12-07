import * as THREE from 'three'

export function mountProductionLine(host, onCount) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
  renderer.setClearColor(0x000000, 0)
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  const scene = new THREE.Scene()
  const camera = new THREE.OrthographicCamera(-5, 5, 4, -4, .1, 80)
  const model = new THREE.Group()
  scene.add(model)
  const metal = color => new THREE.MeshStandardMaterial({ color, metalness: .32, roughness: .45 })
  const steel = metal('#9eadb7'), frame = metal('#354e5a'), rubber = metal('#18313a')
  const carton = metal('#e69a54'), tape = metal('#f5cf95'), paper = metal('#f3eee1')
  const light = new THREE.MeshBasicMaterial({ color: '#69f2cf' })
  const cube = new THREE.BoxGeometry()
  function box(x, y, z, width, height, depth, material, parent = model) {
    const mesh = new THREE.Mesh(cube, material)
    mesh.position.set(x, y, z)
    mesh.scale.set(width, height, depth)
    parent.add(mesh)
    return mesh
  }
  scene.add(new THREE.HemisphereLight(0xe6f6ff, 0x8293a0, 2.2))
  const key = new THREE.DirectionalLight(0xffedd6, 3)
  key.position.set(-2, 7, 5)
  scene.add(key)
  const grid = new THREE.GridHelper(18, 36, 0x315461, 0x315461)
  grid.material.transparent = true
  grid.material.opacity = .33
  grid.position.y = -.04
  scene.add(grid)
  for (const x of [-3.2, -.2, 3.2]) {
    for (const z of [-.77, .77]) {
      box(x, .53, z, .13, .95, .13, steel)
      box(x, .05, z, .36, .1, .36, frame)
    }
    box(x, .35, 0, .14, .12, 1.55, frame)
  }
  box(0, 1.09, 0, 8, .28, 1.9, rubber)
  for (const z of [-1, 1]) {
    box(0, 1.12, z, 8.12, .34, .09, steel)
    box(0, 1.15, z*1.055, 7.9, .045, .025, frame)
  }
  const roller = new THREE.CylinderGeometry(.095, .095, 1.92, 14)
  for (let i = 0; i < 39; i++) {
    const mesh = new THREE.Mesh(roller, steel)
    mesh.rotation.x = Math.PI / 2
    mesh.position.set(-3.8 + i * .2, 1.24, 0)
    model.add(mesh)
  }
  const scannerX = .55
  for (const z of [-1.22, 1.22]) {
    box(scannerX, 1.71, z, .23, 3.38, .23, frame)
    box(scannerX, .08, z, .55, .16, .48, steel)
    box(scannerX-.122, 2.45, z, .018, 1.55, .045, light)
  }
  box(scannerX, 3.4, 0, .3, .2, 2.68, steel)
  box(scannerX, 3.24, 0, .54, .28, .49, frame)
  box(scannerX, 3.07, 0, .28, .07, .3, light)
  const beam = new THREE.MeshBasicMaterial({ color: '#47edc1', transparent: true, opacity: .19, depthWrite: false, side: THREE.DoubleSide })
  const sheet = new THREE.BufferGeometry()
  sheet.setAttribute('position',new THREE.Float32BufferAttribute([
    scannerX,3.06,-.1, scannerX,1.35,-.93, scannerX,1.35,.93,
    scannerX,3.06,-.1, scannerX,1.35,.93, scannerX,3.06,.1
  ],3))
  model.add(new THREE.Mesh(sheet, beam))
  box(scannerX, 1.36, 0, .04, .02, 1.89, light)
  const parcels = [-2.8, -.4, 2].map(x => {
    const parcel = new THREE.Group()
    parcel.position.x = x
    model.add(parcel)
    box(0, 1.74, 0, .98, .78, .86, carton, parcel)
    box(0, 2.139, 0, .16, .015, .86, tape, parcel)
    box(0, 1.77, .434, .16, .72, .014, tape, parcel)
    box(.28, 1.79, .44, .24, .2, .014, paper, parcel)
    for (let i=0; i<5; i++) box(.2+i*.035,1.79,.45,.015,.13,.01,rubber,parcel)
    return parcel
  })
  let time = 0, count = 0, raf = 0, playing = true, visible = false
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  playing = !motion.matches
  function draw() { renderer.render(scene, camera) }
  function tick(now) {
    const delta = Math.min((now - time) / 1000, .05)
    time = now
    for (const parcel of parcels) {
      const before = parcel.position.x
      parcel.position.x += delta * .75
      if (before < scannerX && parcel.position.x >= scannerX) onCount(++count)
      if (parcel.position.x > 3.65) parcel.position.x -= 7.2
    }
    draw()
    raf = requestAnimationFrame(tick)
  }
  function schedule() {
    cancelAnimationFrame(raf)
    if (visible && playing && !document.hidden) {
      time = performance.now()
      raf = requestAnimationFrame(tick)
    } else draw()
  }
  function size() {
    const { width, height } = host.getBoundingClientRect()
    if (!width || !height) return
    const aspect = width / height
    const half = Math.max(2.85, 4.6 / aspect)
    camera.left = -half * aspect
    camera.right = half * aspect
    camera.top = half
    camera.bottom = -half
    camera.position.set(7, 6.8, 9)
    camera.lookAt(0,1.55,0)
    camera.updateProjectionMatrix()
    renderer.setSize(width, height)
    draw()
  }
  host.appendChild(renderer.domElement)
  const resize = new ResizeObserver(size)
  resize.observe(host)
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule() })
  observer.observe(host)
  document.addEventListener('visibilitychange', schedule)
  size()
  return {
    play(value) { playing = value; schedule() },
    dispose() {
      cancelAnimationFrame(raf)
      observer.disconnect()
      resize.disconnect()
      document.removeEventListener('visibilitychange', schedule)
      const resources = new Set()
      scene.traverse(object => {
        if (object.geometry) resources.add(object.geometry)
        if (object.material) resources.add(object.material)
      })
      resources.forEach(resource => resource.dispose())
      renderer.dispose()
      renderer.domElement.remove()
    }
  }
}
