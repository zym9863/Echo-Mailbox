/**
 * 分页组件
 * 用于心事列表的页面导航
 */

import { css } from '@emotion/css'

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

const Pagination = (props: PaginationProps) => {
  /**
   * 生成页码数组
   */
  const getVisiblePages = () => {
    const { currentPage, totalPages } = props
    const pages: number[] = []
    
    if (totalPages <= 7) {
      // 总页数少于等于7页，显示所有页码
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      // 总页数大于7页，智能显示页码
      if (currentPage <= 4) {
        // 当前页在前面
        pages.push(1, 2, 3, 4, 5, -1, totalPages)
      } else if (currentPage >= totalPages - 3) {
        // 当前页在后面
        pages.push(1, -1, totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages)
      } else {
        // 当前页在中间
        pages.push(1, -1, currentPage - 1, currentPage, currentPage + 1, -1, totalPages)
      }
    }
    
    return pages
  }

  /**
   * 处理页面切换
   */
  const handlePageClick = (page: number) => {
    if (page !== props.currentPage && page >= 1 && page <= props.totalPages) {
      props.onPageChange(page)
    }
  }

  if (props.totalPages <= 1) {
    return null
  }

  return (
    <div class={containerStyle}>
      <button
        class={`${buttonStyle} ${props.currentPage <= 1 ? disabledStyle : ''}`}
        onClick={() => handlePageClick(props.currentPage - 1)}
        disabled={props.currentPage <= 1}
      >
        ← 上一页
      </button>
      
      <div class={pagesStyle}>
        {getVisiblePages().map((page, index) => (
          // 使用数组返回，避免将 key 作为 HTMLAttributes 传递
          page === -1 ? (
            <span /* @once */ data-key={index} class={ellipsisStyle}>...</span>
          ) : (
            <button
              /* @once */ data-key={index}
              class={`${pageButtonStyle} ${page === props.currentPage ? activePageStyle : ''}`}
              onClick={() => handlePageClick(page)}
            >
              {page}
            </button>
          )
        ))}
      </div>
      
      <button
        class={`${buttonStyle} ${props.currentPage >= props.totalPages ? disabledStyle : ''}`}
        onClick={() => handlePageClick(props.currentPage + 1)}
        disabled={props.currentPage >= props.totalPages}
      >
        下一页 →
      </button>
    </div>
  )
}

// 样式定义
const containerStyle = css`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  padding: 35px 20px;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  margin: 30px auto;
  max-width: 500px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(102, 126, 234, 0.1);
`

const buttonStyle = css`
  background: linear-gradient(135deg, #ffffff 0%, #fefefe 100%);
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  padding: 10px 18px;
  color: #4a5568;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);

  /* 添加装饰性边框 */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, #667eea, #ff6b6b);
    border-radius: 10px;
    opacity: 0;
    transition: opacity 0.3s ease;
    z-index: -1;
  }

  &:hover:not(:disabled) {
    border-color: #667eea;
    color: #667eea;
    background: #f7fafc;
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(102, 126, 234, 0.15);

    &::before {
      opacity: 0.1;
    }
  }

  &:active:not(:disabled) {
    transform: translateY(0px);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  }
`

const disabledStyle = css`
  opacity: 0.5;
  cursor: not-allowed;
  
  &:hover {
    border-color: #e2e8f0;
    color: #4a5568;
    background: white;
  }
`

const pagesStyle = css`
  display: flex;
  gap: 5px;
  align-items: center;
`

const pageButtonStyle = css`
  background: linear-gradient(135deg, #ffffff 0%, #fefefe 100%);
  border: 2px solid #e2e8f0;
  border-radius: 10px;
  padding: 8px 14px;
  color: #4a5568;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  min-width: 44px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);

  /* 添加装饰性光晕 */
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 0;
    height: 0;
    background: radial-gradient(circle, rgba(102, 126, 234, 0.1) 0%, transparent 70%);
    border-radius: 50%;
    transition: all 0.4s ease;
    z-index: -1;
  }

  &:hover {
    border-color: #667eea;
    color: #667eea;
    background: #f7fafc;
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(102, 126, 234, 0.15);

    &::before {
      width: 120%;
      height: 120%;
    }
  }

  &:active {
    transform: translateY(0px);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  }
`

const activePageStyle = css`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #ff6b6b 100%);
  background-size: 200% 200%;
  border-color: #667eea;
  color: white;
  animation: gradientShift 4s ease-in-out infinite;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);

  &:hover {
    background: linear-gradient(135deg, #5a67d8 0%, #6b46c1 50%, #ff4757 100%);
    border-color: #5a67d8;
    color: white;
    transform: translateY(-2px) scale(1.05);
    box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
  }

  @keyframes gradientShift {
    0%, 100% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
  }
`

const ellipsisStyle = css`
  color: #a0aec0;
  font-weight: bold;
  padding: 0 8px;
`

export default Pagination