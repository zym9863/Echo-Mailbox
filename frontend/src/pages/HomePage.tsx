/**
 * 首页页面组件
 * 整合心事投递和浏览功能的主界面
 */

import { Show, For } from 'solid-js'
import { css } from '@emotion/css'
import { useStore } from '../stores'
import PostForm from '../components/PostForm'
import PostCard from '../components/PostCard'
import Pagination from '../components/Pagination'

const HomePage = () => {
  const store = useStore()

  /**
   * 刷新当前页数据
   */
  const handleRefresh = () => {
    store.setCurrentPage(store.currentPage())
  }

  return (
    <div class={containerStyle}>
      {/* 页面头部 */}
      <header class={headerStyle}>
        <h1 class={titleStyle}>回声信箱</h1>
        <p class={subtitleStyle}>
          一个温暖的匿名分享空间，让每个心事都能得到回应 💝
        </p>
      </header>

      {/* 投递表单 */}
      <section class={sectionStyle}>
        <PostForm />
      </section>

      {/* 心事列表 */}
      <section class={sectionStyle}>
        <div class={listHeaderStyle}>
          <h2 class={listTitleStyle}>大家的心事 💭</h2>
          <button 
            class={refreshButtonStyle}
            onClick={handleRefresh}
            disabled={store.isLoading()}
          >
            🔄 {store.isLoading() ? '加载中...' : '刷新'}
          </button>
        </div>

        <Show 
          when={!store.isLoading()}
          fallback={
            <div class={loadingStyle}>
              <div class={spinnerStyle}></div>
              <p>正在加载心事...</p>
            </div>
          }
        >
          <Show 
            when={store.posts().length > 0}
            fallback={
              <div class={emptyStateStyle}>
                <div class={emptyIconStyle}>📝</div>
                <h3>还没有人分享心事</h3>
                <p>成为第一个分享心事的人吧！</p>
              </div>
            }
          >
            <div class={postsContainerStyle}>
              <For each={store.posts()}>
                {(post) => (
                  <PostCard 
                    post={post} 
                    onEchoAdded={handleRefresh}
                  />
                )}
              </For>
            </div>

            {/* 分页 */}
            <Pagination
              currentPage={store.currentPage()}
              totalPages={store.totalPages()}
              onPageChange={store.goToPage}
            />
          </Show>
        </Show>
      </section>

      {/* 页脚 */}
      <footer class={footerStyle}>
        <p>用心倾听，用爱回应 🌟 让温暖在这里传递</p>
      </footer>
    </div>
  )
}

// 样式定义
const containerStyle = css`
  min-height: 100vh;
  background: transparent;
  position: relative;

  /* 添加装饰性背景元素 */
  &::before {
    content: '';
    position: fixed;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle at 30% 20%, rgba(102, 126, 234, 0.08) 0%, transparent 50%),
                radial-gradient(circle at 70% 80%, rgba(255, 107, 107, 0.06) 0%, transparent 50%),
                radial-gradient(circle at 50% 50%, rgba(118, 75, 162, 0.05) 0%, transparent 50%);
    animation: float 20s ease-in-out infinite;
    pointer-events: none;
    z-index: -1;
  }

  @keyframes float {
    0%, 100% { transform: translate(0, 0) rotate(0deg); }
    33% { transform: translate(30px, -30px) rotate(120deg); }
    66% { transform: translate(-20px, 20px) rotate(240deg); }
  }
`

const headerStyle = css`
  text-align: center;
  padding: 60px 20px 40px;
  position: relative;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.7));
  backdrop-filter: blur(20px);
  border-radius: 30px;
  margin: 30px auto;
  max-width: 900px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);

  /* 添加装饰性边框 */
  &::before {
    content: '';
    position: absolute;
    top: -2px;
    left: -2px;
    right: -2px;
    bottom: -2px;
    background: linear-gradient(135deg, #667eea, #764ba2, #ff6b6b, #4ecdc4);
    border-radius: 32px;
    z-index: -1;
    opacity: 0.6;
    animation: borderRotate 8s linear infinite;
  }

  @keyframes borderRotate {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
`

const titleStyle = css`
  font-size: 48px;
  font-weight: 800;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #ff6b6b 100%);
  background-size: 200% 200%;
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin: 0 0 20px 0;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  animation: gradientShift 4s ease-in-out infinite;

  @keyframes gradientShift {
    0%, 100% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
  }
`

