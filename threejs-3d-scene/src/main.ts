/**
 * Three.js 3D 交互场景 - 主入口文件
 * 功能：创建具有PBR材质、光影效果和交互控制的3D立方体场景
 * 
 * 核心配置：
 * - 立方体位置：(0, 0, 0)
 * - 相机位置：(5, 5, 10)，目标点：(0, 0, 0)
 * - 材质：MeshStandardMaterial，金属度0.7，粗糙度0.3，颜色#409eff
 * - 光照：环境光强度0.3 + 方向光强度0.8（位置10,10,10）
 * - 交互：鼠标拖拽旋转、滚轮缩放
 */

import * as THREE from 'three';

// 全局变量声明
let scene: THREE.Scene;
let camera: THREE.PerspectiveCamera;
let renderer: THREE.WebGLRenderer;
let cube: THREE.Mesh;
let ambientLight: THREE.AmbientLight;
let directionalLight: THREE.DirectionalLight;

// 相机控制相关变量
let isDragging = false;
let previousMousePosition = { x: 0, y: 0 };
let cameraDistance = 12; // 相机距离原点的距离
let cameraTheta = Math.PI / 4; // 水平角度（弧度）
let cameraPhi = Math.PI / 4; // 垂直角度（弧度）

/**
 * 初始化3D场景
 * 负责创建场景、相机、渲染器等基础组件
 */
function initScene(): void {
    // 创建场景对象 - 所有3D对象的容器
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0f1419); // 深蓝色背景，增强视觉效果

    // 创建透视相机 - 定义视角参数
    camera = new THREE.PerspectiveCamera(
        75, // 视野角度（FOV）- 决定视野范围
        window.innerWidth / window.innerHeight, // 宽高比
        0.1, // 近裁剪面 - 小于此距离的物体不可见
        1000 // 远裁剪面 - 大于此距离的物体不可见
    );

    // 设置相机初始位置 - 空间坐标 (5, 5, 10)
    updateCameraPosition();
    
    // 相机看向原点 (0, 0, 0)
    camera.lookAt(0, 0, 0);

    // 创建WebGL渲染器 - 负责将3D场景渲染到2D画布
    renderer = new THREE.WebGLRenderer({ 
        antialias: true, // 开启抗锯齿，提升画质
        alpha: true // 支持透明背景
    });
    renderer.setSize(window.innerWidth, window.innerHeight); // 设置渲染尺寸
    renderer.setPixelRatio(window.devicePixelRatio); // 适配设备像素比
    renderer.shadowMap.enabled = true; // 启用阴影映射
    renderer.shadowMap.type = THREE.PCFSoftShadowMap; // 使用柔和阴影
    
    // 将渲染器DOM元素添加到页面
    document.getElementById('container')!.appendChild(renderer.domElement);
}

/**
 * 创建3D立方体
 * 使用MeshStandardMaterial材质，支持PBR渲染
 */
function createCube(): void {
    // 创建立方体几何体 - 尺寸为2x2x2单位
    const geometry = new THREE.BoxGeometry(2, 2, 2);
    
    // 创建MeshStandardMaterial材质 - PBR物理材质
    const material = new THREE.MeshStandardMaterial({
        color: 0x409eff, // 颜色值 #409eff - 明亮的蓝色
        metalness: 0.7, // 金属度 - 0.7表示较强的金属质感
        roughness: 0.3, // 粗糙度 - 0.3表示相对光滑的表面
    });

    // 创建网格对象 - 几何体 + 材质
    cube = new THREE.Mesh(geometry, material);
    
    // 设置立方体位置 - 空间坐标 (0, 0, 0)
    cube.position.set(0, 0, 0);
    
    // 启用阴影 - 立方体会投射和接收阴影
    cube.castShadow = true;
    cube.receiveShadow = true;
    
    // 将立方体添加到场景
    scene.add(cube);
}

/**
 * 设置场景光照
 * 包含环境光和方向光，营造真实的光影效果
 */
function setupLighting(): void {
    // 创建环境光 - 提供基础照明，强度0.3
    ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);

    // 创建方向光 - 模拟太阳光，强度0.8，位置(10, 10, 10)
    directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 10, 10); // 设置光源位置
    
    // 配置阴影参数
    directionalLight.castShadow = true; // 启用阴影投射
    directionalLight.shadow.mapSize.width = 2048; // 阴影贴图宽度
    directionalLight.shadow.mapSize.height = 2048; // 阴影贴图高度
    directionalLight.shadow.camera.near = 0.5; // 阴影相机近裁剪面
    directionalLight.shadow.camera.far = 50; // 阴影相机远裁剪面
    directionalLight.shadow.camera.left = -10; // 阴影相机左边界
    directionalLight.shadow.camera.right = 10; // 阴影相机右边界
    directionalLight.shadow.camera.top = 10; // 阴影相机上边界
    directionalLight.shadow.camera.bottom = -10; // 阴影相机下边界
    
    scene.add(directionalLight);
}

