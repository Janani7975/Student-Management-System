from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
from app import db
from app.models import Attendance

attendance_bp = Blueprint('attendance', __name__)

@attendance_bp.route('/', methods=['GET'])
@jwt_required()
def get_attendance():
    course_id  = request.args.get('courseId')
    student_id = request.args.get('studentId')
    query = Attendance.query
    if course_id:  query = query.filter_by(course_id=course_id)
    if student_id: query = query.filter_by(student_id=student_id)
    records = query.all()
    return jsonify([{
        'id': a.id, 'studentId': a.student_id, 'courseId': a.course_id,
        'date': str(a.date), 'status': a.status
    } for a in records])

@attendance_bp.route('/', methods=['POST'])
@jwt_required()
def mark_attendance():
    data = request.get_json()
    existing = Attendance.query.filter_by(
        student_id=data['studentId'], course_id=data['courseId'], date=data['date']
    ).first()
    if existing:
        existing.status = data['status']
    else:
        a = Attendance(student_id=data['studentId'], course_id=data['courseId'],
                       date=data['date'], status=data['status'])
        db.session.add(a)
    db.session.commit()
    return jsonify({'message': 'Attendance marked'})