const subtitleStyle = css`
  font-size: 20px;
  color: #4a5568;
  margin: 0;
  opacity: 0.9;
  font-weight: 400;
  line-height: 1.6;
  max-width: 600px;
  margin: 0 auto;
  position: relative;

  /* 添加装饰性下划线 */
  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 3px;
    background: linear-gradient(90deg, #667eea, #ff6b6b);
    border-radius: 2px;
  }
`

const sectionStyle = css`
  margin: 0 0 40px 0;
`

const listHeaderStyle = css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 800px;
  margin: 0 auto;
  padding: 0 20px;
  margin-bottom: 20px;
`

const listTitleStyle = css`
  font-size: 32px;
  font-weight: 700;
  color: #4a5568;
  margin: 0;
  background: linear-gradient(135deg, #4a5568 0%, #667eea 100%);
  background-size: 200% 200%;
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: gradientShift 6s ease-in-out infinite;
  position: relative;

  /* 添加装饰性下划线 */
  &::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 60px;
    height: 4px;
    background: linear-gradient(90deg, #667eea, #ff6b6b);
    border-radius: 2px;
    animation: lineExpand 3s ease-in-out infinite;
  }

  @keyframes gradientShift {
    0%, 100% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
  }

  @keyframes lineExpand {
    0%, 100% { width: 40px; }
    50% { width: 80px; }
  }
`

const refreshButtonStyle = css`
  background: white;
  border: 2px solid #e2e8f0;
  border-radius: 20px;
  padding: 8px 16px;
  color: #4a5568;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover:not(:disabled) {
    border-color: #667eea;
    color: #667eea;
    transform: scale(1.05);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`

const loadingStyle = css`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
  color: #666;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  margin: 40px auto;
  max-width: 400px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(102, 126, 234, 0.1);
`

const spinnerStyle = css`
  width: 50px;
  height: 50px;
  border: 4px solid #e2e8f0;
  border-top: 4px solid #667eea;
  border-right: 4px solid #ff6b6b;
  border-radius: 50%;
  animation: spin 1.2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
  margin-bottom: 20px;
  position: relative;

  /* 添加内圈动画 */
  &::before {
    content: '';
    position: absolute;
    top: 4px;
    left: 4px;
    right: 4px;
    bottom: 4px;
    border: 2px solid transparent;
    border-top: 2px solid rgba(102, 126, 234, 0.3);
    border-radius: 50%;
    animation: spin 0.8s linear infinite reverse;
  }

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`

const emptyStateStyle = css`
  text-align: center;
  padding: 100px 30px;
  color: #666;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.7));
  backdrop-filter: blur(10px);
  border-radius: 25px;
  margin: 60px auto;
  max-width: 500px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(102, 126, 234, 0.1);
  position: relative;
  overflow: hidden;

  /* 添加装饰性背景 */
  &::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle at 30% 20%, rgba(102, 126, 234, 0.03) 0%, transparent 50%),
                radial-gradient(circle at 70% 80%, rgba(255, 107, 107, 0.03) 0%, transparent 50%);
    animation: float 20s ease-in-out infinite;
    z-index: -1;
  }

  @keyframes float {
    0%, 100% { transform: translate(0, 0) rotate(0deg); }
    33% { transform: translate(20px, -20px) rotate(120deg); }
    66% { transform: translate(-15px, 15px) rotate(240deg); }
  }
`

const emptyIconStyle = css`
  font-size: 80px;
  margin-bottom: 25px;
  opacity: 0.7;
  animation: bounce 2s ease-in-out infinite;

  @keyframes bounce {
    0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
    40% { transform: translateY(-10px); }
    60% { transform: translateY(-5px); }
  }
`

const postsContainerStyle = css`
  max-width: 800px;
  margin: 0 auto;
  padding: 0 20px;
`

const footerStyle = css`
  text-align: center;
  padding: 50px 20px;
  color: #666;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.7));
  backdrop-filter: blur(15px);
  border-radius: 25px;
  margin: 60px auto;
  max-width: 600px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(102, 126, 234, 0.1);
  position: relative;
  overflow: hidden;

  /* 添加装饰性背景图案 */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at 20% 20%, rgba(102, 126, 234, 0.05) 0%, transparent 50%),
                radial-gradient(circle at 80% 80%, rgba(255, 107, 107, 0.05) 0%, transparent 50%);
    animation: float 25s ease-in-out infinite;
    z-index: -1;
  }

  @keyframes float {
    0%, 100% { transform: translate(0, 0) rotate(0deg); }
    33% { transform: translate(30px, -30px) rotate(120deg); }
    66% { transform: translate(-20px, 20px) rotate(240deg); }
  }
`

export default HomePage