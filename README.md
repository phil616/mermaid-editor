# Beautiful Mermaid 编辑器

一个基于 beautiful-mermaid 的现代化图表编辑器，提供实时预览和 SVG/PNG 导出功能。

## 功能特点

- **实时预览**: 编写 Mermaid 代码时即时查看渲染效果
- **现代化 UI**: 基于 Vite + React + Tailwind CSS 构建，提供深色模式和专业编辑器体验
- **丰富主题**: 内置多种精美主题 (Nord, Dracula, GitHub, Zinc 等)
- **高度定制**: 支持自定义背景色、前景色、强调色等样式细节
- **灵活导出**: 一键导出高质量 SVG 或 PNG 图片
- **完全离线**: 无需依赖外部服务，本地即可运行

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

打开浏览器访问 `http://localhost:5173` 即可开始使用。

### 构建生产版本

```bash
npm run build
```

## 使用指南

1. **左侧编辑器**: 在左侧面板输入 Mermaid 语法代码。
2. **中间预览**: 中间区域会实时显示渲染后的图表。支持缩放和拖拽。
3. **右侧设置**:
   - **布局**: 调整图表的宽高和缩放比例。
   - **主题**: 选择内置的预设主题。
   - **自定义样式**: 覆盖特定颜色（背景、前景、线条等）以满足个性化需求。
4. **顶部栏**: 点击 "导出 SVG" 或 "导出 PNG" 保存图表。

## 技术栈

- [Vite](https://vitejs.dev/) - 下一代前端构建工具
- [React](https://react.dev/) - 用于构建用户界面的库
- [Tailwind CSS](https://tailwindcss.com/) - 原子化 CSS 框架
- [beautiful-mermaid](https://github.com/lukilabs/beautiful-mermaid) - 美观的 Mermaid 渲染引擎
- [Monaco Editor](https://microsoft.github.io/monaco-editor/) - VS Code 核心编辑器组件

## 许可证
