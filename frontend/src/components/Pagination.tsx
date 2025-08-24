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
  gap: 10px;
  padding: 30px 20px;
`

const buttonStyle = css`
  background: white;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  padding: 8px 16px;
  color: #4a5568;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover:not(:disabled) {
    border-color: #667eea;
    color: #667eea;
    background: #f7fafc;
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
  background: white;
  border: 2px solid #e2e8f0;
  border-radius: 6px;
  padding: 6px 12px;
  color: #4a5568;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  min-width: 40px;
  
  &:hover {
    border-color: #667eea;
    color: #667eea;
    background: #f7fafc;
  }
`

const activePageStyle = css`
  background: #667eea;
  border-color: #667eea;
  color: white;
  
  &:hover {
    background: #5a67d8;
    border-color: #5a67d8;
    color: white;
  }
`

const ellipsisStyle = css`
  color: #a0aec0;
  font-weight: bold;
  padding: 0 8px;
`

export default Pagination