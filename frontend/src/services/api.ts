/**
 * 回声信箱API服务
 * 处理与后端Flask API的通信
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'

// API响应类型定义
export interface Post {
  id: number
  content: string
  created_at: string
  echo_count: number
}

export interface Echo {
  id: number
  content: string
  created_at: string
}

export interface PostsResponse {
  posts: Post[]
  total: number
  page: number
  per_page: number
  total_pages: number
}

export interface EchoesResponse {
  echoes: Echo[]
  total: number
  page: number
  per_page: number
  total_pages: number
  post: Post
}

export interface ApiResponse<T> {
  message?: string
  error?: string
  data?: T
}

/**
 * 通用API请求函数
 */
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}/api${endpoint}`
  
  const defaultOptions: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
    },
  }
  
  const config = { ...defaultOptions, ...options }
  
  try {
    const response = await fetch(url, config)
    const data = await response.json()
    
    if (!response.ok) {
      throw new Error(data.error || `HTTP error! status: ${response.status}`)
    }
    
    return data
  } catch (error) {
    console.error('API请求失败:', error)
    throw error
  }
}

// API服务函数
export const apiService = {
  /**
   * 健康检查
   */
  async healthCheck() {
    return apiRequest<{ status: string; message: string }>('/health')
  },

  /**
   * 投递心事
   */
  async createPost(content: string) {
    return apiRequest<{ message: string; post: Post }>('/posts', {
      method: 'POST',
      body: JSON.stringify({ content }),
    })
  },

  /**
   * 获取心事列表
   */
  async getPosts(page: number = 1, perPage: number = 10) {
    return apiRequest<PostsResponse>(`/posts?page=${page}&per_page=${perPage}`)
  },

  /**
   * 添加温暖回音
   */
  async createEcho(postId: number, content: string) {
    return apiRequest<{ message: string; echo: Echo }>(
      `/posts/${postId}/echoes`,
      {
        method: 'POST',
        body: JSON.stringify({ content }),
      }
    )
  },

  /**
   * 获取回音列表
   */
  async getEchoes(postId: number, page: number = 1, perPage: number = 20) {
    return apiRequest<EchoesResponse>(
      `/posts/${postId}/echoes?page=${page}&per_page=${perPage}`
    )
  },
}

export default apiService