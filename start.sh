#!/bin/bash

# 回声信箱应用启动脚本
# 用于快速启动开发环境

echo "🌟 回声信箱启动脚本"
echo "========================="

# 检查参数
case "$1" in
    "dev")
        echo "启动开发环境..."
        
        # 启动后端
        echo "🔧 启动后端服务..."
        cd backend
        uv pip install -e . 2>/dev/null || (echo "安装后端依赖..." && uv pip install -e .)
        python main.py &
        BACKEND_PID=$!
        cd ..
        
        # 等待后端启动
        sleep 3
        
        # 启动前端
        echo "🎨 启动前端开发服务器..."
        cd frontend
        pnpm install 2>/dev/null || (echo "安装前端依赖..." && pnpm install)
        pnpm dev &
        FRONTEND_PID=$!
        cd ..
        
        echo "✅ 开发环境启动完成!"
        echo "📱 前端: http://localhost:5173"
        echo "🔧 后端: http://localhost:5000"
        echo "按 Ctrl+C 停止服务"
        
        # 等待中断信号
        trap "echo '🛑 停止服务...'; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" INT
        wait
        ;;
    "docker")
        echo "🐳 启动 Docker 环境..."
        docker-compose up --build
        ;;
    "build")
        echo "📦 构建项目..."
        
        # 构建前端
        echo "🎨 构建前端..."
        cd frontend
        pnpm install
        pnpm build
        cd ..
        
        # 测试后端
        echo "🔧 测试后端..."
        cd backend
        uv pip install -e .
        python -c "import main; print('后端配置正常')"
        cd ..
        
        echo "✅ 构建完成!"
        ;;
    *)
        echo "用法: $0 {dev|docker|build}"
        echo ""
        echo "命令说明:"
        echo "  dev     - 启动开发环境 (前端+后端)"
        echo "  docker  - 使用 Docker 启动"
        echo "  build   - 构建项目并测试"
        echo ""
        echo "示例:"
        echo "  $0 dev     # 开发模式"
        echo "  $0 docker  # Docker 部署"
        echo "  $0 build   # 构建项目"
        exit 1
        ;;
esac