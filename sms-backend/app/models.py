from . import db
from datetime import datetime

class User(db.Model):
    __tablename__ = 'users'
    id         = db.Column(db.Integer, primary_key=True)
    name       = db.Column(db.String(100), nullable=False)
    email      = db.Column(db.String(100), unique=True, nullable=False)
    password   = db.Column(db.String(255), nullable=False)
    role       = db.Column(db.Enum('admin','faculty','student'), nullable=False)
    student_id = db.Column(db.String(20), unique=True, nullable=True)
    department = db.Column(db.String(100), nullable=True)
    year       = db.Column(db.Integer, nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class Course(db.Model):
    __tablename__ = 'courses'
    id           = db.Column(db.Integer, primary_key=True)
    code         = db.Column(db.String(20), unique=True, nullable=False)
    name         = db.Column(db.String(200), nullable=False)
    credits      = db.Column(db.Integer, nullable=False)
    faculty_id   = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=True)
    department   = db.Column(db.String(100), nullable=True)
    semester     = db.Column(db.String(50), nullable=True)
    max_students = db.Column(db.Integer, default=30)

class Enrollment(db.Model):
    __tablename__ = 'enrollments'
    id         = db.Column(db.Integer, primary_key=True)
    student_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    course_id  = db.Column(db.Integer, db.ForeignKey('courses.id'), nullable=False)

class Attendance(db.Model):
    __tablename__ = 'attendance'
    id         = db.Column(db.Integer, primary_key=True)
    student_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    course_id  = db.Column(db.Integer, db.ForeignKey('courses.id'), nullable=False)
    date       = db.Column(db.Date, nullable=False)
    status     = db.Column(db.Enum('present','absent','late'), nullable=False)

class Mark(db.Model):
    __tablename__ = 'marks'
    id         = db.Column(db.Integer, primary_key=True)
    student_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    course_id  = db.Column(db.Integer, db.ForeignKey('courses.id'), nullable=False)
    exam_type  = db.Column(db.Enum('midterm','final','quiz','assignment'), nullable=False)
    score      = db.Column(db.Float, nullable=False)
    max_score  = db.Column(db.Float, nullable=False)

class Announcement(db.Model):
    __tablename__ = 'announcements'
    id        = db.Column(db.Integer, primary_key=True)
    title     = db.Column(db.String(200), nullable=False)
    body      = db.Column(db.Text, nullable=False)
    date      = db.Column(db.Date, default=datetime.utcnow)
    author_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    target    = db.Column(db.Enum('all','course'), default='all')
    course_id = db.Column(db.Integer, db.ForeignKey('courses.id'), nullable=True)