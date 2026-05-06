// 引入 React 状态 hook。
import { useState } from 'react'

// 定义套餐卡片数据。
const plans = [
  {
    // 套餐名。
    name: 'Starter',
    // 价格文案。
    price: '$12',
    // 描述文案。
    desc: '单人收集需求，适合快速试用。',
  },
  {
    // 套餐名。
    name: 'Team',
    // 价格文案。
    price: '$29',
    // 描述文案。
    desc: '共享看板与审批流，适合小团队。',
  },
  {
    // 套餐名。
    name: 'Scale',
    // 价格文案。
    price: '$79',
    // 描述文案。
    desc: '多空间、审计日志、批量导出。',
  },
]

// 导出页面根组件。
export function App() {
  // 记录当前选中的套餐。
  const [activePlan, setActivePlan] = useState('Team')

  // 渲染示例页面。
  return (
    <div className="app-shell">
      <div className="ui container">
        <div className="ui stackable two column grid hero-grid">
          <div className="column">
            <div className="ui huge header">Fomantic UI 控制台示例</div>
            <p className="hero-copy">
              这个页面只演示一件事：在 Vite + React 里直接使用 fomantic-ui 的默认样式与 class。
            </p>
            <div className="ui bulleted list">
              <div className="item">顶部提示消息</div>
              <div className="item">统计卡片</div>
              <div className="item">可切换套餐按钮组</div>
            </div>
            <div className="ui info message">
              <div className="header">当前选中套餐</div>
              <p>{activePlan}</p>
            </div>
          </div>
          <div className="column">
            <div className="ui three stackable cards">
              {plans.map((plan) => {
                // 判断当前卡片是否选中。
                const isActive = plan.name === activePlan

                return (
                  <div key={plan.name} className={`ui card ${isActive ? 'teal' : ''}`}>
                    <div className="content">
                      <div className="right floated meta">{plan.price}</div>
                      <div className="header">{plan.name}</div>
                      <div className="description">{plan.desc}</div>
                    </div>
                    <div className="extra content">
                      <button
                        type="button"
                        className={`ui fluid button ${isActive ? 'teal' : 'basic'}`}
                        onClick={() => {
                          // 切换当前选中的套餐。
                          setActivePlan(plan.name)
                        }}
                      >
                        {isActive ? '已选择' : '选择套餐'}
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <div className="ui stackable three statistics dashboard-stats">
          <div className="statistic">
            <div className="value">24</div>
            <div className="label">待处理任务</div>
          </div>
          <div className="statistic">
            <div className="value">7</div>
            <div className="label">在线成员</div>
          </div>
          <div className="statistic">
            <div className="value">91%</div>
            <div className="label">自动化覆盖率</div>
          </div>
        </div>

        <div className="ui segment">
          <div className="ui top attached label">关键代码</div>
          <pre className="code-preview">{`import 'fomantic-ui-css/semantic.min.css'

<div className="ui info message">...</div>
<button className="ui teal button">选择套餐</button>`}</pre>
        </div>
      </div>
    </div>
  )
}
