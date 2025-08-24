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
  background: #f8f9ff;
  border-radius: 12px;
  padding: 20px;
  margin-top: 15px;
`

const titleStyle = css`
  font-size: 18px;
  font-weight: 600;
  color: #4a5568;
  margin: 0 0 15px 0;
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
  background: white;
  border-radius: 8px;
  padding: 12px 16px;
  margin: 8px 0;
  border-left: 3px solid #667eea;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
`

const echoContentStyle = css`
  font-size: 14px;
  line-height: 1.5;
  color: #2d3748;
  margin-bottom: 5px;
  word-break: break-word;
`

const echoTimeStyle = css`
  font-size: 12px;
  color: #a0aec0;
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
  padding: 12px;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  line-height: 1.4;
  resize: vertical;
  min-height: 80px;
  transition: border-color 0.2s ease;
  
  &:focus {
    outline: none;
    border-color: #667eea;
  }
  
  &::placeholder {
    color: #a0aec0;
  }
`

const charCountStyle = css`
  position: absolute;
  bottom: 8px;
  right: 12px;
  font-size: 12px;
  color: #a0aec0;
  background: rgba(255, 255, 255, 0.9);
  padding: 2px 4px;
  border-radius: 3px;
`

const submitButtonStyle = css`
  background: linear-gradient(45deg, #667eea, #764ba2);
  border: none;
  border-radius: 8px;
  padding: 10px 20px;
  color: white;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  align-self: flex-end;
  
  &:hover:not(:disabled) {
    background: linear-gradient(45deg, #5a67d8, #6b46c1);
    transform: translateY(-1px);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`

export default EchoSection