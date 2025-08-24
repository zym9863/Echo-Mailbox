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
  background: white;
  border-radius: 16px;
  padding: 20px;
  margin: 15px 0;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  border-left: 4px solid #667eea;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
  }
`

const headerStyle = css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
`

const timeStyle = css`
  font-size: 14px;
  color: #666;
  opacity: 0.8;
`

const contentStyle = css`
  font-size: 16px;
  line-height: 1.6;
  color: #333;
  margin-bottom: 20px;
  word-break: break-word;
  white-space: pre-wrap;
`

const footerStyle = css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 15px;
  border-top: 1px solid #eee;
`

const echoButtonStyle = css`
  background: linear-gradient(45deg, #ff9a9e, #fad0c4);
  border: none;
  border-radius: 20px;
  padding: 8px 16px;
  color: white;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  
  &:hover {
    background: linear-gradient(45deg, #ff8a90, #f5c4b8);
    transform: scale(1.05);
  }
`

const arrowStyle = css`
  font-size: 12px;
  margin-left: 4px;
  transition: transform 0.3s ease;
`

const echoesSectionStyle = css`
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #eee;
`

export default PostCard