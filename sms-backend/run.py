from app import create_app, db
from app.models import User, Course, Enrollment, Attendance, Mark, Announcement
import bcrypt
from datetime import date

app = create_app()

def seed():
    if User.query.first():
        return  # already seeded

    def h(p): return bcrypt.hashpw(p.encode(), bcrypt.gensalt()).decode()

    admin   = User(name="Admin User",      email="admin@sms.edu",  password=h("admin123"),   role="admin")
    sarah   = User(name="Dr. Sarah Chen",  email="schen@sms.edu",  password=h("faculty123"), role="faculty", department="Computer Science")
    james   = User(name="Prof. James Rao", email="jrao@sms.edu",   password=h("faculty123"), role="faculty", department="Mathematics")
    alice   = User(name="Alice Johnson",   email="alice@sms.edu",  password=h("student123"), role="student", department="Computer Science", year=2, student_id="STU001")
    bob     = User(name="Bob Martinez",    email="bob@sms.edu",    password=h("student123"), role="student", department="Mathematics",       year=1, student_id="STU002")
    clara   = User(name="Clara Patel",     email="clara@sms.edu",  password=h("student123"), role="student", department="Computer Science", year=3, student_id="STU003")
    david   = User(name="David Kim",       email="david@sms.edu",  password=h("student123"), role="student", department="Physics",          year=2, student_id="STU004")
    eva     = User(name="Eva Williams",    email="eva@sms.edu",    password=h("student123"), role="student", department="Computer Science", year=1, student_id="STU005")

    db.session.add_all([admin, sarah, james, alice, bob, clara, david, eva])
    db.session.commit()

    c1 = Course(code="CS301",  name="Data Structures & Algorithms", credits=4, faculty_id=sarah.id,  department="Computer Science", semester="Fall 2025", max_students=40)
    c2 = Course(code="CS201",  name="Object-Oriented Programming",  credits=3, faculty_id=sarah.id,  department="Computer Science", semester="Fall 2025", max_students=35)
    c3 = Course(code="MTH301", name="Linear Algebra",               credits=3, faculty_id=james.id,  department="Mathematics",       semester="Fall 2025", max_students=30)
    c4 = Course(code="MTH401", name="Differential Equations",       credits=4, faculty_id=james.id,  department="Mathematics",       semester="Fall 2025", max_students=25)
    db.session.add_all([c1, c2, c3, c4])
    db.session.commit()

    enrollments = [
        Enrollment(student_id=alice.id, course_id=c1.id),
        Enrollment(student_id=alice.id, course_id=c3.id),
        Enrollment(student_id=bob.id,   course_id=c2.id),
        Enrollment(student_id=bob.id,   course_id=c3.id),
        Enrollment(student_id=clara.id, course_id=c1.id),
        Enrollment(student_id=clara.id, course_id=c2.id),
        Enrollment(student_id=clara.id, course_id=c4.id),
        Enrollment(student_id=david.id, course_id=c3.id),
        Enrollment(student_id=david.id, course_id=c4.id),
        Enrollment(student_id=eva.id,   course_id=c1.id),
        Enrollment(student_id=eva.id,   course_id=c3.id),
    ]
    db.session.add_all(enrollments)

    attendance = [
        Attendance(student_id=alice.id, course_id=c1.id, date=date(2025,9,2),  status="present"),
        Attendance(student_id=alice.id, course_id=c1.id, date=date(2025,9,4),  status="present"),
        Attendance(student_id=alice.id, course_id=c1.id, date=date(2025,9,9),  status="absent"),
        Attendance(student_id=clara.id, course_id=c1.id, date=date(2025,9,2),  status="present"),
        Attendance(student_id=clara.id, course_id=c1.id, date=date(2025,9,4),  status="late"),
        Attendance(student_id=eva.id,   course_id=c1.id, date=date(2025,9,2),  status="absent"),
        Attendance(student_id=eva.id,   course_id=c1.id, date=date(2025,9,4),  status="present"),
    ]
    db.session.add_all(attendance)

    marks = [
        Mark(student_id=alice.id, course_id=c1.id, exam_type="midterm",    score=82, max_score=100),
        Mark(student_id=alice.id, course_id=c1.id, exam_type="final",      score=88, max_score=100),
        Mark(student_id=alice.id, course_id=c1.id, exam_type="quiz",       score=18, max_score=20),
        Mark(student_id=clara.id, course_id=c1.id, exam_type="midterm",    score=91, max_score=100),
        Mark(student_id=clara.id, course_id=c1.id, exam_type="final",      score=95, max_score=100),
        Mark(student_id=eva.id,   course_id=c1.id, exam_type="midterm",    score=70, max_score=100),
        Mark(student_id=eva.id,   course_id=c1.id, exam_type="final",      score=74, max_score=100),
    ]
    db.session.add_all(marks)

    announcements = [
        Announcement(title="Midterm Exam Schedule Released", body="Midterm exams are scheduled for October 14-18.", author_id=admin.id, target="all", date=date(2025,9,15)),
        Announcement(title="DS&A Assignment 2 Due Friday",   body="Assignment 2 on graph traversal is due this Friday.", author_id=sarah.id, target="course", course_id=c1.id, date=date(2025,9,10)),
    ]
    db.session.add_all(announcements)
    db.session.commit()
    print("✅ Database seeded successfully!")

with app.app_context():
    db.create_all()
    seed()

if __name__ == '__main__':
    app.run(debug=True, port=5000)