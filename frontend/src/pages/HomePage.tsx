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
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
`

const headerStyle = css`
  text-align: center;
  padding: 40px 20px 20px;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1));
  backdrop-filter: blur(10px);
`

const titleStyle = css`
  font-size: 42px;
  font-weight: bold;
  background: linear-gradient(135deg, #667eea, #764ba2);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin: 0 0 10px 0;
`

const subtitleStyle = css`
  font-size: 18px;
  color: #666;
  margin: 0;
  opacity: 0.8;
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
  font-size: 28px;
  font-weight: 600;
  color: #4a5568;
  margin: 0;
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
  padding: 60px 20px;
  color: #666;
`

const spinnerStyle = css`
  width: 40px;
  height: 40px;
  border: 4px solid #e2e8f0;
  border-top: 4px solid #667eea;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 15px;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`

const emptyStateStyle = css`
  text-align: center;
  padding: 80px 20px;
  color: #666;
`

const emptyIconStyle = css`
  font-size: 64px;
  margin-bottom: 20px;
`

const postsContainerStyle = css`
  max-width: 800px;
  margin: 0 auto;
  padding: 0 20px;
`

const footerStyle = css`
  text-align: center;
  padding: 40px 20px;
  color: #666;
  border-top: 1px solid rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
`

export default HomePage