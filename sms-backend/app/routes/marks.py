from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
from app import db
from app.models import Mark

marks_bp = Blueprint('marks', __name__)

@marks_bp.route('/', methods=['GET'])
@jwt_required()
def get_marks():
    course_id  = request.args.get('courseId')
    student_id = request.args.get('studentId')
    query = Mark.query
    if course_id:  query = query.filter_by(course_id=course_id)
    if student_id: query = query.filter_by(student_id=student_id)
    return jsonify([{
        'id': m.id, 'studentId': m.student_id, 'courseId': m.course_id,
        'examType': m.exam_type, 'score': m.score, 'maxScore': m.max_score
    } for m in query.all()])

@marks_bp.route('/', methods=['POST'])
@jwt_required()
def add_mark():
    data = request.get_json()
    m = Mark(student_id=data['studentId'], course_id=data['courseId'],
             exam_type=data['examType'], score=data['score'], max_score=data['maxScore'])
    db.session.add(m)
    db.session.commit()
    return jsonify({'message': 'Mark added', 'id': m.id}), 201

@marks_bp.route('/<int:id>', methods=['PUT'])
@jwt_required()
def update_mark(id):
    m = Mark.query.get_or_404(id)
    data = request.get_json()
    m.score = data.get('score', m.score)
    m.max_score = data.get('maxScore', m.max_score)
    m.exam_type = data.get('examType', m.exam_type)
    db.session.commit()
    return jsonify({'message': 'Mark updated'})

@marks_bp.route('/<int:id>', methods=['DELETE'])
@jwt_required()
def delete_mark(id):
    m = Mark.query.get_or_404(id)
    db.session.delete(m)
    db.session.commit()
    return jsonify({'message': 'Mark deleted'})