// 引入 React 严格模式。
import React from 'react'
// 引入 React 18 根节点挂载 API。
import ReactDOM from 'react-dom/client'

// 引入 fomantic-ui 全量默认样式。
import 'fomantic-ui-css/semantic.min.css'

// 引入页面根组件。
import { App } from './App'
// 引入页面级补充样式。
import './index.css'

// 挂载 React 应用。
ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
