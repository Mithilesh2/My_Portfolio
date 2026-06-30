// Three.js 3D Portfolio Graphics System
// Creates a high-performance interactive background starfield and a holographic skill globe

document.addEventListener("DOMContentLoaded", () => {
  // Check if Three.js is loaded
  if (typeof THREE === "undefined") {
    console.error("Three.js is not loaded. 3D effects will be disabled.");
    return;
  }

  // --- Dynamic Glow Canvas Texture Generator ---
  function createGlowTexture(colorStr, size = 64) {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.2, colorStr);
    grad.addColorStop(0.5, colorStr.replace('rgb', 'rgba').replace(')', ', 0.3)'));
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    const texture = new THREE.CanvasTexture(canvas);
    return texture;
  }



  // --- 1. FULL-SCREEN BACKGROUND PARTICLE SYSTEM ---
  const initBackgroundStarfield = () => {
    const canvas = document.getElementById("bg-canvas");
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 30;

    // Create drifting stars
    const starsCount = 500;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(starsCount * 3);
    const colors = new Float32Array(starsCount * 3);

    // Cyan/Blue theme
    const colorPalette = [
      new THREE.Color(0x38bdf8), // cyan
      new THREE.Color(0x0284c7), // dark blue
      new THREE.Color(0x818cf8), // indigo
      new THREE.Color(0xa855f7)  // purple
    ];

    for (let i = 0; i < starsCount * 3; i += 3) {
      // Position
      positions[i] = (Math.random() - 0.5) * 80;     // X
      positions[i + 1] = (Math.random() - 0.5) * 80; // Y
      positions[i + 2] = (Math.random() - 0.5) * 50; // Z

      // Color
      const randomColor = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      colors[i] = randomColor.r;
      colors[i + 1] = randomColor.g;
      colors[i + 2] = randomColor.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Star Material
    const starTexture = createGlowTexture('rgb(56, 189, 248)', 32);
    const material = new THREE.PointsMaterial({
      size: 0.6,
      map: starTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const starField = new THREE.Points(geometry, material);
    scene.add(starField);

    // Mouse Tracking for Parallax
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    window.addEventListener("mousemove", (event) => {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 4;
      mouseY = (event.clientY / window.innerHeight - 0.5) * 4;
    });

    // Scroll Tracking for Drift
    let scrollY = 0;
    window.addEventListener("scroll", () => {
      scrollY = window.scrollY;
    });

    // Animation Loop
    const animate = () => {
      requestAnimationFrame(animate);

      // Smooth mouse follow
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      // Parallax effect
      starField.rotation.y = targetX * 0.08;
      starField.rotation.x = -targetY * 0.08;

      // Gentle auto-rotation
      starField.rotation.z += 0.0003;

      // Star size
      material.size = 0.6;

      // Drift upward based on scroll
      starField.position.y = scrollY * 0.012;

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    window.addEventListener("resize", () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });
  };

  // --- 2. HERO SECTION 3D HOLOGRAPHIC GLOBE ---
  const initHologramGlobe = () => {
    const container = document.getElementById("home-3d-container");
    if (!container) return;

    // Create Canvas inside container
    const canvas = document.createElement("canvas");
    canvas.id = "home-3d-canvas";
    container.appendChild(canvas);

    const width = container.clientWidth;
    const height = container.clientHeight || width; // Default to square if height is 0

    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 7.5;

    // Central Globe Group to host all sub-elements
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // --- Sub-element A: 3D Hologram Particle Sphere ---
    const globeRadius = 1.6;
    const sphereGeometry = new THREE.SphereGeometry(globeRadius, 28, 28);
    const particleGeometry = new THREE.BufferGeometry();
    const spherePositions = sphereGeometry.attributes.position.array;
    const sphereVerticesCount = spherePositions.length / 3;

    const globePositions = new Float32Array(spherePositions.length);
    const globeColors = new Float32Array(spherePositions.length);

    const globeColor = new THREE.Color(0x38bdf8); // Cyan core glow

    for (let i = 0; i < spherePositions.length; i += 3) {
      // Add subtle noise/jitter for digital effect
      const jitter = 0.03;
      globePositions[i] = spherePositions[i] + (Math.random() - 0.5) * jitter;
      globePositions[i + 1] = spherePositions[i + 1] + (Math.random() - 0.5) * jitter;
      globePositions[i + 2] = spherePositions[i + 2] + (Math.random() - 0.5) * jitter;

      // Color gradation (slight tint shifts based on height)
      const ratio = (spherePositions[i + 1] + globeRadius) / (globeRadius * 2);
      const lerpedColor = globeColor.clone().lerp(new THREE.Color(0xa855f7), ratio * 0.5);

      globeColors[i] = lerpedColor.r;
      globeColors[i + 1] = lerpedColor.g;
      globeColors[i + 2] = lerpedColor.b;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(globePositions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(globeColors, 3));

    const globeTexture = createGlowTexture('rgb(56, 189, 248)', 64);
    const globeMaterial = new THREE.PointsMaterial({
      size: 0.12,
      map: globeTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const globePoints = new THREE.Points(particleGeometry, globeMaterial);
    globeGroup.add(globePoints);

    // --- Sub-element B: Wireframe Constellation Overlay ---
    // Using a wireframe sphere mesh with low opacity to show connections
    const wireframeGeo = new THREE.IcosahedronGeometry(globeRadius * 0.99, 2);
    const wireframeMat = new THREE.MeshBasicMaterial({
      color: 0x0284c7,
      wireframe: true,
      transparent: true,
      opacity: 0.15,
      blending: THREE.AdditiveBlending
    });
    const globeWireframe = new THREE.Mesh(wireframeGeo, wireframeMat);
    globeGroup.add(globeWireframe);

    // --- Sub-element C: Outer Floating Orbital Rings ---
    const ringGroup = new THREE.Group();
    globeGroup.add(ringGroup);

    const createOrbitRing = (radius, colorHex, rotX, rotY) => {
      // Generate a circular path of lines
      const ringGeo = new THREE.BufferGeometry();
      const points = [];
      const segments = 128;
      for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI * 2;
        points.push(new THREE.Vector3(Math.cos(theta) * radius, 0, Math.sin(theta) * radius));
      }
      ringGeo.setFromPoints(points);

      const ringMat = new THREE.LineBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0.25,
        blending: THREE.AdditiveBlending
      });

      const lineRing = new THREE.Line(ringGeo, ringMat);
      lineRing.rotation.x = rotX;
      lineRing.rotation.y = rotY;
      ringGroup.add(lineRing);
    };

    createOrbitRing(2.3, 0x38bdf8, Math.PI / 4, Math.PI / 6);
    createOrbitRing(2.6, 0xa855f7, -Math.PI / 3, Math.PI / 4);

    // --- Sub-element D: Orbiting 3D Skill Nodes ---
    // Skill specs matching Mithilesh's resume
    const skillsList = [
      { name: 'Python', color: 'rgb(56, 189, 248)', hex: 0x38bdf8, angle: 0, speed: 0.012, radius: 2.2, yOffset: 0.4 },
      { name: 'JavaScript', color: 'rgb(245, 158, 11)', hex: 0xf59e0b, angle: Math.PI * 0.33, speed: 0.010, radius: 2.4, yOffset: -0.3 },
      { name: 'ASP.NET Core', color: 'rgb(168, 85, 247)', hex: 0xa855f7, angle: Math.PI * 0.66, speed: 0.008, radius: 2.6, yOffset: 0.2 },
      { name: 'FiveM & Lua', color: 'rgb(239, 68, 68)', hex: 0xef4444, angle: Math.PI * 1.0, speed: 0.014, radius: 2.3, yOffset: -0.4 },
      { name: 'SQL Server', color: 'rgb(16, 185, 129)', hex: 0x10b981, angle: Math.PI * 1.33, speed: 0.011, radius: 2.5, yOffset: 0.5 },
      { name: 'Blender & 3D', color: 'rgb(236, 72, 153)', hex: 0xec4899, angle: Math.PI * 1.66, speed: 0.009, radius: 2.7, yOffset: -0.1 }
    ];

    const nodesGroup = new THREE.Group();
    globeGroup.add(nodesGroup);

    skillsList.forEach((skill) => {
      // 1. Create a 3D Mesh indicator for the node (glowing sphere)
      const nodeGeo = new THREE.SphereGeometry(0.09, 16, 16);
      const nodeTex = createGlowTexture(skill.color, 32);
      const nodeMat = new THREE.MeshBasicMaterial({
        color: skill.hex,
        map: nodeTex,
        transparent: true,
        blending: THREE.AdditiveBlending
      });
      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
      nodesGroup.add(nodeMesh);
      skill.mesh = nodeMesh;

      // 2. Create the HTML skill badge DOM element dynamically
      const badge = document.createElement("div");
      badge.className = "three-skill-badge";
      badge.style.borderLeftColor = skill.color;
      badge.innerHTML = `<span>${skill.name}</span>`;
      container.appendChild(badge);
      skill.element = badge;
    });

    // --- Interactive Camera Controls & Tilts ---
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    let dragVelocityX = 0;
    let dragVelocityY = 0;

    // Track mouse coordinates for subtle parallax tilt when not dragging
    container.addEventListener("mousemove", (event) => {
      if (isDragging) return;
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      mouseX = (x / rect.width - 0.5) * 1.5;
      mouseY = (y / rect.height - 0.5) * 1.5;
    });

    // Touch/Mouse Drag to spin the Globe manually
    const startDrag = (clientX, clientY) => {
      isDragging = true;
      previousMousePosition = { x: clientX, y: clientY };
    };

    const handleDrag = (clientX, clientY) => {
      if (!isDragging) return;
      const deltaX = clientX - previousMousePosition.x;
      const deltaY = clientY - previousMousePosition.y;

      dragVelocityX = deltaX * 0.005;
      dragVelocityY = deltaY * 0.005;

      globeGroup.rotation.y += dragVelocityX;
      globeGroup.rotation.x += dragVelocityY;

      previousMousePosition = { x: clientX, y: clientY };
    };

    const stopDrag = () => {
      isDragging = false;
    };

    canvas.addEventListener("mousedown", (e) => startDrag(e.clientX, e.clientY));
    window.addEventListener("mousemove", (e) => handleDrag(e.clientX, e.clientY));
    window.addEventListener("mouseup", stopDrag);

    canvas.addEventListener("touchstart", (e) => {
      if (e.touches.length === 1) startDrag(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    window.addEventListener("touchmove", (e) => {
      if (e.touches.length === 1) handleDrag(e.touches[0].clientX, e.touches[0].clientY);
    });
    window.addEventListener("touchend", stopDrag);

    // --- Animation and Projection Loop ---
    const clock = new THREE.Clock();

    const animate = () => {
      requestAnimationFrame(animate);

      const delta = clock.getDelta();
      const elapsedTime = clock.getElapsedTime();

      // 1. Scene Rotations
      if (!isDragging) {
        // Apply inertia drag decay
        dragVelocityX *= 0.95;
        dragVelocityY *= 0.95;
        globeGroup.rotation.y += dragVelocityX;
        globeGroup.rotation.x += dragVelocityY;

        // Mouse hover parallax tilt
        targetRotationY += (mouseX - targetRotationY) * 0.05;
        targetRotationX += (mouseY - targetRotationX) * 0.05;

        // Auto constant spin merged with mouse parallax
        globeGroup.rotation.y = elapsedTime * 0.06 + targetRotationY;
        globePoints.rotation.y = elapsedTime * 0.02; // relative counter-rotation

        // Tilt bounds
        globeWireframe.rotation.x = Math.sin(elapsedTime * 0.1) * 0.1;
      }

      // Set globe wireframe size
      globeWireframe.scale.setScalar(1.0);

      // Hologram particle size
      globeMaterial.size = 0.12;

      // Ring rotations and scaling
      ringGroup.rotation.y = elapsedTime * 0.04;
      ringGroup.rotation.x = Math.sin(elapsedTime * 0.2) * 0.08;
      ringGroup.scale.setScalar(1.0);

      // 2. Update Orbiting Skill Nodes position
      skillsList.forEach((skill) => {
        // Orbit speed
        skill.angle += skill.speed;

        // Orbit coordinates
        const currentRadius = skill.radius;
        const x = Math.cos(skill.angle) * currentRadius;
        const z = Math.sin(skill.angle) * currentRadius;
        const y = Math.sin(skill.angle * 1.5) * skill.yOffset; // wave animation

        skill.mesh.position.set(x, y, z);

        // 3. Project 3D coordinates of the mesh onto the 2D HTML canvas overlay
        const tempVector = new THREE.Vector3();
        skill.mesh.getWorldPosition(tempVector);

        // Project to screen coordinate system (-1 to +1 space)
        tempVector.project(camera);

        // Convert projection coordinates to pixel coordinates
        const rect = container.getBoundingClientRect();
        const screenX = (tempVector.x * 0.5 + 0.5) * rect.width;
        const screenY = (-tempVector.y * 0.5 + 0.5) * rect.height;

        const badgeEl = skill.element;
        if (badgeEl) {
          // Check if behind the camera or globe center (depth fading)
          // Look at position relative to camera focal distance
          const cameraRelative = skill.mesh.position.clone().applyMatrix4(camera.matrixWorldInverse);

          if (cameraRelative.z > 0) {
            // Node is behind camera plane, hide it
            badgeEl.style.opacity = "0";
            badgeEl.style.pointerEvents = "none";
          } else {
            // Scale opacity based on z-depth distance (Z coordinates in Three camera are negative in front of camera)
            const depth = cameraRelative.z; // e.g. -5 to -10
            const maxDepth = -9.5;
            const minDepth = -5.0;

            // Fading logic for background nodes
            let opacity = 1.0;
            if (depth < -7.5) {
              opacity = Math.max(0.15, 1.0 - (Math.abs(depth) - 7.5) / 2.0);
            }

            // Apply coordinates
            badgeEl.style.transform = `translate(-50%, -50%) translate(${screenX}px, ${screenY}px)`;
            badgeEl.style.opacity = opacity;

            // If it is very faint, disable pointer clicks
            if (opacity < 0.3) {
              badgeEl.style.pointerEvents = "none";
              badgeEl.style.zIndex = "1";
            } else {
              badgeEl.style.pointerEvents = "auto";
              badgeEl.style.zIndex = "10";
            }
          }
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler for home Canvas
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height || w; // handle flex box height = 0

        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });

    resizeObserver.observe(container);
  };

  // Run initializations
  initBackgroundStarfield();
  initHologramGlobe();
});
