from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import db
from app.models import Announcement
from datetime import date

announcements_bp = Blueprint('announcements', __name__)

@announcements_bp.route('/', methods=['GET'])
@jwt_required()
def get_announcements():
    announcements = Announcement.query.order_by(Announcement.date.desc()).all()
    return jsonify([{
        'id': a.id, 'title': a.title, 'body': a.body,
        'date': str(a.date), 'authorId': a.author_id,
        'target': a.target, 'courseId': a.course_id
    } for a in announcements])

@announcements_bp.route('/', methods=['POST'])
@jwt_required()
def add_announcement():
    data = request.get_json()
    identity = get_jwt_identity()
    a = Announcement(title=data['title'], body=data['body'],
                     author_id=identity['id'], target=data.get('target','all'),
                     course_id=data.get('courseId'), date=date.today())
    db.session.add(a)
    db.session.commit()
    return jsonify({'message': 'Announcement posted', 'id': a.id}), 201

@announcements_bp.route('/<int:id>', methods=['DELETE'])
@jwt_required()
def delete_announcement(id):
    a = Announcement.query.get_or_404(id)
    db.session.delete(a)
    db.session.commit()
    return jsonify({'message': 'Deleted'})