@echo off
chcp 65001 >nul
:: 回声信箱应用启动脚本 (Windows)
:: 用于快速启动开发环境

echo 🌟 回声信箱启动脚本
echo =========================

if "%1"=="dev" (
    echo 启动开发环境...
    
    :: 启动后端
    echo 🔧 启动后端服务...
    start /b cmd /c "cd backend && uv pip install -e . >nul 2>&1 && python main.py"
    
    :: 等待后端启动
    timeout /t 3 /nobreak >nul
    
    :: 启动前端
    echo 🎨 启动前端开发服务器...
    start /b cmd /c "cd frontend && pnpm install >nul 2>&1 && pnpm dev"
    
    echo ✅ 开发环境启动完成!
    echo 📱 前端: http://localhost:5173
    echo 🔧 后端: http://localhost:5000
    echo 按任意键停止服务...
    pause >nul
    
    :: 停止所有相关进程
    taskkill /f /im python.exe >nul 2>&1
    taskkill /f /im node.exe >nul 2>&1
    echo 🛑 服务已停止
    
) else if "%1"=="docker" (
    echo 🐳 启动 Docker 环境...
    docker-compose up --build
    
) else if "%1"=="build" (
    echo 📦 构建项目...
    
    :: 构建前端
    echo 🎨 构建前端...
    cd frontend
    call pnpm install
    call pnpm build
    cd ..
    
    :: 测试后端
    echo 🔧 测试后端...
    cd backend
    call uv pip install -e .
    python -c "import main; print('后端配置正常')"
    cd ..
    
    echo ✅ 构建完成!
    pause
    
) else (
    echo 用法: %0 {dev^|docker^|build}
    echo.
    echo 命令说明:
    echo   dev     - 启动开发环境 ^(前端+后端^)
    echo   docker  - 使用 Docker 启动
    echo   build   - 构建项目并测试
    echo.
    echo 示例:
    echo   %0 dev     # 开发模式
    echo   %0 docker  # Docker 部署
    echo   %0 build   # 构建项目
    pause
)