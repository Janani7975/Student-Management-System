from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token
from app import db
from app.models import User
import bcrypt

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/login', methods=['POST'])
def login():
    data  = request.get_json()
    email = data.get('email')
    password = data.get('password')
    user = User.query.filter_by(email=email).first()
    if not user or not bcrypt.checkpw(password.encode(), user.password.encode()):
        return jsonify({'error': 'Invalid credentials'}), 401
    token = create_access_token(identity={
        'id': user.id, 'role': user.role, 'name': user.name, 'email': user.email
    })
    return jsonify({
        'token': token,
        'user': {
            'id': user.id, 'name': user.name, 'email': user.email,
            'role': user.role, 'department': user.department,
            'year': user.year, 'studentId': user.student_id,
            'avatar': ''.join([w[0] for w in user.name.split()][:2]).upper()
        }
    })

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    hashed = bcrypt.hashpw(data['password'].encode(), bcrypt.gensalt()).decode()
    user = User(
        name=data['name'], email=data['email'], password=hashed,
        role=data['role'], department=data.get('department'),
        year=data.get('year'), student_id=data.get('studentId')
    )
    db.session.add(user)
    db.session.commit()
    return jsonify({'message': 'User created'}), 201