/**
 * 创建地面平面
 * 用于接收阴影，增强场景真实感
 */
function createGround(): void {
    const groundGeometry = new THREE.PlaneGeometry(20, 20);
    const groundMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x333333, // 深灰色地面
        roughness: 0.8, // 较粗糙的表面
        metalness: 0.1 // 微弱的金属感
    });
    
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2; // 旋转为水平面
    ground.position.y = -2; // 位于立方体下方
    ground.receiveShadow = true; // 接收阴影
    
    scene.add(ground);
}

/**
 * 更新相机位置
 * 基于球坐标系计算相机位置，支持拖拽旋转
 */
function updateCameraPosition(): void {
    // 球坐标系转笛卡尔坐标系
    const x = cameraDistance * Math.sin(cameraPhi) * Math.cos(cameraTheta);
    const y = cameraDistance * Math.cos(cameraPhi);
    const z = cameraDistance * Math.sin(cameraPhi) * Math.sin(cameraTheta);
    
    camera.position.set(x, y, z);
    camera.lookAt(0, 0, 0); // 始终看向原点
}

/**
 * 设置鼠标交互控制
 * 支持拖拽旋转视角和滚轮缩放
 */
function setupControls(): void {
    const canvas = renderer.domElement;

    // 鼠标按下事件 - 开始拖拽
    canvas.addEventListener('mousedown', (event) => {
        isDragging = true;
        previousMousePosition = {
            x: event.clientX,
            y: event.clientY
        };
    });

    // 鼠标移动事件 - 处理拖拽旋转
    canvas.addEventListener('mousemove', (event) => {
        if (!isDragging) return;

        const deltaMove = {
            x: event.clientX - previousMousePosition.x,
            y: event.clientY - previousMousePosition.y
        };

        // 根据鼠标移动更新相机角度
        cameraTheta += deltaMove.x * 0.01; // 水平旋转速度
        cameraPhi += deltaMove.y * 0.01; // 垂直旋转速度

        // 限制垂直角度，避免相机翻转
        cameraPhi = Math.max(0.1, Math.min(Math.PI - 0.1, cameraPhi));

        // 更新相机位置
        updateCameraPosition();

        previousMousePosition = {
            x: event.clientX,
            y: event.clientY
        };
    });

    // 鼠标释放事件 - 结束拖拽
    canvas.addEventListener('mouseup', () => {
        isDragging = false;
    });

    // 鼠标离开画布事件
    canvas.addEventListener('mouseleave', () => {
        isDragging = false;
    });

    // 滚轮事件 - 处理视角缩放
    canvas.addEventListener('wheel', (event) => {
        event.preventDefault(); // 阻止默认滚动行为
        
        // 根据滚轮方向调整相机距离
        const zoomSpeed = 0.1;
        if (event.deltaY > 0) {
            cameraDistance *= (1 + zoomSpeed); // 向后缩放
        } else {
            cameraDistance *= (1 - zoomSpeed); // 向前缩放
        }

        // 限制缩放范围
        cameraDistance = Math.max(5, Math.min(30, cameraDistance));
        
        // 更新相机位置
        updateCameraPosition();
    });
}

/**
 * 窗口大小调整处理
 * 保持渲染器尺寸与窗口同步
 */
function handleResize(): void {
    const width = window.innerWidth;
    const height = window.innerHeight;

    // 更新相机宽高比
    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    // 更新渲染器尺寸
    renderer.setSize(width, height);
}

/**
 * 动画循环
 * 持续渲染场景，处理动画效果
 */
function animate(): void {
    requestAnimationFrame(animate);

    // 立方体缓慢旋转动画 - 增强视觉效果
    if (cube) {
        cube.rotation.x += 0.005; // X轴旋转速度
        cube.rotation.y += 0.01;  // Y轴旋转速度
    }

    // 渲染场景
    renderer.render(scene, camera);
}

/**
 * 初始化函数
 * 负责整个应用的启动流程
 */
function init(): void {
    try {
        // 初始化3D场景
        initScene();
        
        // 创建场景内容
        createCube();
        createGround();
        setupLighting();
        
        // 设置交互控制
        setupControls();
        
        // 监听窗口大小变化
        window.addEventListener('resize', handleResize);
        
        // 隐藏加载提示
        const loadingElement = document.getElementById('loading');
        if (loadingElement) {
            loadingElement.style.display = 'none';
        }
        
        // 开始动画循环
        animate();
        
        console.log('Three.js 3D场景初始化成功！');
        
    } catch (error) {
        console.error('初始化失败:', error);
        const loadingElement = document.getElementById('loading');
        if (loadingElement) {
            loadingElement.innerHTML = '加载失败，请检查控制台错误信息';
            loadingElement.style.color = '#ff4444';
        }
    }
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', init);