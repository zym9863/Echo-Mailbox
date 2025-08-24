/**
 * 心事投递表单组件
 * 用户匿名投递心事的表单界面
 */

import { createSignal } from 'solid-js'
import { css } from '@emotion/css'
import { useStore } from '../stores'

const PostForm = () => {
  const [content, setContent] = createSignal('')
  const [charCount, setCharCount] = createSignal(0)
  const store = useStore()

  /**
   * 处理内容输入
   */
  const handleInput = (e: Event) => {
    const target = e.target as HTMLTextAreaElement
    const value = target.value
    setContent(value)
    setCharCount(value.length)
  }

  /**
   * 提交心事
   */
  const handleSubmit = async (e: Event) => {
    e.preventDefault()
    
    const trimmedContent = content().trim()
    
    if (trimmedContent.length < 10) {
      alert('心事内容至少需要10个字符哦~')
      return
    }
    
    if (trimmedContent.length > 1000) {
      alert('心事内容不能超过1000个字符')
      return
    }

    const success = await store.submitPost(trimmedContent)
    
    if (success) {
      setContent('')
      setCharCount(0)
      alert('心事投递成功！感谢你的分享 💝')
    }
  }

  return (
    <div class={containerStyle}>
      <div class={cardStyle}>
        <h2 class={titleStyle}>投递你的心事</h2>
        <p class={subtitleStyle}>
          在这里，你可以匿名分享内心的想法，不用担心任何评判 🌟
        </p>
        
        <form onSubmit={handleSubmit} class={formStyle}>
          <div class={textareaContainerStyle}>
            <textarea
              value={content()}
              onInput={handleInput}
              placeholder="写下你想说的话吧... 比如最近的烦恼、开心的事情，或者想对某个人说的话..."
              class={textareaStyle}
              rows={6}
              maxLength={1000}
            />
            <div class={charCountStyle}>
              {charCount()}/1000 字符 
              {charCount() < 10 && <span class={hintStyle}>(至少需要10个字符)</span>}
            </div>
          </div>
          
          <button 
            type="submit" 
            class={submitButtonStyle}
            disabled={store.isLoading() || charCount() < 10}
          >
            {store.isLoading() ? '投递中...' : '匿名投递 💌'}
          </button>
        </form>
        
        {store.error() && (
          <div class={errorStyle}>
            {store.error()}
            <button 
              onClick={store.clearError} 
              class={errorCloseStyle}
            >
              ×
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

// 样式定义
const containerStyle = css`
  padding: 20px;
  max-width: 600px;
  margin: 0 auto;
`

const cardStyle = css`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 20px;
  padding: 30px;
  color: white;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(10px);
`

const titleStyle = css`
  font-size: 28px;
  font-weight: bold;
  margin: 0 0 10px 0;
  text-align: center;
`

const subtitleStyle = css`
  font-size: 16px;
  opacity: 0.9;
  text-align: center;
  margin: 0 0 25px 0;
  line-height: 1.5;
`

const formStyle = css`
  display: flex;
  flex-direction: column;
  gap: 20px;
`

const textareaContainerStyle = css`
  position: relative;
`

const textareaStyle = css`
  width: 100%;
  min-height: 120px;
  padding: 15px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  font-size: 16px;
  line-height: 1.5;
  resize: vertical;
  transition: all 0.3s ease;
  font-family: inherit;
  
  &::placeholder {
    color: rgba(255, 255, 255, 0.7);
  }
  
  &:focus {
    outline: none;
    border-color: rgba(255, 255, 255, 0.6);
    background: rgba(255, 255, 255, 0.15);
  }
`

const charCountStyle = css`
  text-align: right;
  font-size: 14px;
  opacity: 0.8;
  margin-top: 8px;
`

const hintStyle = css`
  color: #ffeb3b;
  margin-left: 8px;
`

const submitButtonStyle = css`
  background: linear-gradient(45deg, #ff6b6b, #ee5a24);
  border: none;
  border-radius: 12px;
  padding: 15px 30px;
  color: white;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(255, 107, 107, 0.4);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`

const errorStyle = css`
  background: rgba(244, 67, 54, 0.9);
  color: white;
  padding: 12px 16px;
  border-radius: 8px;
  margin-top: 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`

const errorCloseStyle = css`
  background: none;
  border: none;
  color: white;
  font-size: 20px;
  cursor: pointer;
  padding: 0;
  margin-left: 10px;
`

export default PostForm