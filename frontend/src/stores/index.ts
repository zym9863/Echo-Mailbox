/**
 * 回声信箱全局状态管理
 * 使用Solid.js的信号系统管理应用状态
 */

import { createSignal, createResource, createMemo } from 'solid-js'
import { apiService, type Post } from '../services/api'

// 全局状态信号
const [currentPage, setCurrentPage] = createSignal(1)
const [selectedPost, setSelectedPost] = createSignal<Post | null>(null)
const [isLoading, setIsLoading] = createSignal(false)
const [error, setError] = createSignal<string | null>(null)

// 创建资源获取心事列表
const [postsData] = createResource(
  currentPage,
  async (page) => {
    try {
      return await apiService.getPosts(page, 10)
    } catch (err) {
      setError(err instanceof Error ? err.message : '获取心事列表失败')
      return { posts: [], total: 0, page: 1, per_page: 10, total_pages: 1 }
    }
  }
)

// 计算属性
const posts = createMemo(() => postsData()?.posts || [])
const totalPages = createMemo(() => postsData()?.total_pages || 1)

/**
 * 投递心事
 */
const submitPost = async (content: string): Promise<boolean> => {
  try {
    setIsLoading(true)
    setError(null)
    
    await apiService.createPost(content)
    
    // 投递成功后刷新列表
    setCurrentPage(1)
    return true
  } catch (err) {
    const errorMsg = err instanceof Error ? err.message : '投递心事失败'
    setError(errorMsg)
    return false
  } finally {
    setIsLoading(false)
  }
}

/**
 * 发送温暖回音
 */
const submitEcho = async (postId: number, content: string): Promise<boolean> => {
  try {
    setIsLoading(true)
    setError(null)
    
    await apiService.createEcho(postId, content)
    
    // 刷新数据
    setCurrentPage(currentPage())
    return true
  } catch (err) {
    const errorMsg = err instanceof Error ? err.message : '发送回音失败'
    setError(errorMsg)
    return false
  } finally {
    setIsLoading(false)
  }
}

/**
 * 翻页
 */
const goToPage = (page: number) => {
  if (page >= 1 && page <= totalPages()) {
    setCurrentPage(page)
  }
}

/**
 * 选择心事（用于查看详情）
 */
const selectPost = (post: Post | null) => {
  setSelectedPost(post)
}

/**
 * 清除错误信息
 */
const clearError = () => {
  setError(null)
}

// 导出状态和方法
export const useStore = () => ({
  // 状态
  currentPage,
  selectedPost,
  isLoading,
  error,
  posts,
  totalPages,
  
  // 方法
  submitPost,
  submitEcho,
  goToPage,
  selectPost,
  clearError,
  setCurrentPage,
})

export default useStore