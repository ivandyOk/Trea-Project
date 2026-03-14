# Three.js 3D 立体场景演示

这是一个使用 Three.js 技术栈实现的可交互 3D 立体场景项目。

## 功能特性

- ✅ 3D 立方体渲染，位置设置为 (0, 0, 0)
- ✅ MeshStandardMaterial 材质，金属度 0.7、粗糙度 0.3，颜色 #409eff
- ✅ 环境光（强度 0.3）+ 方向光（位置 (10, 10, 10)，强度 0.8）
- ✅ 完整的阴影效果
- ✅ 相机位置 (5, 5, 10)，目标看向 (0, 0, 0)
- ✅ 鼠标拖拽旋转视角、滚轮缩放视角

## 目录结构

```
threejs-demo/
├── index.html          # HTML 入口文件
├── package.json        # 项目依赖配置
├── tsconfig.json       # TypeScript 配置
├── vite.config.ts      # Vite 构建配置
├── README.md           # 项目说明文档
└── src/
    └── main.ts         # 主要的 Three.js 代码
```

## 快速开始

### 1. 安装依赖

```bash
cd threejs-demo
npm install
# 或者使用 pnpm
pnpm install
```

### 2. 启动开发服务器

```bash
npm run dev
# 或者使用 pnpm
pnpm dev
```

开发服务器将自动在浏览器中打开项目。

### 3. 构建生产版本

```bash
npm run build
# 或者使用 pnpm
pnpm build
```

构建产物将输出到 `dist` 目录。

### 4. 预览生产构建

```bash
npm run preview
# 或者使用 pnpm
pnpm preview
```

## 操作说明

- **🖱️ 拖拽鼠标**：旋转视角
- **🖱️ 滚轮**：缩放视角

## 技术栈

- Three.js - 3D 渲染库
- TypeScript - 类型安全的 JavaScript
- Vite - 现代化的前端构建工具
- OrbitControls - Three.js 相机控制器

## 关键配置说明

所有关键配置都在 `src/main.ts` 文件中，并带有详细的中文注释：

- 空间坐标设置
- 材质参数配置
- 光影系统配置
- 相机控制逻辑