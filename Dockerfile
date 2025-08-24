# 回声信箱应用 Dockerfile
# 多阶段构建：前端构建 + 后端运行

# 第一阶段：构建前端
FROM node:18-alpine as frontend-build

WORKDIR /app/frontend

# 复制前端依赖文件
COPY frontend/package*.json frontend/pnpm-lock.yaml ./

# 安装 pnpm 并安装依赖
RUN npm install -g pnpm && pnpm install --frozen-lockfile

# 复制前端源码并构建
COPY frontend/ ./
RUN pnpm run build

# 第二阶段：运行后端和前端
FROM python:3.12-slim

WORKDIR /app

# 安装系统依赖
RUN apt-get update && apt-get install -y \
    curl \
    && rm -rf /var/lib/apt/lists/*

# 安装 uv (Python 包管理器)
RUN pip install uv

# 复制后端代码
COPY backend/ ./backend/

# 切换到后端目录并安装依赖
WORKDIR /app/backend
RUN uv pip install --system -e .

# 复制构建好的前端静态文件
COPY --from=frontend-build /app/frontend/dist /app/frontend/dist

# 创建静态文件服务配置
WORKDIR /app

# 创建启动脚本
RUN echo '#!/bin/bash\n\
echo "启动回声信箱应用..."\n\
echo "后端服务端口: 5000"\n\
echo "前端静态文件: /app/frontend/dist"\n\
cd /app/backend && python main.py' > start.sh && chmod +x start.sh

# 暴露端口
EXPOSE 5000

# 设置环境变量
ENV FLASK_ENV=production
ENV FLASK_DEBUG=false
ENV PORT=5000
ENV PYTHONPATH=/app/backend

# 健康检查
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:5000/api/health || exit 1

# 启动应用
CMD ["./start.sh"]