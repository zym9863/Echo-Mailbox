# 回声信箱 Echo Mailbox 🌟

[中文](README.md) | [English](README-EN.md)

一个温暖的匿名分享平台，让每个心事都能得到回应。

## 🚀 项目特色

- **匿名投递心事**：完全匿名，无需注册，安全表达内心想法
- **温暖回音互动**：其他用户可以给心事发送鼓励性的回音评论
- **正向内容过滤**：基础的负面内容过滤，维护治愈氛围
- **响应式设计**：完美适配手机和桌面端
- **简约优雅UI**：温暖治愈的界面设计，缓解心理压力

## 🛠 技术栈

### 后端
- **Flask** - Python Web 框架
- **SQLAlchemy** - ORM 数据库操作
- **SQLite** - 轻量级数据库
- **uv** - Python 包管理器

### 前端
- **Solid.js** - 现代响应式前端框架
- **TypeScript** - 类型安全的 JavaScript
- **Emotion CSS** - CSS-in-JS 样式解决方案
- **Vite** - 现代前端构建工具
- **pnpm** - 高效的 Node.js 包管理器

### 部署
- **Docker** - 容器化部署
- **单一 Dockerfile** - 前后端统一部署

## 📦 快速启动

### 使用 Docker（推荐）

1. **克隆项目**
   ```bash
   git clone https://github.com/zym9863/Echo-Mailbox.git
   cd Echo\ Mailbox
   ```

2. **构建并运行**
   ```bash
   docker-compose up --build
   ```

3. **访问应用**
   
   打开浏览器访问 `http://localhost:5000`

### 本地开发

#### 后端启动

1. **进入后端目录**
   ```bash
   cd backend
   ```

2. **安装依赖**
   ```bash
   uv pip install -e .
   ```

3. **启动后端服务**
   ```bash
   python main.py
   ```
   后端服务将在 `http://localhost:5000` 启动

#### 前端启动

1. **进入前端目录**
   ```bash
   cd frontend
   ```

2. **安装依赖**
   ```bash
   pnpm install
   ```

3. **启动开发服务器**
   ```bash
   pnpm dev
   ```
   前端开发服务器将在 `http://localhost:5173` 启动

## 📚 API 接口

### 心事相关
- `GET /api/posts` - 获取心事列表（分页）
- `POST /api/posts` - 投递新心事

### 回音相关
- `GET /api/posts/{id}/echoes` - 获取心事的回音列表
- `POST /api/posts/{id}/echoes` - 给心事添加回音

### 系统相关
- `GET /api/health` - 健康检查

## 🎨 功能演示

### 投递心事
用户可以匿名分享内心的想法、烦恼或快乐，无需担心身份暴露：
- 支持 10-1000 字符的心事内容
- 完全匿名，保护用户隐私
- 实时投递，立即可见

### 温暖回音
其他用户可以给心事发送鼓励和支持：
- 2-500 字符的回音内容
- 正向内容过滤，维护温暖氛围
- 实时显示回音数量

## 🔧 项目结构

```
Echo Mailbox/
├── backend/                 # Flask 后端
│   ├── main.py             # 主应用文件
│   ├── pyproject.toml      # Python 项目配置
│   └── instance/           # 数据库文件目录
├── frontend/               # Solid.js 前端
│   ├── src/
│   │   ├── components/     # 组件目录
│   │   ├── pages/          # 页面目录
│   │   ├── services/       # API 服务
│   │   ├── stores/         # 状态管理
│   │   └── App.tsx         # 主应用组件
│   ├── package.json        # Node.js 项目配置
│   └── vite.config.ts      # Vite 配置
├── Dockerfile              # Docker 构建配置
├── docker-compose.yml      # Docker Compose 配置
└── README.md               # 项目说明
```

## 🌐 部署说明

### Docker 部署

项目使用多阶段构建的 Dockerfile：

1. **第一阶段**：构建前端静态文件
2. **第二阶段**：配置 Python 环境并启动后端服务

部署命令：
```bash
# 构建镜像
docker build -t echo-mailbox .

# 运行容器
docker run -p 5000:5000 echo-mailbox
```

### 环境变量

创建 `.env` 文件配置环境变量：
```bash
cp .env.example .env
# 编辑 .env 文件设置具体配置
```

## 💡 设计理念

这个项目的灵感来源于需要一个安全、温暖的空间来分享内心想法。我们相信：

- **每个人都需要被倾听** - 提供匿名分享的安全空间
- **善意能够传递** - 通过温暖回音传播正能量
- **简单就是美好** - 专注核心功能，保持界面简洁
- **治愈胜于娱乐** - 营造温暖治愈的社区氛围

## 🤝 贡献指南

欢迎贡献代码！请遵循以下步骤：

1. Fork 本项目
2. 创建功能分支 (`git checkout -b feature/amazing-feature`)
3. 提交更改 (`git commit -m 'Add amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 开启 Pull Request

## 📄 开源协议

本项目采用 MIT 协议 - 详情请查看 [LICENSE](LICENSE) 文件。

## 💝 致谢

感谢所有为这个温暖社区贡献力量的人们。让我们一起传递温暖，用心倾听每一个声音。

---

**用心倾听，用爱回应 🌟 让温暖在这里传递**