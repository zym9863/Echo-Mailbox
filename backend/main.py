"""
回声信箱 - Flask后端应用
提供匿名心事投递和温暖回音功能的API服务
"""

from flask import Flask, request, jsonify, send_from_directory, send_file
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
import os
import re

# 创建Flask应用实例
app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///echo_mailbox.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# 启用CORS支持跨域请求
CORS(app)

# 初始化数据库
db = SQLAlchemy(app)


# 数据库模型定义
class Post(db.Model):
    """心事帖子模型"""
    id = db.Column(db.Integer, primary_key=True)
    content = db.Column(db.Text, nullable=False)  # 心事内容
    created_at = db.Column(db.DateTime, default=datetime.utcnow)  # 创建时间
    echo_count = db.Column(db.Integer, default=0)  # 回音数量
    
    # 关联回音
    echoes = db.relationship('Echo', backref='post', lazy=True, cascade='all, delete-orphan')

    def to_dict(self):
        """转换为字典格式"""
        return {
            'id': self.id,
            'content': self.content,
            'created_at': self.created_at.isoformat(),
            'echo_count': self.echo_count
        }


class Echo(db.Model):
    """温暖回音模型"""
    id = db.Column(db.Integer, primary_key=True)
    post_id = db.Column(db.Integer, db.ForeignKey('post.id'), nullable=False)  # 关联的心事ID
    content = db.Column(db.Text, nullable=False)  # 回音内容
    created_at = db.Column(db.DateTime, default=datetime.utcnow)  # 创建时间

    def to_dict(self):
        """转换为字典格式"""
        return {
            'id': self.id,
            'content': self.content,
            'created_at': self.created_at.isoformat()
        }


def is_positive_content(content):
    """
    简单的正向内容过滤
    检查内容是否包含负面词汇
    """
    negative_keywords = ['垃圾', '愚蠢', '讨厌', '恨', '死', '滚', '傻', '笨']
    content_lower = content.lower()
    
    for keyword in negative_keywords:
        if keyword in content_lower:
            return False
    return True


# API路由定义
@app.route('/api/health', methods=['GET'])
def health_check():
    """健康检查接口"""
    return jsonify({'status': 'ok', 'message': '回声信箱服务正常运行'})


# 静态文件服务
@app.route('/')
def serve_index():
    """提供前端首页"""
    static_dir = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'frontend', 'dist')
    if os.path.exists(os.path.join(static_dir, 'index.html')):
        return send_file(os.path.join(static_dir, 'index.html'))
    else:
        return jsonify({'error': '前端文件未找到'}), 404


@app.route('/<path:path>')
def serve_static_files(path):
    """提供前端静态文件"""
    static_dir = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'frontend', 'dist')
    
    # 如果请求的是API路径，返回404
    if path.startswith('api/'):
        return jsonify({'error': '未找到API端点'}), 404
    
    # 尝试提供静态文件
    try:
        return send_from_directory(static_dir, path)
    except:
        # 如果文件不存在，返回index.html（用于SPA路由）
        if os.path.exists(os.path.join(static_dir, 'index.html')):
            return send_file(os.path.join(static_dir, 'index.html'))
        else:
            return jsonify({'error': '文件未找到'}), 404


@app.route('/api/posts', methods=['POST'])
def create_post():
    """投递心事接口"""
    try:
        data = request.get_json()
        
        if not data or 'content' not in data:
            return jsonify({'error': '心事内容不能为空'}), 400
        
        content = data['content'].strip()
        
        if len(content) < 10:
            return jsonify({'error': '心事内容至少需要10个字符'}), 400
        
        if len(content) > 1000:
            return jsonify({'error': '心事内容不能超过1000个字符'}), 400
        
        # 创建新的心事帖子
        post = Post(content=content)
        db.session.add(post)
        db.session.commit()
        
        return jsonify({
            'message': '心事投递成功',
            'post': post.to_dict()
        }), 201
    
    except Exception as e:
        return jsonify({'error': '投递失败，请稍后重试'}), 500


@app.route('/api/posts', methods=['GET'])
def get_posts():
    """获取心事列表接口"""
    try:
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 10, type=int)
        
        # 限制每页数量
        per_page = min(per_page, 50)
        
        # 按创建时间倒序分页查询
        posts = Post.query.order_by(Post.created_at.desc()).paginate(
            page=page, per_page=per_page, error_out=False
        )
        
        return jsonify({
            'posts': [post.to_dict() for post in posts.items],
            'total': posts.total,
            'page': page,
            'per_page': per_page,
            'total_pages': posts.pages
        })
    
    except Exception as e:
        return jsonify({'error': '获取心事列表失败'}), 500


@app.route('/api/posts/<int:post_id>/echoes', methods=['POST'])
def create_echo(post_id):
    """给心事添加温暖回音接口"""
    try:
        # 检查心事是否存在
        post = Post.query.get_or_404(post_id)
        
        data = request.get_json()
        
        if not data or 'content' not in data:
            return jsonify({'error': '回音内容不能为空'}), 400
        
        content = data['content'].strip()
        
        if len(content) < 2:
            return jsonify({'error': '回音内容至少需要2个字符'}), 400
        
        if len(content) > 500:
            return jsonify({'error': '回音内容不能超过500个字符'}), 400
        
        # 正向内容过滤
        if not is_positive_content(content):
            return jsonify({'error': '请发送温暖正向的回音内容'}), 400
        
        # 创建新回音
        echo = Echo(post_id=post_id, content=content)
        db.session.add(echo)
        
        # 更新心事的回音数量
        post.echo_count += 1
        
        db.session.commit()
        
        return jsonify({
            'message': '温暖回音发送成功',
            'echo': echo.to_dict()
        }), 201
    
    except Exception as e:
        return jsonify({'error': '发送回音失败，请稍后重试'}), 500


@app.route('/api/posts/<int:post_id>/echoes', methods=['GET'])
def get_echoes(post_id):
    """获取心事的回音列表接口"""
    try:
        # 检查心事是否存在
        post = Post.query.get_or_404(post_id)
        
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 20, type=int)
        
        # 限制每页数量
        per_page = min(per_page, 50)
        
        # 按创建时间正序分页查询回音
        echoes = Echo.query.filter_by(post_id=post_id).order_by(Echo.created_at.asc()).paginate(
            page=page, per_page=per_page, error_out=False
        )
        
        return jsonify({
            'echoes': [echo.to_dict() for echo in echoes.items],
            'total': echoes.total,
            'page': page,
            'per_page': per_page,
            'total_pages': echoes.pages,
            'post': post.to_dict()
        })
    
    except Exception as e:
        return jsonify({'error': '获取回音列表失败'}), 500


def create_tables():
    """创建数据库表"""
    with app.app_context():
        db.create_all()


def main():
    """主函数"""
    # 创建数据库表
    create_tables()
    
    # 运行Flask应用
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)


if __name__ == "__main__":
    main()