import * as THREE from 'three'

export function initHero3D(canvas) {
  const scene = new THREE.Scene()
  scene.fog = new THREE.FogExp2(0xfcfcfd, 0.032)

  const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  )
  camera.position.z = 6.2

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  })
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setClearColor(0xfcfcfd, 0)

  const mouse = { x: 0, y: 0 }
  const targetRotation = { x: 0, y: 0 }

  window.addEventListener('mousemove', (e) => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1
    mouse.y = -(e.clientY / window.innerHeight) * 2 + 1
  })

  // ===== Central Luxury Medallion (Logo) =====
  const logoGroup = new THREE.Group()

  // 1. Ceramic White Disc (Light theme brand ivory, matte textured)
  const discGeo = new THREE.CylinderGeometry(1.4, 1.4, 0.16, 64)
  const discMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.85,
    metalness: 0.10,
    bumpScale: 0.05,
  })
  const discMesh = new THREE.Mesh(discGeo, discMat)
  discMesh.rotation.x = Math.PI / 2
  logoGroup.add(discMesh)

  // 2. Navy Border Ring (Brand authentic royal blue, satin)
  const borderGeo = new THREE.TorusGeometry(1.4, 0.04, 16, 80)
  const borderMat = new THREE.MeshStandardMaterial({
    color: 0x0f357c,
    roughness: 0.45,
    metalness: 0.80,
  })
  const borderMesh = new THREE.Mesh(borderGeo, borderMat)
  logoGroup.add(borderMesh)

  // 3. Extruded Gold Crown Shape (Brand authentic gold, satin brushed)
  const shape = new THREE.Shape()
  shape.moveTo(-0.45, -0.3)
  shape.lineTo(0.45, -0.3)
  shape.lineTo(0.45, -0.24)
  // Right spike
  shape.lineTo(0.52, 0.08)
  shape.lineTo(0.41, 0.19)
  shape.lineTo(0.30, 0.08)
  // Dip
  shape.lineTo(0.19, -0.15)
  // Center spike
  shape.lineTo(0.26, 0.15)
  shape.lineTo(0.0, 0.42)
  shape.lineTo(-0.26, 0.15)
  // Dip
  shape.lineTo(-0.19, -0.15)
  // Left spike
  shape.lineTo(-0.30, 0.08)
  shape.lineTo(-0.41, 0.19)
  shape.lineTo(-0.52, 0.08)
  // Left bottom
  shape.lineTo(-0.45, -0.24)
  shape.lineTo(-0.45, -0.3)

  const extrudeSettings = {
    depth: 0.1,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.015,
    bevelThickness: 0.015,
  }
  const crownGeo = new THREE.ExtrudeGeometry(shape, extrudeSettings)
  const crownMat = new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    roughness: 0.35,
    metalness: 0.80,
  })
  const crownMesh = new THREE.Mesh(crownGeo, crownMat)
  crownMesh.position.set(0, 0.05, 0.08)
  logoGroup.add(crownMesh)

  scene.add(logoGroup)

  // ===== Orbiting Metallic Rings =====
  const rings = []
  const ringConfigs = [
    { radius: 2.3, tube: 0.012, color: 0x0f357c, speed: 0.002, tilt: 0.4, metalness: 0.85, roughness: 0.25 },
    { radius: 2.8, tube: 0.01, color: 0xd4af37, speed: -0.0015, tilt: -0.6, metalness: 0.85, roughness: 0.25 },
    { radius: 3.2, tube: 0.008, color: 0x788896, speed: 0.001, tilt: 0.9, metalness: 0.85, roughness: 0.25 },
  ]

  ringConfigs.forEach((cfg, i) => {
    const ringGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 8, 120)
    const ringMat = new THREE.MeshStandardMaterial({
      color: cfg.color,
      transparent: true,
      opacity: 0.6,
      metalness: cfg.metalness,
      roughness: cfg.roughness,
    })
    const ring = new THREE.Mesh(ringGeo, ringMat)
    ring.rotation.x = cfg.tilt
    ring.rotation.y = i * 0.8
    ring.userData = { speed: cfg.speed, baseTilt: cfg.tilt }
    scene.add(ring)
    rings.push(ring)
  })

  // ===== Luxury Gold & Champagne Particle Field =====
  const particleCount = 1200
  const positions = new Float32Array(particleCount * 3)
  const colors = new Float32Array(particleCount * 3)

  for (let i = 0; i < particleCount; i++) {
    const i3 = i * 3
    const radius = 3 + Math.random() * 8
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)

    positions[i3] = radius * Math.sin(phi) * Math.cos(theta)
    positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
    positions[i3 + 2] = radius * Math.cos(phi)

    // Mix Royal Blue, Gold, and Steel Slate stars
    const r = Math.random()
    if (r < 0.4) {
      // Royal Blue: #0f357c
      colors[i3] = 0.06
      colors[i3 + 1] = 0.21
      colors[i3 + 2] = 0.49
    } else if (r < 0.8) {
      // Gold: #d4af37
      colors[i3] = 0.83
      colors[i3 + 1] = 0.69
      colors[i3 + 2] = 0.22
    } else {
      // Steel Slate: #788896
      colors[i3] = 0.47
      colors[i3 + 1] = 0.53
      colors[i3 + 2] = 0.59
    }
  }

  const particleGeo = new THREE.BufferGeometry()
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3))

  const particleMat = new THREE.PointsMaterial({
    size: 0.025,
    vertexColors: true,
    transparent: true,
    opacity: 0.65,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  })
  const particles = new THREE.Points(particleGeo, particleMat)
  scene.add(particles)

  // ===== Floating Chrome & Brand Theme Orbs =====
  const orbs = []
  const orbColors = [0x0f357c, 0xd4af37, 0x788896]
  for (let i = 0; i < 6; i++) {
    const orbGeo = new THREE.SphereGeometry(0.05 + Math.random() * 0.03, 16, 16)
    const orbMat = new THREE.MeshBasicMaterial({
      color: orbColors[i % 3],
      transparent: true,
      opacity: 0.6,
    })
    const orb = new THREE.Mesh(orbGeo, orbMat)
    const angle = (i / 6) * Math.PI * 2
    const dist = 2.4 + Math.random() * 1.4
    orb.position.set(
      Math.cos(angle) * dist,
      (Math.random() - 0.5) * 2,
      Math.sin(angle) * dist
    )
    orb.userData = {
      angle,
      dist,
      speed: 0.0015 + Math.random() * 0.002,
      yOffset: orb.position.y,
      ySpeed: 0.4 + Math.random() * 0.6,
    }
    scene.add(orb)
    orbs.push(orb)
  }

  // ===== Premium Light Theme Studio Lighting =====
  scene.add(new THREE.AmbientLight(0xffffff, 0.7))
  
  const dirLight = new THREE.DirectionalLight(0xffffff, 1.2) // Key light
  dirLight.position.set(-2, 3, 4)
  scene.add(dirLight)
  
  const pointLight1 = new THREE.PointLight(0x788896, 0.8, 20) // Slate Silver highlight
  pointLight1.position.set(4, 3, 5)
  scene.add(pointLight1)
 
  const pointLight2 = new THREE.PointLight(0xd4af37, 0.6, 20) // Warm Gold fill
  pointLight2.position.set(-5, -2, 4)
  scene.add(pointLight2)
 
  const pointLight3 = new THREE.PointLight(0xffffff, 0.5, 15) // Secondary highlight
  pointLight3.position.set(0, 5, -2)
  scene.add(pointLight3)
 
  // Medallion Halo Backlight
  const backlight = new THREE.PointLight(0xd4af37, 1.0, 10) // Warm gold backlight halo
  backlight.position.set(0, 0, -1.5)
  scene.add(backlight)

  let time = 0
  let animationId

  function animate() {
    animationId = requestAnimationFrame(animate)
    time += 0.008

    targetRotation.x += (mouse.y * 0.25 - targetRotation.x) * 0.05
    targetRotation.y += (mouse.x * 0.25 - targetRotation.y) * 0.05

    // Smooth camera parallax based on mouse coords
    camera.position.x += (mouse.x * 0.8 - camera.position.x) * 0.05
    camera.position.y += (mouse.y * 0.8 - camera.position.y) * 0.05
    camera.lookAt(0, 0, 0)

    // Smooth emblem rotation
    logoGroup.rotation.y = time * 0.12 + targetRotation.y
    logoGroup.rotation.x = Math.sin(time * 0.4) * 0.08 + targetRotation.x

    rings.forEach((ring) => {
      ring.rotation.z += ring.userData.speed
      ring.rotation.x = ring.userData.baseTilt + Math.sin(time * 0.4) * 0.08
    })

    particles.rotation.y = time * 0.015
    particles.rotation.x = Math.sin(time * 0.08) * 0.04

    orbs.forEach((orb) => {
      orb.userData.angle += orb.userData.speed
      orb.position.x = Math.cos(orb.userData.angle) * orb.userData.dist
      orb.position.z = Math.sin(orb.userData.angle) * orb.userData.dist
      orb.position.y =
        orb.userData.yOffset + Math.sin(time * orb.userData.ySpeed) * 0.25
    })

    pointLight1.position.x = Math.sin(time * 0.5) * 6
    pointLight1.position.y = Math.cos(time * 0.4) * 4

    renderer.render(scene, camera)
  }

  function onResize() {
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  }

  window.addEventListener('resize', onResize)
  animate()

  return () => {
    cancelAnimationFrame(animationId)
    window.removeEventListener('resize', onResize)
    renderer.dispose()
    discGeo.dispose()
    discMat.dispose()
    borderGeo.dispose()
    borderMat.dispose()
    crownGeo.dispose()
    crownMat.dispose()
    particleGeo.dispose()
    particleMat.dispose()
  }
}
