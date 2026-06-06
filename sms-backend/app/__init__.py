from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import JWTManager
from flask_cors import CORS
from config import Config

db = SQLAlchemy()
jwt = JWTManager()

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    db.init_app(app)
    jwt.init_app(app)
    CORS(app, resources={r"/api/*": {"origins": "http://localhost:5173"}})

    from .routes.auth          import auth_bp
    from .routes.students      import students_bp
    from .routes.faculty       import faculty_bp
    from .routes.courses       import courses_bp
    from .routes.attendance    import attendance_bp
    from .routes.marks         import marks_bp
    from .routes.announcements import announcements_bp

    app.register_blueprint(auth_bp,          url_prefix='/api/auth')
    app.register_blueprint(students_bp,      url_prefix='/api/students')
    app.register_blueprint(faculty_bp,       url_prefix='/api/faculty')
    app.register_blueprint(courses_bp,       url_prefix='/api/courses')
    app.register_blueprint(attendance_bp,    url_prefix='/api/attendance')
    app.register_blueprint(marks_bp,         url_prefix='/api/marks')
    app.register_blueprint(announcements_bp, url_prefix='/api/announcements')

    return app