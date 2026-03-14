import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// 场景初始化
const container = document.getElementById('canvas-container');
if (!container) {
    throw new Error('Canvas container not found');
}

// 创建场景
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a1a);

// 创建渲染器
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
// 启用阴影渲染
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

// ============================================
// 相机视角配置
// ============================================
// 相机位置设置为 (5, 5, 10)
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.set(5, 5, 10);
// 目标看向 (0, 0, 0)
camera.lookAt(0, 0, 0);

// ============================================
// 相机控制逻辑：支持鼠标拖拽旋转视角、滚轮缩放视角
// ============================================
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; // 启用阻尼效果，使旋转更平滑
controls.dampingFactor = 0.05;
controls.enableZoom = true; // 启用滚轮缩放
controls.enablePan = false; // 禁用平移
controls.target.set(0, 0, 0); // 控制目标点看向 (0, 0, 0)
controls.update();

// ============================================
// 光影配置
// ============================================
// 环境光（Intensity=0.3）
const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
scene.add(ambientLight);

// 方向光（位置 (10, 10, 10)，Intensity=0.8）
const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(10, 10, 10);
// 启用方向光阴影
directionalLight.castShadow = true;
// 配置阴影质量
directionalLight.shadow.mapSize.width = 2048;
directionalLight.shadow.mapSize.height = 2048;
directionalLight.shadow.camera.near = 0.5;
directionalLight.shadow.camera.far = 50;
scene.add(directionalLight);

// ============================================
// 创建立方体
// ============================================
const geometry = new THREE.BoxGeometry(2, 2, 2);

// 材质配置：MeshStandardMaterial，金属度(metalness)=0.7、粗糙度(roughness)=0.3，颜色为 #409eff
const material = new THREE.MeshStandardMaterial({
    color: 0x409eff,
    metalness: 0.7,
    roughness: 0.3
});

const cube = new THREE.Mesh(geometry, material);
// 立方体初始位置设置为 (0, 0, 0)
cube.position.set(0, 0, 0);
// 启用立方体投射和接收阴影
cube.castShadow = true;
cube.receiveShadow = true;
scene.add(cube);

// 添加地面以更好地展示阴影效果
const planeGeometry = new THREE.PlaneGeometry(20, 20);
const planeMaterial = new THREE.MeshStandardMaterial({
    color: 0x333333,
    roughness: 0.8,
    metalness: 0.2
});
const plane = new THREE.Mesh(planeGeometry, planeMaterial);
plane.rotation.x = -Math.PI / 2;
plane.position.y = -1.5;
plane.receiveShadow = true;
scene.add(plane);

// 添加辅助网格
const gridHelper = new THREE.GridHelper(20, 20, 0x444444, 0x222222);
gridHelper.position.y = -1.49;
scene.add(gridHelper);

// ============================================
// 动画循环
// ============================================
function animate() {
    requestAnimationFrame(animate);
    
    // 立方体轻微旋转，增加动态效果
    cube.rotation.x += 0.005;
    cube.rotation.y += 0.01;
    
    // 更新控制器
    controls.update();
    
    renderer.render(scene, camera);
}

// ============================================
// 窗口大小调整
// ============================================
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// 启动动画
animate();