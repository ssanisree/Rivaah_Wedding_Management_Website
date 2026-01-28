from flask import Flask, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from pymongo import MongoClient
from dotenv import load_dotenv
import os

# Load environment variables
load_dotenv()

# Initialize Flask app
app = Flask(__name__)
CORS(app, origins=["http://localhost:3000", "*"])  # Allow your Next.js frontend

# Configuration
app.config['JWT_SECRET_KEY'] = os.getenv('JWT_SECRET_KEY', 'your-super-secret-key-change-in-production')
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = 86400  # 24 hours

# Initialize JWT
jwt = JWTManager(app)

# MongoDB connection
MONGO_URI = os.getenv('MONGO_URI', 'mongodb://localhost:27017/wedding_app')
client = MongoClient(MONGO_URI)
db = client["wedding_app"]

# Make db accessible to blueprints
app.db = db

# Import and register blueprints
from routes.auth import auth_bp
from routes.vendors import vendors_bp

app.register_blueprint(auth_bp, url_prefix='/api/auth')
app.register_blueprint(vendors_bp, url_prefix='/api/vendors')

@app.route('/')
def index():
    return jsonify({
        'message': 'Wedding Planning API',
        'version': '1.0.0',
        'endpoints': {
            'auth': {
                'signup': 'POST /api/auth/signup',
                'login': 'POST /api/auth/login'
            },
            'vendors': {
                'list': 'GET /api/vendors',
                'create': 'POST /api/vendors (admin only)',
                'filters': '?state=<state>&city=<city>&category=<category>'
            }
        }
    })

@app.route('/health')
def health():
    return jsonify({'status': 'healthy'})

if __name__ == '__main__':
    app.run(debug=True, port=5000)
