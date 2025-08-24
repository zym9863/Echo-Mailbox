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
  font-family: 'Segoe UI', 'Microsoft YaHei', 'PingFang SC', 'Hiragino Sans GB',
               'Noto Sans CJK SC', 'WenQuanYi Micro Hei', sans-serif;
  color: #2d3748;
  background: linear-gradient(135deg, #f5f7fa 0%, #e8f2ff 50%, #f0f4ff 100%);
  min-height: 100vh;
  position: relative;

  /* 添加微妙的背景图案 */
  &::before {
    content: '';
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image:
      radial-gradient(circle at 25% 25%, rgba(102, 126, 234, 0.05) 0%, transparent 50%),
      radial-gradient(circle at 75% 75%, rgba(118, 75, 162, 0.05) 0%, transparent 50%),
      radial-gradient(circle at 50% 50%, rgba(255, 107, 107, 0.03) 0%, transparent 50%);
    pointer-events: none;
    z-index: -1;
  }
`

export default App