from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
from app import db
from app.models import User, Enrollment
import bcrypt

students_bp = Blueprint('students', __name__)

@students_bp.route('/', methods=['GET'])
@jwt_required()
def get_students():
    students = User.query.filter_by(role='student').all()
    result = []
    for s in students:
        enrollments = Enrollment.query.filter_by(student_id=s.id).all()
        result.append({
            'id': s.id, 'name': s.name, 'email': s.email,
            'studentId': s.student_id, 'department': s.department,
            'year': s.year, 'courses': [e.course_id for e in enrollments],
            'avatar': ''.join([w[0] for w in s.name.split()][:2]).upper()
        })
    return jsonify(result)

@students_bp.route('/', methods=['POST'])
@jwt_required()
def add_student():
    data = request.get_json()
    hashed = bcrypt.hashpw(data['password'].encode(), bcrypt.gensalt()).decode()
    s = User(name=data['name'], email=data['email'], password=hashed,
             role='student', department=data.get('department'),
             year=data.get('year'), student_id=data.get('studentId'))
    db.session.add(s)
    db.session.commit()
    return jsonify({'message': 'Student added', 'id': s.id}), 201

@students_bp.route('/<int:id>', methods=['PUT'])
@jwt_required()
def update_student(id):
    s = User.query.get_or_404(id)
    data = request.get_json()
    s.name = data.get('name', s.name)
    s.email = data.get('email', s.email)
    s.department = data.get('department', s.department)
    s.year = data.get('year', s.year)
    s.student_id = data.get('studentId', s.student_id)
    db.session.commit()
    return jsonify({'message': 'Student updated'})

@students_bp.route('/<int:id>', methods=['DELETE'])
@jwt_required()
def delete_student(id):
    s = User.query.get_or_404(id)
    db.session.delete(s)
    db.session.commit()
    return jsonify({'message': 'Student deleted'})