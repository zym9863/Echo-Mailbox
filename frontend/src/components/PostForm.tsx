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
  padding: 30px 20px;
  max-width: 650px;
  margin: 0 auto;
  position: relative;

  /* 添加装饰性光晕效果 */
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 120%;
    height: 120%;
    background: radial-gradient(circle, rgba(102, 126, 234, 0.1) 0%, transparent 70%);
    border-radius: 50%;
    animation: pulse 6s ease-in-out infinite;
    z-index: -1;
  }

  @keyframes pulse {
    0%, 100% { opacity: 0.3; transform: translate(-50%, -50%) scale(1); }
    50% { opacity: 0.6; transform: translate(-50%, -50%) scale(1.1); }
  }
`

const cardStyle = css`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #ff6b6b 100%);
  background-size: 200% 200%;
  border-radius: 25px;
  padding: 35px;
  color: white;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15),
              0 0 0 1px rgba(255, 255, 255, 0.1),
              inset 0 1px 0 rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  position: relative;
  overflow: hidden;
  animation: gradientShift 8s ease-in-out infinite;

  /* 添加装饰性内部阴影 */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg,
      rgba(255, 255, 255, 0.1) 0%,
      transparent 50%,
      rgba(0, 0, 0, 0.05) 100%);
    border-radius: 25px;
    pointer-events: none;
  }

  @keyframes gradientShift {
    0%, 100% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
  }

  /* 响应式调整 */
  @media (max-width: 768px) {
    padding: 25px;
    border-radius: 20px;
  }
`

const titleStyle = css`
  font-size: 32px;
  font-weight: 800;
  margin: 0 0 15px 0;
  text-align: center;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  position: relative;

  /* 添加装饰性图标 */
  &::before {
    content: '💌';
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    top: -35px;
    font-size: 24px;
    opacity: 0.8;
    animation: float 3s ease-in-out infinite;
  }

  @keyframes float {
    0%, 100% { transform: translateX(-50%) translateY(0px); }
    50% { transform: translateX(-50%) translateY(-5px); }
  }
`

const subtitleStyle = css`
  font-size: 17px;
  opacity: 0.95;
  text-align: center;
  margin: 0 0 30px 0;
  line-height: 1.6;
  font-weight: 300;
  max-width: 400px;
  margin-left: auto;
  margin-right: auto;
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
  min-height: 130px;
  padding: 18px;
  border: 2px solid rgba(255, 255, 255, 0.4);
  border-radius: 15px;
  background: rgba(255, 255, 255, 0.15);
  color: white;
  font-size: 16px;
  line-height: 1.6;
  resize: vertical;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  font-family: inherit;
  backdrop-filter: blur(10px);
  position: relative;
  overflow: hidden;

  &::placeholder {
    color: rgba(255, 255, 255, 0.8);
    font-style: italic;
  }

  &:focus {
    outline: none;
    border-color: rgba(255, 255, 255, 0.9);
    background: rgba(255, 255, 255, 0.2);
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  }

  /* 添加装饰性边框动画 */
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

  &:focus::before {
    left: 100%;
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
  background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 50%, #ff4757 100%);
  background-size: 200% 200%;
  border: none;
  border-radius: 15px;
  padding: 18px 35px;
  color: white;
  font-size: 18px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(255, 107, 107, 0.3);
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
    transform: translateY(-3px) scale(1.02);
    box-shadow: 0 12px 35px rgba(255, 107, 107, 0.5);

    &::before {
      left: 100%;
    }
  }

  &:active:not(:disabled) {
    transform: translateY(-1px) scale(1.01);
    box-shadow: 0 6px 20px rgba(255, 107, 107, 0.4);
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
    padding: 15px 25px;
    font-size: 16px;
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