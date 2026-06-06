from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
from app import db
from app.models import Course, Enrollment, User

courses_bp = Blueprint('courses', __name__)

@courses_bp.route('/', methods=['GET'])
@jwt_required()
def get_courses():
    courses = Course.query.all()
    result = []
    for c in courses:
        enrolled = Enrollment.query.filter_by(course_id=c.id).count()
        faculty = User.query.get(c.faculty_id)
        result.append({
            'id': c.id, 'code': c.code, 'name': c.name,
            'credits': c.credits, 'facultyId': c.faculty_id,
            'facultyName': faculty.name if faculty else None,
            'department': c.department, 'semester': c.semester,
            'maxStudents': c.max_students, 'enrolled': enrolled
        })
    return jsonify(result)

@courses_bp.route('/', methods=['POST'])
@jwt_required()
def add_course():
    data = request.get_json()
    c = Course(code=data['code'], name=data['name'], credits=data['credits'],
               faculty_id=data.get('facultyId'), department=data.get('department'),
               semester=data.get('semester'), max_students=data.get('maxStudents', 30))
    db.session.add(c)
    db.session.commit()
    return jsonify({'message': 'Course created', 'id': c.id}), 201

@courses_bp.route('/<int:id>', methods=['PUT'])
@jwt_required()
def update_course(id):
    c = Course.query.get_or_404(id)
    data = request.get_json()
    c.code = data.get('code', c.code)
    c.name = data.get('name', c.name)
    c.credits = data.get('credits', c.credits)
    c.faculty_id = data.get('facultyId', c.faculty_id)
    c.department = data.get('department', c.department)
    c.semester = data.get('semester', c.semester)
    c.max_students = data.get('maxStudents', c.max_students)
    db.session.commit()
    return jsonify({'message': 'Course updated'})

@courses_bp.route('/<int:id>', methods=['DELETE'])
@jwt_required()
def delete_course(id):
    c = Course.query.get_or_404(id)
    db.session.delete(c)
    db.session.commit()
    return jsonify({'message': 'Course deleted'})

@courses_bp.route('/<int:id>/enroll', methods=['POST'])
@jwt_required()
def enroll(id):
    data = request.get_json()
    e = Enrollment(student_id=data['studentId'], course_id=id)
    db.session.add(e)
    db.session.commit()
    return jsonify({'message': 'Enrolled'})

@courses_bp.route('/<int:id>/unenroll', methods=['POST'])
@jwt_required()
def unenroll(id):
    data = request.get_json()
    Enrollment.query.filter_by(student_id=data['studentId'], course_id=id).delete()
    db.session.commit()
    return jsonify({'message': 'Unenrolled'})