/**
 * 回声信箱主应用组件
 * 整合路由和全局布局的应用根组件
 */

import { css } from '@emotion/css'
import HomePage from './pages/HomePage'

function App() {
  return (
    <div class={appStyle}>
      <HomePage />
    </div>
  )
}

// 全局应用样式
const appStyle = css`
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #333;
  background: #f8f9fa;
  min-height: 100vh;
`

export default App