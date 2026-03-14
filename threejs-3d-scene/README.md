# Three.js 3D 交互场景

一个基于 Three.js 技术栈开发的交互式3D立体场景，实现了PBR材质、光影效果和相机控制功能。

## 功能特性

✅ **核心3D场景**
- 立方体位置：精确设置在 (0, 0, 0) 空间坐标
- 相机位置：初始位置 (5, 5, 10)，目标看向原点

✅ **PBR材质系统**
- 使用 MeshStandardMaterial 物理材质
- 金属度：0.7，粗糙度：0.3
- 颜色：#409eff（明亮蓝色）

✅ **光影效果**
- 环境光：强度 0.3，提供基础照明
- 方向光：位置 (10, 10, 10)，强度 0.8
- 明显的光影明暗变化，支持阴影投射

✅ **交互控制**
- 鼠标拖拽：360°旋转视角
- 滚轮缩放：动态调整观察距离
- 平滑的交互体验

✅ **视觉效果**
- 立方体自动旋转动画
- 渐变背景，现代化UI界面
- 加载状态指示器
- 实时参数显示面板

## 技术架构

- **前端框架**：原生 TypeScript + Three.js
- **构建工具**：Vite（支持热更新）
- **依赖管理**：npm
- **渲染引擎**：WebGL（Three.js）

## 项目结构

```
threejs-3d-scene/
├── src/
│   └── main.ts          # 主程序文件（核心逻辑）
├── index.html           # 入口HTML文件
├── package.json         # 项目依赖配置
└── README.md           # 项目说明文档
```

## 快速开始

### 1. 安装依赖
```bash
npm install
```

### 2. 启动开发服务器
```bash
npm run dev
```

### 3. 构建生产版本
```bash
npm run build
```

### 4. 预览构建结果
```bash
npm run preview
```

## 核心代码说明

### 空间坐标配置
```typescript
// 立方体位置 - 精确设置在原点
cube.position.set(0, 0, 0);

// 相机位置 - 设置在三轴正方向 (5, 5, 10)
camera.position.set(x, y, z); // 球坐标系计算
```

### PBR材质参数
```typescript
const material = new THREE.MeshStandardMaterial({
    color: 0x409eff,      // #409eff 蓝色
    metalness: 0.7,       // 金属度 0.7
    roughness: 0.3,       // 粗糙度 0.3
});
```

### 光照系统配置
```typescript
// 环境光 - 基础照明
ambientLight = new THREE.AmbientLight(0xffffff, 0.3);

// 方向光 - 主光源，产生明显阴影
directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(10, 10, 10);
```

### 相机控制逻辑
```typescript
// 球坐标系控制 - 实现环绕观察
let cameraDistance = 12;     // 距离
let cameraTheta = Math.PI / 4; // 水平角度
let cameraPhi = Math.PI / 4;   // 垂直角度

// 鼠标拖拽更新角度
// 滚轮缩放调整距离
```

## 交互操作

- **鼠标拖拽**：按住鼠标左键并拖拽，可360°旋转观察视角
- **滚轮缩放**：向前滚动放大，向后滚动缩小
- **自动旋转**：立方体会缓慢自动旋转，展示不同角度的光影效果

## 浏览器兼容性

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 性能优化

- 使用 `requestAnimationFrame` 实现流畅动画
- 启用抗锯齿（MSAA）提升画质
- 设备像素比适配，支持高清屏幕
- 阴影映射优化，平衡质量与性能

## 扩展建议

1. **添加更多3D模型**：导入复杂模型文件（GLTF/GLB格式）
2. **实现材质切换**：添加材质选择器，支持不同PBR参数
3. **环境贴图**：使用HDR环境贴图，提升反射效果
4. **后处理效果**：添加辉光、景深等后处理特效
5. **响应式设计**：优化移动端触摸交互体验

## 许可证

MIT License - 详见 LICENSE 文件