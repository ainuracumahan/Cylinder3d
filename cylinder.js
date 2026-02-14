const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, -0.1, 4.5);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0xeeeeee);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.physicallyCorrectLights = true;
renderer.outputEncoding = THREE.sRGBEncoding;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;
document.body.appendChild(renderer.domElement);

// Жарықтар
const light = new THREE.PointLight(0xffffff, 1.5);
light.position.set(5, 5, 5);
light.castShadow = true;
scene.add(light);

const backLight = new THREE.PointLight(0xffffff, 0.8);
backLight.position.set(-5, 3, -5);
scene.add(backLight);

scene.add(new THREE.AmbientLight(0xffffff, 0.4));

// Шыны материал
const material = new THREE.MeshStandardMaterial({
    color: 0x1e3a8a,   // қою көк
    transparent: true,
    opacity: 0.6,
    roughness: 0.3,
    metalness: 0.4,

    envMapIntensity: 1.5,
    clearcoat: 1,
    clearcoatRoughness: 0.1
});



// Цилиндр
const cylinder = new THREE.Mesh(
    new THREE.CylinderGeometry(1, 1, 2, 64),
    material
);
cylinder.castShadow = true;
cylinder.position.y = 0.2;
scene.add(cylinder);



// Мышка
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
}
animate();
