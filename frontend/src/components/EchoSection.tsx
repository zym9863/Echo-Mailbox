/**
 * 回音功能组件
 * 显示心事的回音列表和添加新回音的表单
 */

import { createSignal, createResource, For, Show } from 'solid-js'
import { css } from '@emotion/css'
import { apiService } from '../services/api'

interface EchoSectionProps {
  postId: number
  onEchoAdded?: () => void
}

const EchoSection = (props: EchoSectionProps) => {
  const [newEcho, setNewEcho] = createSignal('')
  const [isSubmitting, setIsSubmitting] = createSignal(false)

  // 获取回音数据
  const [echoesData, { refetch }] = createResource(
    () => props.postId,
    async (postId) => {
      try {
        return await apiService.getEchoes(postId)
      } catch (error) {
        console.error('获取回音失败:', error)
        return { echoes: [], total: 0, page: 1, per_page: 20, total_pages: 1, post: null }
      }
    }
  )

  /**
   * 提交新回音
   */
  const handleSubmitEcho = async (e: Event) => {
    e.preventDefault()
    
    const content = newEcho().trim()
    
    if (content.length < 2) {
      alert('回音内容至少需要2个字符')
      return
    }
    
    if (content.length > 500) {
      alert('回音内容不能超过500个字符')
      return
    }

    try {
      setIsSubmitting(true)
      await apiService.createEcho(props.postId, content)
      
      setNewEcho('')
      // 刷新回音列表
  refetch?.()
      props.onEchoAdded?.()
      
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : '发送回音失败'
      alert(errorMsg)
    } finally {
      setIsSubmitting(false)
    }
  }

  /**
   * 格式化时间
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
      month: 'short',
      day: 'numeric'
    })
  }

  const echoes = () => echoesData()?.echoes || []

  return (
    <div class={containerStyle}>
      <h4 class={titleStyle}>温暖回音 🌟</h4>
      
      {/* 回音列表 */}
      <div class={echoesListStyle}>
        <Show 
          when={echoes().length > 0}
          fallback={
            <div class={emptyStateStyle}>
              还没有回音，来给TA一些温暖的鼓励吧 💕
            </div>
          }
        >
          <For each={echoes()}>
            {(echo) => (
              <div class={echoItemStyle}>
                <div class={echoContentStyle}>
                  {echo.content}
                </div>
                <div class={echoTimeStyle}>
                  {formatTime(echo.created_at)}
                </div>
              </div>
            )}
          </For>
        </Show>
      </div>
      
      {/* 添加回音表单 */}
      <form onSubmit={handleSubmitEcho} class={formStyle}>
        <div class={inputContainerStyle}>
          <textarea
            value={newEcho()}
            onInput={(e) => setNewEcho((e.target as HTMLTextAreaElement).value)}
            placeholder="写下温暖的话语，给TA一些鼓励和支持..."
            class={textareaStyle}
            rows={3}
            maxLength={500}
          />
          <div class={charCountStyle}>
            {newEcho().length}/500
          </div>
        </div>
        
        <button 
          type="submit" 
          class={submitButtonStyle}
          disabled={isSubmitting() || newEcho().trim().length < 2}
        >
          {isSubmitting() ? '发送中...' : '发送温暖回音 💝'}
        </button>
      </form>
    </div>
  )
}

// 样式定义
const containerStyle = css`
  background: linear-gradient(135deg, #f8f9ff 0%, #fff5f7 50%, #f0f4ff 100%);
  border-radius: 20px;
  padding: 25px;
  margin-top: 20px;
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(102, 126, 234, 0.1);

  /* 添加装饰性背景图案 */
  &::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle at 70% 30%, rgba(102, 126, 234, 0.05) 0%, transparent 50%),
                radial-gradient(circle at 30% 70%, rgba(255, 107, 107, 0.05) 0%, transparent 50%);
    animation: float 15s ease-in-out infinite;
    z-index: 0;
  }

  > * {
    position: relative;
    z-index: 1;
  }

  @keyframes float {
    0%, 100% { transform: translate(0, 0) rotate(0deg); }
    33% { transform: translate(-10px, -10px) rotate(120deg); }
    66% { transform: translate(15px, 15px) rotate(240deg); }
  }
`

