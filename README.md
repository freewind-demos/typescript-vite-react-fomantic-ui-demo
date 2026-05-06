# TypeScript Vite React Fomantic UI Demo

## 简介

这个 Demo 演示如何在 `vite + react + typescript` 项目里直接接入 `fomantic-ui-css`。

示例页面不包自定义组件库，只用 fomantic-ui 默认 class，展示消息框、统计块、卡片、按钮组。

## 快速开始

### 环境要求

- Node.js 18+
- pnpm 8+

### 运行

```bash
cd /Volumes/SN550-2T/freewind-demos/typescript-vite-react-fomantic-ui-demo
pnpm install
pnpm dev
```

默认会自动打开浏览器。

### 构建

```bash
pnpm build
```

## 注意事项

- 这里使用的是 `fomantic-ui-css`，不是 `fomantic-ui-react`
- 原因很简单：前者稳定、依赖少、例子更接近 fomantic-ui 官方文档里的写法
- React 里直接写 `className="ui ..."` 即可

## 教程

1. 先安装样式包

```bash
pnpm add fomantic-ui-css
```

2. 在入口文件引入全量 CSS

```tsx
import 'fomantic-ui-css/semantic.min.css'
```

3. 组件里直接使用 fomantic-ui 的 class

```tsx
<div className="ui info message">
  <div className="header">当前选中套餐</div>
  <p>Team</p>
</div>
```

4. 需要交互时，照常用 React state 控制 class 与内容

这个 Demo 里点击按钮会切换当前套餐，同时更新卡片按钮样式与顶部消息内容。

## 关键代码解读

`src/main.tsx` 只做两件事：

1. 引入 `semantic.min.css`
2. 挂载 React 根节点

`src/App.tsx` 里：

1. `plans` 数组提供卡片数据
2. `activePlan` state 记录当前套餐
3. 通过 `isActive` 切换 `ui fluid button teal` 与 `ui fluid button basic`

## 操作

1. 创建项目

```bash
cd /Volumes/SN550-2T/freewind-demos
mkdir -p typescript-vite-react-fomantic-ui-demo
cd typescript-vite-react-fomantic-ui-demo
```

2. `git init`
3. 编写 `package.json`、`vite.config.ts`、`tsconfig*.json`
4. 编写 `src/main.tsx` 与 `src/App.tsx`
5. 编写 README
