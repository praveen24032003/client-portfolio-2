const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const magneticButtons = document.querySelectorAll(".btn");
magneticButtons.forEach((btn) => {
  btn.addEventListener("mousemove", (event) => {
    const rect = btn.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 10;
    btn.style.transform = `translate(${x}px, ${y}px)`;
  });
  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "translate(0, 0)";
  });
});

gsap.utils.toArray(".section").forEach((section, i) => {
  gsap.from(section, {
    opacity: 0,
    y: 80,
    duration: 1.2,
    delay: i * 0.05,
    scrollTrigger: {
      trigger: section,
      start: "top 85%",
    },
  });
});

const badges = document.querySelectorAll(".badge");
badges.forEach((badge, index) => {
  badge.style.animationDelay = `${index * 0.1}s`;
});

const canvas = document.getElementById("holoSphere");
if (canvas) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
  });
  renderer.setPixelRatio(window.devicePixelRatio);

  const resizeSphere = () => {
    const width = canvas.clientWidth || 400;
    const height = canvas.clientHeight || 400;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };

  resizeSphere();

  const geometry = new THREE.SphereGeometry(1.5, 32, 32);
  const material = new THREE.PointsMaterial({
    color: 0x6adfff,
    size: 0.06,
  });
  const sphere = new THREE.Points(geometry, material);
  scene.add(sphere);
  camera.position.z = 4;

  const circuitLines = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.SphereGeometry(1.5, 12, 12)),
    new THREE.LineBasicMaterial({
      color: 0xb55bff,
      transparent: true,
      opacity: 0.6,
    })
  );
  scene.add(circuitLines);

  function animate() {
    requestAnimationFrame(animate);
    sphere.rotation.y += 0.002;
    sphere.rotation.x += 0.001;
    circuitLines.rotation.y -= 0.0015;
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener("resize", resizeSphere);
}

const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const consoleOutput = document.querySelector(".console-output");
    if (consoleOutput) {
      consoleOutput.innerHTML += "<p>&gt; Signal dispatched. Awaiting reply...</p>";
    }
    contactForm.reset();
  });
}