const titleStyle = css`
  font-size: 20px;
  font-weight: 700;
  color: #4a5568;
  margin: 0 0 20px 0;
  text-align: center;
  position: relative;

  /* 添加装饰性下划线 */
  &::after {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 50%;
    transform: translateX(-50%);
    width: 50px;
    height: 3px;
    background: linear-gradient(90deg, #667eea, #ff6b6b);
    border-radius: 2px;
  }
`

const echoesListStyle = css`
  margin-bottom: 20px;
  max-height: 300px;
  overflow-y: auto;
`

const emptyStateStyle = css`
  text-align: center;
  color: #a0aec0;
  font-style: italic;
  padding: 20px;
`

const echoItemStyle = css`
  background: linear-gradient(135deg, #ffffff 0%, #fefefe 100%);
  border-radius: 12px;
  padding: 15px 18px;
  margin: 12px 0;
  border-left: 4px solid #667eea;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06),
              0 2px 4px rgba(102, 126, 234, 0.04);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  /* 添加装饰性渐变边框 */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, rgba(102, 126, 234, 0.03), rgba(255, 107, 107, 0.02));
    border-radius: 12px;
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08),
                0 4px 8px rgba(102, 126, 234, 0.06);

    &::before {
      opacity: 1;
    }
  }

  /* 添加装饰性元素 */
  &::after {
    content: '';
    position: absolute;
    top: 10px;
    right: 15px;
    width: 6px;
    height: 6px;
    background: linear-gradient(45deg, #667eea, #ff6b6b);
    border-radius: 50%;
    opacity: 0.6;
  }
`

const echoContentStyle = css`
  font-size: 15px;
  line-height: 1.6;
  color: #2d3748;
  margin-bottom: 8px;
  word-break: break-word;
  font-weight: 400;

  /* 添加首字母装饰 */
  &::first-letter {
    font-weight: 600;
    color: #667eea;
  }
`

const echoTimeStyle = css`
  font-size: 12px;
  color: #a0aec0;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 4px;

  &::before {
    content: '🕒';
    font-size: 11px;
  }
`

const formStyle = css`
  display: flex;
  flex-direction: column;
  gap: 12px;
`

const inputContainerStyle = css`
  position: relative;
`

const textareaStyle = css`
  width: 100%;
  padding: 15px;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  font-size: 14px;
  line-height: 1.5;
  resize: vertical;
  min-height: 90px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  font-family: inherit;

  &:focus {
    outline: none;
    border-color: #667eea;
    background: white;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    transform: translateY(-1px);
  }

  &::placeholder {
    color: #a0aec0;
    font-style: italic;
  }

  /* 响应式调整 */
  @media (max-width: 768px) {
    min-height: 80px;
    padding: 12px;
  }
`

const charCountStyle = css`
  position: absolute;
  bottom: 10px;
  right: 14px;
  font-size: 12px;
  color: #a0aec0;
  background: rgba(255, 255, 255, 0.95);
  padding: 3px 6px;
  border-radius: 8px;
  font-weight: 500;
  border: 1px solid rgba(102, 126, 234, 0.1);
  backdrop-filter: blur(5px);
`

const submitButtonStyle = css`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #ff6b6b 100%);
  background-size: 200% 200%;
  border: none;
  border-radius: 12px;
  padding: 12px 24px;
  color: white;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  align-self: flex-end;
  position: relative;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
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

  &:hover:not(:disabled) {
    background: linear-gradient(135deg, #5a67d8 0%, #6b46c1 50%, #ff4757 100%);
    transform: translateY(-2px) scale(1.02);
    box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);

    &::before {
      left: 100%;
    }
  }

  &:active:not(:disabled) {
    transform: translateY(0px) scale(1.01);
    box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
    animation: none;
  }

  @keyframes gradientShift {
    0%, 100% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
  }

  /* 响应式调整 */
  @media (max-width: 768px) {
    padding: 10px 20px;
    font-size: 13px;
  }
`

export default EchoSection