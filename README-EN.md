# Echo Mailbox 🌟

[中文](README.md) | [English](README-EN.md)

A warm anonymous sharing platform where every heartfelt message gets a response.

## 🚀 Features

- **Anonymous Message Sharing**: Completely anonymous, no registration required, safe expression of inner thoughts
- **Warm Echo Interactions**: Other users can send encouraging echo comments to messages  
- **Positive Content Filtering**: Basic negative content filtering to maintain a healing atmosphere
- **Responsive Design**: Perfect adaptation for mobile and desktop devices
- **Simple & Elegant UI**: Warm and healing interface design to relieve psychological pressure

## 🛠 Tech Stack

### Backend
- **Flask** - Python Web Framework
- **SQLAlchemy** - ORM Database Operations
- **SQLite** - Lightweight Database
- **uv** - Python Package Manager

### Frontend
- **Solid.js** - Modern Reactive Frontend Framework
- **TypeScript** - Type-Safe JavaScript
- **Emotion CSS** - CSS-in-JS Styling Solution
- **Vite** - Modern Frontend Build Tool
- **pnpm** - Efficient Node.js Package Manager

### Deployment
- **Docker** - Containerized Deployment
- **Single Dockerfile** - Unified Frontend & Backend Deployment

## 📦 Quick Start

### Using Docker (Recommended)

1. **Clone the Project**
   ```bash
   git clone https://github.com/zym9863/Echo-Mailbox.git
   cd Echo\ Mailbox
   ```

2. **Build and Run**
   ```bash
   docker-compose up --build
   ```

3. **Access the Application**
   
   Open your browser and visit `http://localhost:5000`

### Local Development

#### Backend Setup

1. **Navigate to Backend Directory**
   ```bash
   cd backend
   ```

2. **Install Dependencies**
   ```bash
   uv pip install -e .
   ```

3. **Start Backend Service**
   ```bash
   python main.py
   ```
   Backend service will start at `http://localhost:5000`

#### Frontend Setup

1. **Navigate to Frontend Directory**
   ```bash
   cd frontend
   ```

2. **Install Dependencies**
   ```bash
   pnpm install
   ```

3. **Start Development Server**
   ```bash
   pnpm dev
   ```
   Frontend development server will start at `http://localhost:5173`

## 📚 API Endpoints

### Message Related
- `GET /api/posts` - Get message list (paginated)
- `POST /api/posts` - Submit new message

### Echo Related
- `GET /api/posts/{id}/echoes` - Get echo list for a message
- `POST /api/posts/{id}/echoes` - Add echo to a message

### System Related
- `GET /api/health` - Health check

## 🎨 Feature Demo

### Submit Messages
Users can anonymously share their thoughts, worries, or joy without worrying about identity exposure:
- Support for 10-1000 character message content
- Completely anonymous, protecting user privacy
- Real-time submission, instantly visible

### Warm Echoes
Other users can send encouragement and support to messages:
- 2-500 character echo content
- Positive content filtering to maintain a warm atmosphere
- Real-time display of echo count

## 🔧 Project Structure

```
Echo Mailbox/
├── backend/                 # Flask Backend
│   ├── main.py             # Main application file
│   ├── pyproject.toml      # Python project configuration
│   └── instance/           # Database file directory
├── frontend/               # Solid.js Frontend
│   ├── src/
│   │   ├── components/     # Components directory
│   │   ├── pages/          # Pages directory
│   │   ├── services/       # API services
│   │   ├── stores/         # State management
│   │   └── App.tsx         # Main application component
│   ├── package.json        # Node.js project configuration
│   └── vite.config.ts      # Vite configuration
├── Dockerfile              # Docker build configuration
├── docker-compose.yml      # Docker Compose configuration
└── README.md               # Project documentation
```

## 🌐 Deployment

### Docker Deployment

The project uses multi-stage build Dockerfile:

1. **Stage 1**: Build frontend static files
2. **Stage 2**: Configure Python environment and start backend service

Deployment commands:
```bash
# Build image
docker build -t echo-mailbox .

# Run container
docker run -p 5000:5000 echo-mailbox
```

### Environment Variables

Create `.env` file to configure environment variables:
```bash
cp .env.example .env
# Edit .env file to set specific configurations
```

## 💡 Design Philosophy

This project is inspired by the need for a safe, warm space to share inner thoughts. We believe:

- **Everyone needs to be heard** - Providing a safe space for anonymous sharing
- **Kindness can be transmitted** - Spreading positive energy through warm echoes
- **Simplicity is beautiful** - Focusing on core functionality while keeping the interface clean
- **Healing over entertainment** - Creating a warm and healing community atmosphere

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork this project
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 💝 Acknowledgments

Thanks to everyone who contributes to this warm community. Let's spread warmth together and listen to every voice with care.

---

**Listen with heart, respond with love 🌟 Let warmth spread here**