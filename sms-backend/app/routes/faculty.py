from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
from app import db
from app.models import User, Course
import bcrypt

faculty_bp = Blueprint('faculty', __name__)

@faculty_bp.route('/', methods=['GET'])
@jwt_required()
def get_faculty():
    faculty = User.query.filter_by(role='faculty').all()
    result = []
    for f in faculty:
        courses = Course.query.filter_by(faculty_id=f.id).all()
        result.append({
            'id': f.id, 'name': f.name, 'email': f.email,
            'department': f.department,
            'courses': [{'id': c.id, 'code': c.code, 'name': c.name} for c in courses],
            'avatar': ''.join([w[0] for w in f.name.split()][:2]).upper()
        })
    return jsonify(result)

@faculty_bp.route('/', methods=['POST'])
@jwt_required()
def add_faculty():
    data = request.get_json()
    hashed = bcrypt.hashpw(data['password'].encode(), bcrypt.gensalt()).decode()
    f = User(name=data['name'], email=data['email'], password=hashed,
             role='faculty', department=data.get('department'))
    db.session.add(f)
    db.session.commit()
    return jsonify({'message': 'Faculty added', 'id': f.id}), 201

@faculty_bp.route('/<int:id>', methods=['DELETE'])
@jwt_required()
def delete_faculty(id):
    f = User.query.get_or_404(id)
    db.session.delete(f)
    db.session.commit()
    return jsonify({'message': 'Faculty deleted'})