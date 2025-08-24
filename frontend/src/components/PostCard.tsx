/**
 * 心事卡片组件
 * 展示单个心事帖子的卡片界面
 */

import { createSignal, Show } from 'solid-js'
import { css } from '@emotion/css'
import type { Post } from '../services/api'
import EchoSection from './EchoSection'

interface PostCardProps {
  post: Post
  onEchoAdded?: () => void
}

const PostCard = (props: PostCardProps) => {
  const [showEchoes, setShowEchoes] = createSignal(false)

  /**
   * 格式化时间显示
   */
  const formatTime = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / (1000 * 60))
    const diffHours = Math.floor(diffMins / 60)
    const diffDays = Math.floor(diffHours / 24)

    if (diffMins < 1) return '刚刚'
    if (diffMins < 60) return `${diffMins}分钟前`
    if (diffHours < 24) return `${diffHours}小时前`
    if (diffDays < 7) return `${diffDays}天前`
    
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  /**
   * 切换回音显示
   */
  const toggleEchoes = () => {
    setShowEchoes(!showEchoes())
  }

  return (
    <div class={cardStyle}>
      <div class={headerStyle}>
        <div class={timeStyle}>
          💭 {formatTime(props.post.created_at)}
        </div>
      </div>
      
      <div class={contentStyle}>
        {props.post.content}
      </div>
      
      <div class={footerStyle}>
        <button 
          class={echoButtonStyle} 
          onClick={toggleEchoes}
        >
          💝 {props.post.echo_count} 条回音
          <span class={arrowStyle}>
            {showEchoes() ? '▲' : '▼'}
          </span>
        </button>
      </div>
      
      <Show when={showEchoes()}>
        <div class={echoesSectionStyle}>
          <EchoSection 
            postId={props.post.id} 
            onEchoAdded={() => {
              props.onEchoAdded?.()
            }}
          />
        </div>
      </Show>
    </div>
  )
}

// 样式定义
const cardStyle = css`
  background: linear-gradient(135deg, #ffffff 0%, #fefefe 50%, #f8f9ff 100%);
  border-radius: 20px;
  padding: 25px;
  margin: 20px 0;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08),
              0 2px 8px rgba(102, 126, 234, 0.06),
              inset 0 1px 0 rgba(255, 255, 255, 0.8);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid rgba(102, 126, 234, 0.1);
  position: relative;
  overflow: hidden;

  /* 添加装饰性渐变边框 */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, #667eea, #764ba2, #ff6b6b, #4ecdc4);
    background-size: 300% 100%;
    animation: borderFlow 3s linear infinite;
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  &:hover {
    transform: translateY(-4px) scale(1.01);
    box-shadow: 0 16px 48px rgba(0, 0, 0, 0.12),
                0 8px 24px rgba(102, 126, 234, 0.1),
                0 2px 8px rgba(255, 107, 107, 0.08);

    &::before {
      opacity: 1;
    }
  }

  @keyframes borderFlow {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 200% 50%; }
  }

  /* 响应式调整 */
  @media (max-width: 768px) {
    padding: 20px;
    margin: 15px 0;
    border-radius: 16px;
  }
`

const headerStyle = css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid rgba(102, 126, 234, 0.1);
  position: relative;

  /* 添加装饰性元素 */
  &::after {
    content: '';
    position: absolute;
    bottom: -1px;
    left: 0;
    width: 60px;
    height: 2px;
    background: linear-gradient(90deg, #667eea, #ff6b6b);
    border-radius: 1px;
  }
`

const timeStyle = css`
  font-size: 14px;
  color: #4a5568;
  opacity: 0.8;
  background: rgba(102, 126, 234, 0.1);
  padding: 4px 8px;
  border-radius: 12px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 4px;

  &::before {
    content: '🕒';
    font-size: 12px;
  }
`

const contentStyle = css`
  font-size: 17px;
  line-height: 1.7;
  color: #2d3748;
  margin-bottom: 25px;
  word-break: break-word;
  white-space: pre-wrap;
  font-weight: 400;
  position: relative;

  /* 添加首字母装饰 */
  &::first-letter {
    font-size: 24px;
    font-weight: 600;
    color: #667eea;
    float: left;
    margin-right: 8px;
    line-height: 1;
    margin-top: 2px;
  }
`

const footerStyle = css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 20px;
  border-top: 1px solid rgba(102, 126, 234, 0.1);
  margin-top: 20px;
`

const echoButtonStyle = css`
  background: linear-gradient(135deg, #ff9a9e 0%, #fad0c4 50%, #ffb3c1 100%);
  background-size: 200% 200%;
  border: none;
  border-radius: 25px;
  padding: 10px 18px;
  color: white;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  align-items: center;
  gap: 8px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(255, 154, 158, 0.3);
  animation: gradientShift 4s ease-in-out infinite;

  /* 添加光泽效果 */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
    transition: left 0.6s ease;
  }

  &:hover {
    background: linear-gradient(135deg, #ff8a90 0%, #f5c4b8 50%, #ffa3b0 100%);
    transform: translateY(-2px) scale(1.05);
    box-shadow: 0 8px 25px rgba(255, 154, 158, 0.4);

    &::before {
      left: 100%;
    }
  }

  &:active {
    transform: translateY(0px) scale(1.02);
    box-shadow: 0 4px 15px rgba(255, 154, 158, 0.3);
  }

  @keyframes gradientShift {
    0%, 100% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
  }

  /* 响应式调整 */
  @media (max-width: 768px) {
    padding: 8px 14px;
    font-size: 13px;
  }
`

const arrowStyle = css`
  font-size: 14px;
  margin-left: 4px;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  transform-origin: center;

  /* 添加旋转动画 */
  .expanded & {
    transform: rotate(180deg);
  }
`

const echoesSectionStyle = css`
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #eee;
`

export default PostCard