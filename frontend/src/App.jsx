import { useState, useEffect, useRef } from "react";

// ─── SEED DATA ───────────────────────────────────────────────────────────────
const SEED = {
  users: [
    { id: "u1", name: "Admin User",       email: "admin@sms.edu",   password: "admin123",   role: "admin",   avatar: "AU" },
    { id: "u2", name: "Dr. Sarah Chen",   email: "schen@sms.edu",   password: "faculty123", role: "faculty", avatar: "SC", department: "Computer Science", courses: ["c1","c2"] },
    { id: "u3", name: "Prof. James Rao",  email: "jrao@sms.edu",    password: "faculty123", role: "faculty", avatar: "JR", department: "Mathematics",       courses: ["c3","c4"] },
    { id: "u4", name: "Alice Johnson",    email: "alice@sms.edu",   password: "student123", role: "student", avatar: "AJ", studentId: "STU001", department: "Computer Science", year: 2, courses: ["c1","c3"] },
    { id: "u5", name: "Bob Martinez",     email: "bob@sms.edu",     password: "student123", role: "student", avatar: "BM", studentId: "STU002", department: "Mathematics",       year: 1, courses: ["c2","c3"] },
    { id: "u6", name: "Clara Patel",      email: "clara@sms.edu",   password: "student123", role: "student", avatar: "CP", studentId: "STU003", department: "Computer Science", year: 3, courses: ["c1","c2","c4"] },
    { id: "u7", name: "David Kim",        email: "david@sms.edu",   password: "student123", role: "student", avatar: "DK", studentId: "STU004", department: "Physics",          year: 2, courses: ["c3","c4"] },
    { id: "u8", name: "Eva Williams",     email: "eva@sms.edu",     password: "student123", role: "student", avatar: "EW", studentId: "STU005", department: "Computer Science", year: 1, courses: ["c1","c3"] },
  ],
  courses: [
    { id: "c1", code: "CS301", name: "Data Structures & Algorithms", credits: 4, facultyId: "u2", department: "Computer Science", semester: "Fall 2025", maxStudents: 40 },
    { id: "c2", code: "CS201", name: "Object-Oriented Programming",  credits: 3, facultyId: "u2", department: "Computer Science", semester: "Fall 2025", maxStudents: 35 },
    { id: "c3", code: "MTH301", name: "Linear Algebra",              credits: 3, facultyId: "u3", department: "Mathematics",       semester: "Fall 2025", maxStudents: 30 },
    { id: "c4", code: "MTH401", name: "Differential Equations",      credits: 4, facultyId: "u3", department: "Mathematics",       semester: "Fall 2025", maxStudents: 25 },
  ],
  attendance: [
    // courseId, studentId, date, status: present|absent|late
    { id: "a1",  courseId: "c1", studentId: "u4", date: "2025-09-02", status: "present" },
    { id: "a2",  courseId: "c1", studentId: "u4", date: "2025-09-04", status: "present" },
    { id: "a3",  courseId: "c1", studentId: "u4", date: "2025-09-09", status: "absent"  },
    { id: "a4",  courseId: "c1", studentId: "u4", date: "2025-09-11", status: "present" },
    { id: "a5",  courseId: "c1", studentId: "u6", date: "2025-09-02", status: "present" },
    { id: "a6",  courseId: "c1", studentId: "u6", date: "2025-09-04", status: "late"    },
    { id: "a7",  courseId: "c1", studentId: "u6", date: "2025-09-09", status: "present" },
    { id: "a8",  courseId: "c1", studentId: "u6", date: "2025-09-11", status: "present" },
    { id: "a9",  courseId: "c1", studentId: "u8", date: "2025-09-02", status: "absent"  },
    { id: "a10", courseId: "c1", studentId: "u8", date: "2025-09-04", status: "present" },
    { id: "a11", courseId: "c1", studentId: "u8", date: "2025-09-09", status: "present" },
    { id: "a12", courseId: "c1", studentId: "u8", date: "2025-09-11", status: "late"    },
    { id: "a13", courseId: "c3", studentId: "u4", date: "2025-09-03", status: "present" },
    { id: "a14", courseId: "c3", studentId: "u4", date: "2025-09-05", status: "present" },
    { id: "a15", courseId: "c3", studentId: "u5", date: "2025-09-03", status: "absent"  },
    { id: "a16", courseId: "c3", studentId: "u5", date: "2025-09-05", status: "present" },
    { id: "a17", courseId: "c3", studentId: "u7", date: "2025-09-03", status: "present" },
    { id: "a18", courseId: "c3", studentId: "u7", date: "2025-09-05", status: "present" },
    { id: "a19", courseId: "c3", studentId: "u8", date: "2025-09-03", status: "late"    },
    { id: "a20", courseId: "c3", studentId: "u8", date: "2025-09-05", status: "present" },
  ],
  marks: [
    // courseId, studentId, examType: midterm|final|quiz|assignment, score, maxScore
    { id: "m1",  courseId: "c1", studentId: "u4", examType: "midterm",    score: 82, maxScore: 100 },
    { id: "m2",  courseId: "c1", studentId: "u4", examType: "final",      score: 88, maxScore: 100 },
    { id: "m3",  courseId: "c1", studentId: "u4", examType: "quiz",       score: 18, maxScore: 20  },
    { id: "m4",  courseId: "c1", studentId: "u4", examType: "assignment", score: 47, maxScore: 50  },
    { id: "m5",  courseId: "c1", studentId: "u6", examType: "midterm",    score: 91, maxScore: 100 },
    { id: "m6",  courseId: "c1", studentId: "u6", examType: "final",      score: 95, maxScore: 100 },
    { id: "m7",  courseId: "c1", studentId: "u6", examType: "quiz",       score: 19, maxScore: 20  },
    { id: "m8",  courseId: "c1", studentId: "u6", examType: "assignment", score: 50, maxScore: 50  },
    { id: "m9",  courseId: "c1", studentId: "u8", examType: "midterm",    score: 70, maxScore: 100 },
    { id: "m10", courseId: "c1", studentId: "u8", examType: "final",      score: 74, maxScore: 100 },
    { id: "m11", courseId: "c1", studentId: "u8", examType: "quiz",       score: 15, maxScore: 20  },
    { id: "m12", courseId: "c1", studentId: "u8", examType: "assignment", score: 42, maxScore: 50  },
    { id: "m13", courseId: "c3", studentId: "u4", examType: "midterm",    score: 78, maxScore: 100 },
    { id: "m14", courseId: "c3", studentId: "u4", examType: "final",      score: 84, maxScore: 100 },
    { id: "m15", courseId: "c3", studentId: "u5", examType: "midterm",    score: 65, maxScore: 100 },
    { id: "m16", courseId: "c3", studentId: "u5", examType: "final",      score: 71, maxScore: 100 },
    { id: "m17", courseId: "c3", studentId: "u7", examType: "midterm",    score: 88, maxScore: 100 },
    { id: "m18", courseId: "c3", studentId: "u7", examType: "final",      score: 90, maxScore: 100 },
    { id: "m19", courseId: "c3", studentId: "u8", examType: "midterm",    score: 73, maxScore: 100 },
    { id: "m20", courseId: "c3", studentId: "u8", examType: "final",      score: 77, maxScore: 100 },
  ],
  announcements: [
    { id: "n1", title: "Midterm Exam Schedule Released", body: "Midterm exams are scheduled for October 14–18. Please check your course pages.", date: "2025-09-15", authorId: "u1", target: "all" },
    { id: "n2", title: "DS&A Assignment 2 Due Friday",  body: "Assignment 2 on graph traversal is due this Friday at 11:59 PM.", date: "2025-09-10", authorId: "u2", target: "course", courseId: "c1" },
    { id: "n3", title: "Linear Algebra Quiz Next Week",  body: "Quiz covering chapters 3–5 will be held next Monday.", date: "2025-09-12", authorId: "u3", target: "course", courseId: "c3" },
  ],
};

// ─── HELPERS ─────────────────────────────────────────────────────────────────
function calcGrade(pct) {
  if (pct >= 90) return { letter: "A+", color: "#22c55e" };
  if (pct >= 85) return { letter: "A",  color: "#4ade80" };
  if (pct >= 80) return { letter: "B+", color: "#86efac" };
  if (pct >= 75) return { letter: "B",  color: "#fbbf24" };
  if (pct >= 70) return { letter: "C+", color: "#fb923c" };
  if (pct >= 65) return { letter: "C",  color: "#f97316" };
  return              { letter: "F",  color: "#ef4444" };
}
function uid() { return "x" + Math.random().toString(36).slice(2, 10); }
function today() { return new Date().toISOString().slice(0,10); }

// ─── STYLES ──────────────────────────────────────────────────────────────────
const G = {
  bg:     "#0b0f19",
  panel:  "#111827",
  card:   "#1a2235",
  border: "#1f2d45",
  accent: "#3b82f6",
  accent2:"#818cf8",
  green:  "#22c55e",
  red:    "#ef4444",
  yellow: "#f59e0b",
  text:   "#e2e8f0",
  muted:  "#64748b",
  font:   "'DM Sans', 'Segoe UI', sans-serif",
};

const css = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;600;700&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
body{background:${G.bg};color:${G.text};font-family:${G.font};min-height:100vh}
::-webkit-scrollbar{width:6px;height:6px}
::-webkit-scrollbar-track{background:${G.panel}}
::-webkit-scrollbar-thumb{background:${G.border};border-radius:3px}
.fade-in{animation:fadeIn .35s ease}
@keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.slide-in{animation:slideIn .25s ease}
@keyframes slideIn{from{opacity:0;transform:translateX(-12px)}to{opacity:1;transform:none}}
input,select,textarea{background:${G.bg};border:1.5px solid ${G.border};color:${G.text};border-radius:8px;padding:9px 12px;font-family:${G.font};font-size:14px;outline:none;transition:border .2s}
input:focus,select:focus,textarea:focus{border-color:${G.accent}}
button{cursor:pointer;font-family:${G.font};transition:all .15s}
.badge{display:inline-block;padding:2px 10px;border-radius:20px;font-size:12px;font-weight:600;letter-spacing:.03em}
.toast{position:fixed;bottom:24px;right:24px;background:${G.panel};border:1.5px solid ${G.accent};color:${G.text};padding:12px 20px;border-radius:12px;font-size:14px;z-index:9999;animation:fadeIn .3s ease}
table{width:100%;border-collapse:collapse}
th,td{padding:10px 14px;text-align:left;font-size:13.5px;border-bottom:1px solid ${G.border}}
th{color:${G.muted};font-weight:600;font-size:12px;letter-spacing:.07em;text-transform:uppercase;background:${G.panel}}
tr:hover td{background:#ffffff08}
.modal-overlay{position:fixed;inset:0;background:#00000088;backdrop-filter:blur(4px);z-index:1000;display:flex;align-items:center;justify-content:center}
.modal{background:${G.card};border:1.5px solid ${G.border};border-radius:16px;padding:28px;min-width:400px;max-width:560px;width:100%;animation:fadeIn .2s ease;max-height:90vh;overflow-y:auto}
`;

// ─── ATOMS ───────────────────────────────────────────────────────────────────
function Btn({ children, onClick, variant="primary", size="md", style={}, disabled=false }) {
  const base = {
    border:"none", borderRadius:"8px", fontWeight:600, cursor: disabled?"not-allowed":"pointer",
    fontSize: size==="sm"?"12px":"14px", padding: size==="sm"?"6px 14px":"9px 20px",
    opacity: disabled ? .5 : 1,
  };
  const variants = {
    primary:  { background: G.accent,  color:"#fff" },
    success:  { background: G.green,   color:"#fff" },
    danger:   { background: G.red,     color:"#fff" },
    ghost:    { background:"transparent", color: G.muted, border:`1px solid ${G.border}` },
    outline:  { background:"transparent", color: G.accent, border:`1.5px solid ${G.accent}` },
  };
  return <button style={{...base,...variants[variant],...style}} onClick={disabled?undefined:onClick}>{children}</button>;
}

function Card({ children, style={} }) {
  return <div style={{ background:G.card, border:`1px solid ${G.border}`, borderRadius:14, padding:20, ...style }}>{children}</div>;
}

function Badge({ label, color="#3b82f6", bg }) {
  return <span className="badge" style={{ background: bg||color+"22", color }}>{label}</span>;
}

function StatCard({ label, value, sub, color=G.accent, icon }) {
  return (
    <Card style={{ flex:1, minWidth:150 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
        <div>
          <div style={{ color:G.muted, fontSize:12, fontWeight:600, textTransform:"uppercase", letterSpacing:".06em", marginBottom:8 }}>{label}</div>
          <div style={{ fontSize:32, fontWeight:700, color, lineHeight:1 }}>{value}</div>
          {sub && <div style={{ color:G.muted, fontSize:12, marginTop:6 }}>{sub}</div>}
        </div>
        {icon && <div style={{ fontSize:28, opacity:.6 }}>{icon}</div>}
      </div>
    </Card>
  );
}

function Modal({ title, children, onClose }) {
  return (
    <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal">
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
          <h3 style={{ fontSize:18, fontWeight:700 }}>{title}</h3>
          <button onClick={onClose} style={{ background:"none",border:"none",color:G.muted,fontSize:22,cursor:"pointer" }}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function Toast({ message, onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 2800); return ()=>clearTimeout(t); }, []);
  return <div className="toast">✓ {message}</div>;
}

function Avatar({ initials, size=36, color=G.accent }) {
  return (
    <div style={{ width:size, height:size, borderRadius:"50%", background:color+"33", border:`2px solid ${color}66`,
      display:"flex", alignItems:"center", justifyContent:"center", fontSize:size*.32, fontWeight:700, color, flexShrink:0 }}>
      {initials}
    </div>
  );
}

// ─── LOGIN ────────────────────────────────────────────────────────────────────
function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("");
  const [pass,  setPass]  = useState("");
  const [err,   setErr]   = useState("");
  const [role,  setRole]  = useState("admin");

  const demos = {
    admin:   { email:"admin@sms.edu",   password:"admin123"   },
    faculty: { email:"schen@sms.edu",   password:"faculty123" },
    student: { email:"alice@sms.edu",   password:"student123" },
  };

  function handleLogin() {
    const user = SEED.users.find(u => u.email===email && u.password===pass);
    if (!user) { setErr("Invalid credentials. Try a demo account below."); return; }
    onLogin(user);
  }

  return (
    <div style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center",
      background:`radial-gradient(ellipse at 30% 20%, #1e3a5f44 0%, transparent 60%), radial-gradient(ellipse at 70% 80%, #3730a322 0%, transparent 60%), ${G.bg}` }}>
      <div style={{ width:420 }} className="fade-in">
        {/* Logo */}
        <div style={{ textAlign:"center", marginBottom:36 }}>
          <div style={{ width:60, height:60, borderRadius:16, background:`linear-gradient(135deg,${G.accent},${G.accent2})`,
            display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, margin:"0 auto 14px" }}>🎓</div>
          <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:26, fontWeight:700, letterSpacing:"-.02em" }}>
            EduPortal <span style={{ color:G.accent }}>SMS</span>
          </div>
          <div style={{ color:G.muted, fontSize:14, marginTop:4 }}>Student Management System</div>
        </div>
        <Card style={{ padding:28 }}>
          <div style={{ marginBottom:16 }}>
            <div style={{ color:G.muted, fontSize:12, fontWeight:600, marginBottom:6, textTransform:"uppercase" }}>Email</div>
            <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="your@email.edu" style={{ width:"100%" }} />
          </div>
          <div style={{ marginBottom:20 }}>
            <div style={{ color:G.muted, fontSize:12, fontWeight:600, marginBottom:6, textTransform:"uppercase" }}>Password</div>
            <input value={pass} onChange={e=>setPass(e.target.value)} type="password" placeholder="••••••••" style={{ width:"100%" }}
              onKeyDown={e=>e.key==="Enter"&&handleLogin()} />
          </div>
          {err && <div style={{ color:G.red, fontSize:13, marginBottom:14 }}>{err}</div>}
          <Btn onClick={handleLogin} style={{ width:"100%" }}>Sign In →</Btn>

          <div style={{ marginTop:24, borderTop:`1px solid ${G.border}`, paddingTop:20 }}>
            <div style={{ color:G.muted, fontSize:12, marginBottom:10, textAlign:"center" }}>QUICK DEMO LOGIN</div>
            <div style={{ display:"flex", gap:8 }}>
              {["admin","faculty","student"].map(r=>(
                <button key={r} onClick={()=>{ setEmail(demos[r].email); setPass(demos[r].password); setErr(""); setRole(r); }}
                  style={{ flex:1, padding:"7px 0", borderRadius:8, border:`1.5px solid ${role===r?G.accent:G.border}`,
                    background: role===r ? G.accent+"22":"transparent", color: role===r?G.accent:G.muted,
                    fontSize:12, fontWeight:600, cursor:"pointer", textTransform:"capitalize" }}>
                  {r}
                </button>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

// ─── SIDEBAR ─────────────────────────────────────────────────────────────────
const NAV = {
  admin:   [
    { id:"dashboard",    label:"Dashboard",    icon:"⊞" },
    { id:"students",     label:"Students",     icon:"👤" },
    { id:"faculty",      label:"Faculty",      icon:"🧑‍🏫" },
    { id:"courses",      label:"Courses",      icon:"📚" },
    { id:"attendance",   label:"Attendance",   icon:"📋" },
    { id:"marks",        label:"Marks",        icon:"📊" },
    { id:"announcements",label:"Notices",      icon:"📣" },
  ],
  faculty: [
    { id:"dashboard",    label:"Dashboard",    icon:"⊞" },
    { id:"courses",      label:"My Courses",   icon:"📚" },
    { id:"attendance",   label:"Attendance",   icon:"📋" },
    { id:"marks",        label:"Marks",        icon:"📊" },
    { id:"students",     label:"Students",     icon:"👤" },
    { id:"announcements",label:"Notices",      icon:"📣" },
  ],
  student: [
    { id:"dashboard",    label:"Dashboard",    icon:"⊞" },
    { id:"courses",      label:"My Courses",   icon:"📚" },
    { id:"attendance",   label:"Attendance",   icon:"📋" },
    { id:"marks",        label:"My Marks",     icon:"📊" },
    { id:"announcements",label:"Notices",      icon:"📣" },
  ],
};

function Sidebar({ user, active, setActive, onLogout }) {
  const nav = NAV[user.role] || [];
  return (
    <div style={{ width:230, background:G.panel, borderRight:`1px solid ${G.border}`,
      display:"flex", flexDirection:"column", height:"100vh", flexShrink:0, position:"sticky", top:0 }}>
      <div style={{ padding:"22px 20px 18px", borderBottom:`1px solid ${G.border}` }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:34, height:34, borderRadius:10, background:`linear-gradient(135deg,${G.accent},${G.accent2})`,
            display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>🎓</div>
          <div>
            <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:700, fontSize:15, letterSpacing:"-.01em" }}>EduPortal</div>
            <div style={{ color:G.muted, fontSize:10, textTransform:"uppercase", letterSpacing:".06em" }}>SMS</div>
          </div>
        </div>
      </div>

      <nav style={{ flex:1, padding:"14px 10px", overflow:"auto" }}>
        {nav.map(item => {
          const isActive = active===item.id;
          return (
            <button key={item.id} onClick={()=>setActive(item.id)} style={{
              width:"100%", display:"flex", alignItems:"center", gap:10, padding:"9px 12px",
              borderRadius:9, border:"none", marginBottom:3, cursor:"pointer",
              background: isActive ? G.accent+"22" : "transparent",
              color: isActive ? G.accent : G.muted, fontWeight: isActive ? 600 : 400,
              fontSize:14, transition:"all .15s",
            }}>
              <span style={{ fontSize:16 }}>{item.icon}</span>
              {item.label}
            </button>
          );
        })}
      </nav>

      <div style={{ padding:"14px 12px", borderTop:`1px solid ${G.border}` }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12 }}>
          <Avatar initials={user.avatar} size={34} />
          <div style={{ overflow:"hidden" }}>
            <div style={{ fontSize:13, fontWeight:600, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{user.name}</div>
            <div style={{ fontSize:11, color:G.muted, textTransform:"capitalize" }}>{user.role}</div>
          </div>
        </div>
        <Btn onClick={onLogout} variant="ghost" size="sm" style={{ width:"100%" }}>Sign Out</Btn>
      </div>
    </div>
  );
}

// ─── DASHBOARD ───────────────────────────────────────────────────────────────
function Dashboard({ user, data }) {
  const students = data.users.filter(u=>u.role==="student");
  const faculty  = data.users.filter(u=>u.role==="faculty");

  // Per-role stats
  if (user.role==="admin") {
    const totalEnrollments = students.reduce((s,st)=>s+(st.courses?.length||0),0);
    const avgAttPct = (() => {
      let p=0,t=0;
      data.attendance.forEach(a=>{ t++; if(a.status==="present"||a.status==="late") p++; });
      return t ? Math.round(p/t*100) : 0;
    })();
    return (
      <div className="fade-in">
        <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:22, fontWeight:700, marginBottom:20 }}>Admin Dashboard</h2>
        <div style={{ display:"flex", gap:16, marginBottom:24, flexWrap:"wrap" }}>
          <StatCard label="Total Students" value={students.length} color={G.accent}  icon="👤" />
          <StatCard label="Faculty"        value={faculty.length}  color={G.accent2} icon="🧑‍🏫" />
          <StatCard label="Courses"        value={data.courses.length} color={G.green} icon="📚" />
          <StatCard label="Avg Attendance" value={avgAttPct+"%"}   color={G.yellow}  icon="📋" />
          <StatCard label="Enrollments"    value={totalEnrollments} color="#e879f9"  icon="🎓" />
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
          <RecentStudents users={students} />
          <RecentAnnouncements data={data} user={user} />
        </div>
      </div>
    );
  }

  if (user.role==="faculty") {
    const myCourses = data.courses.filter(c=>c.facultyId===user.id);
    const myStudentIds = new Set(myCourses.flatMap(c=> data.users.filter(u=>u.role==="student"&&u.courses?.includes(c.id)).map(u=>u.id)));
    return (
      <div className="fade-in">
        <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:22, fontWeight:700, marginBottom:20 }}>Welcome, {user.name}</h2>
        <div style={{ display:"flex", gap:16, marginBottom:24, flexWrap:"wrap" }}>
          <StatCard label="My Courses"  value={myCourses.length}      color={G.accent}  icon="📚" />
          <StatCard label="My Students" value={myStudentIds.size}     color={G.green}   icon="👤" />
          <StatCard label="Dept" value={user.department} color={G.accent2} icon="🏛️" />
        </div>
        <RecentAnnouncements data={data} user={user} />
      </div>
    );
  }

  // student
  const myCourses = data.courses.filter(c=>user.courses?.includes(c.id));
  const myMarks = data.marks.filter(m=>m.studentId===user.id);
  const myAtt   = data.attendance.filter(a=>a.studentId===user.id);
  const attPct  = myAtt.length ? Math.round(myAtt.filter(a=>a.status!=="absent").length/myAtt.length*100) : 0;
  const totalScore = myMarks.reduce((s,m)=>s+m.score,0);
  const totalMax   = myMarks.reduce((s,m)=>s+m.maxScore,0);
  const gpa = totalMax ? (totalScore/totalMax*4).toFixed(2) : "N/A";
  return (
    <div className="fade-in">
      <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:22, fontWeight:700, marginBottom:20 }}>
        Hello, {user.name.split(" ")[0]} 👋
      </h2>
      <div style={{ display:"flex", gap:16, marginBottom:24, flexWrap:"wrap" }}>
        <StatCard label="Enrolled Courses" value={myCourses.length} color={G.accent}  icon="📚" />
        <StatCard label="Attendance"       value={attPct+"%"}       color={attPct<75?G.red:G.green} icon="📋" />
        <StatCard label="GPA (Est.)"       value={gpa}              color={G.accent2} icon="🏅" />
        <StatCard label="Year"             value={`Year ${user.year||1}`} color={G.yellow} icon="🎓" />
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
        <Card>
          <div style={{ fontWeight:700, marginBottom:14, fontSize:15 }}>📚 My Courses</div>
          {myCourses.map(c=>(
            <div key={c.id} style={{ padding:"10px 0", borderBottom:`1px solid ${G.border}`, display:"flex", justifyContent:"space-between" }}>
              <div>
                <div style={{ fontWeight:600, fontSize:14 }}>{c.name}</div>
                <div style={{ color:G.muted, fontSize:12 }}>{c.code} · {c.credits} Credits</div>
              </div>
              <Badge label={c.semester} color={G.accent} />
            </div>
          ))}
        </Card>
        <RecentAnnouncements data={data} user={user} />
      </div>
    </div>
  );
}

function RecentStudents({ users }) {
  return (
    <Card>
      <div style={{ fontWeight:700, marginBottom:14, fontSize:15 }}>👤 Recent Students</div>
      {users.slice(0,5).map(u=>(
        <div key={u.id} style={{ display:"flex", alignItems:"center", gap:12, padding:"8px 0", borderBottom:`1px solid ${G.border}` }}>
          <Avatar initials={u.avatar} size={30} />
          <div>
            <div style={{ fontWeight:600, fontSize:13 }}>{u.name}</div>
            <div style={{ color:G.muted, fontSize:12 }}>{u.studentId} · {u.department}</div>
          </div>
          <Badge label={`Yr ${u.year}`} color={G.accent2} style={{ marginLeft:"auto" }} />
        </div>
      ))}
    </Card>
  );
}

function RecentAnnouncements({ data, user }) {
  const ann = data.announcements
    .filter(a => a.target==="all" || (user.courses||[]).includes(a.courseId) || user.role==="admin" || user.role==="faculty")
    .slice(0,4);
  return (
    <Card>
      <div style={{ fontWeight:700, marginBottom:14, fontSize:15 }}>📣 Notices</div>
      {ann.map(a=>(
        <div key={a.id} style={{ padding:"10px 0", borderBottom:`1px solid ${G.border}` }}>
          <div style={{ fontWeight:600, fontSize:13, marginBottom:3 }}>{a.title}</div>
          <div style={{ color:G.muted, fontSize:12, marginBottom:4, lineClamp:2 }}>{a.body}</div>
          <div style={{ color:G.muted, fontSize:11 }}>{a.date}</div>
        </div>
      ))}
    </Card>
  );
}

// ─── STUDENTS MODULE ─────────────────────────────────────────────────────────
function StudentsModule({ user, data, setData, toast }) {
  const [search, setSearch] = useState("");
  const [modal,  setModal]  = useState(null); // null|"add"|{...student}
  const [form,   setForm]   = useState({});
  const [filter, setFilter] = useState("all");

  const students = data.users.filter(u=>u.role==="student");
  const filtered = students.filter(s=>{
    const q = search.toLowerCase();
    const matchQ = s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q) || (s.studentId||"").toLowerCase().includes(q);
    const matchF = filter==="all" || s.department===filter;
    return matchQ && matchF;
  });
  const depts = [...new Set(students.map(s=>s.department))];

  function openAdd() { setForm({ name:"", email:"", password:"student123", department:"Computer Science", year:1, studentId:"STU00"+(students.length+1) }); setModal("add"); }
  function openEdit(s) { setForm({...s}); setModal(s); }

  function save() {
    if (!form.name||!form.email) return;
    if (modal==="add") {
      const nu = { ...form, id: uid(), role:"student", avatar: (form.name.split(" ").map(w=>w[0]).join("").slice(0,2)).toUpperCase(), courses:[] };
      setData(d=>({ ...d, users:[...d.users, nu] }));
      toast("Student added successfully");
    } else {
      setData(d=>({ ...d, users: d.users.map(u=>u.id===form.id?{...u,...form}:u) }));
      toast("Student updated");
    }
    setModal(null);
  }

  function remove(id) {
    setData(d=>({ ...d, users: d.users.filter(u=>u.id!==id) }));
    toast("Student removed");
  }

  const canEdit = user.role==="admin";

  return (
    <div className="fade-in">
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:22, fontWeight:700 }}>Students</h2>
        {canEdit && <Btn onClick={openAdd}>+ Add Student</Btn>}
      </div>
      <div style={{ display:"flex", gap:10, marginBottom:18, flexWrap:"wrap" }}>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search name, ID, email…" style={{ flex:1, minWidth:200 }} />
        <select value={filter} onChange={e=>setFilter(e.target.value)}>
          <option value="all">All Departments</option>
          {depts.map(d=><option key={d} value={d}>{d}</option>)}
        </select>
      </div>
      <Card style={{ padding:0, overflow:"hidden" }}>
        <table>
          <thead><tr>
            <th>Student</th><th>ID</th><th>Department</th><th>Year</th><th>Courses</th><th>Email</th>
            {canEdit&&<th>Actions</th>}
          </tr></thead>
          <tbody>
            {filtered.map(s=>(
              <tr key={s.id}>
                <td><div style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <Avatar initials={s.avatar} size={30} /><span style={{ fontWeight:600 }}>{s.name}</span>
                </div></td>
                <td><code style={{ color:G.accent, fontSize:12 }}>{s.studentId}</code></td>
                <td>{s.department}</td>
                <td><Badge label={`Year ${s.year}`} color={G.accent2} /></td>
                <td><Badge label={`${s.courses?.length||0} courses`} color={G.green} /></td>
                <td style={{ color:G.muted, fontSize:13 }}>{s.email}</td>
                {canEdit&&<td style={{ display:"flex", gap:6 }}>
                  <Btn size="sm" variant="outline" onClick={()=>openEdit(s)}>Edit</Btn>
                  <Btn size="sm" variant="danger" onClick={()=>remove(s.id)}>Del</Btn>
                </td>}
              </tr>
            ))}
            {filtered.length===0 && <tr><td colSpan={7} style={{ textAlign:"center", color:G.muted, padding:32 }}>No students found</td></tr>}
          </tbody>
        </table>
      </Card>

      {modal && (
        <Modal title={modal==="add"?"Add Student":"Edit Student"} onClose={()=>setModal(null)}>
          {[
            ["Full Name","name","text"],["Email","email","email"],
            ["Password","password","password"],["Student ID","studentId","text"],
            ["Department","department","text"],
          ].map(([lbl,key,type])=>(
            <div key={key} style={{ marginBottom:14 }}>
              <div style={{ color:G.muted, fontSize:12, fontWeight:600, marginBottom:5, textTransform:"uppercase" }}>{lbl}</div>
              <input type={type} value={form[key]||""} onChange={e=>setForm(f=>({...f,[key]:e.target.value}))} style={{ width:"100%" }} />
            </div>
          ))}
          <div style={{ marginBottom:20 }}>
            <div style={{ color:G.muted, fontSize:12, fontWeight:600, marginBottom:5, textTransform:"uppercase" }}>Year</div>
            <select value={form.year||1} onChange={e=>setForm(f=>({...f,year:+e.target.value}))} style={{ width:"100%" }}>
              {[1,2,3,4].map(y=><option key={y} value={y}>Year {y}</option>)}
            </select>
          </div>
          <div style={{ display:"flex", gap:10, justifyContent:"flex-end" }}>
            <Btn variant="ghost" onClick={()=>setModal(null)}>Cancel</Btn>
            <Btn onClick={save}>Save</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ─── FACULTY MODULE ───────────────────────────────────────────────────────────
function FacultyModule({ user, data, setData, toast }) {
  const [modal, setModal] = useState(null);
  const [form,  setForm]  = useState({});
  const faculty = data.users.filter(u=>u.role==="faculty");
  const canEdit = user.role==="admin";

  function openAdd() { setForm({ name:"", email:"", password:"faculty123", department:"", courses:[] }); setModal("add"); }
  function openEdit(f) { setForm({...f}); setModal(f); }

  function save() {
    if (!form.name||!form.email) return;
    if (modal==="add") {
      const nf = { ...form, id:uid(), role:"faculty", avatar:(form.name.split(" ").map(w=>w[0]).join("").slice(0,2)).toUpperCase(), courses:[] };
      setData(d=>({...d, users:[...d.users, nf]}));
      toast("Faculty added");
    } else {
      setData(d=>({...d, users:d.users.map(u=>u.id===form.id?{...u,...form}:u)}));
      toast("Faculty updated");
    }
    setModal(null);
  }

  function remove(id) { setData(d=>({...d,users:d.users.filter(u=>u.id!==id)})); toast("Faculty removed"); }

  return (
    <div className="fade-in">
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:22, fontWeight:700 }}>Faculty</h2>
        {canEdit && <Btn onClick={openAdd}>+ Add Faculty</Btn>}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:16 }}>
        {faculty.map(f=>{
          const myCourses = data.courses.filter(c=>c.facultyId===f.id);
          return (
            <Card key={f.id}>
              <div style={{ display:"flex", gap:14, alignItems:"center", marginBottom:14 }}>
                <Avatar initials={f.avatar} size={44} color={G.accent2} />
                <div>
                  <div style={{ fontWeight:700, fontSize:15 }}>{f.name}</div>
                  <div style={{ color:G.muted, fontSize:12 }}>{f.department}</div>
                  <div style={{ color:G.muted, fontSize:12 }}>{f.email}</div>
                </div>
              </div>
              <div style={{ marginBottom:12 }}>
                <div style={{ color:G.muted, fontSize:12, fontWeight:600, marginBottom:6, textTransform:"uppercase" }}>Courses</div>
                {myCourses.map(c=>(
                  <div key={c.id} style={{ fontSize:13, padding:"4px 0", borderBottom:`1px solid ${G.border}` }}>
                    <span style={{ color:G.accent, fontWeight:600 }}>{c.code}</span> · {c.name}
                  </div>
                ))}
                {myCourses.length===0 && <div style={{ color:G.muted, fontSize:13 }}>No courses assigned</div>}
              </div>
              {canEdit && <div style={{ display:"flex", gap:8 }}>
                <Btn size="sm" variant="outline" onClick={()=>openEdit(f)}>Edit</Btn>
                <Btn size="sm" variant="danger"  onClick={()=>remove(f.id)}>Remove</Btn>
              </div>}
            </Card>
          );
        })}
      </div>

      {modal && (
        <Modal title={modal==="add"?"Add Faculty":"Edit Faculty"} onClose={()=>setModal(null)}>
          {[["Full Name","name","text"],["Email","email","email"],["Password","password","password"],["Department","department","text"]].map(([l,k,t])=>(
            <div key={k} style={{ marginBottom:14 }}>
              <div style={{ color:G.muted, fontSize:12, fontWeight:600, marginBottom:5, textTransform:"uppercase" }}>{l}</div>
              <input type={t} value={form[k]||""} onChange={e=>setForm(f=>({...f,[k]:e.target.value}))} style={{ width:"100%" }} />
            </div>
          ))}
          <div style={{ display:"flex", gap:10, justifyContent:"flex-end" }}>
            <Btn variant="ghost" onClick={()=>setModal(null)}>Cancel</Btn>
            <Btn onClick={save}>Save</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ─── COURSES MODULE ───────────────────────────────────────────────────────────
function CoursesModule({ user, data, setData, toast }) {
  const [modal,  setModal]  = useState(null);
  const [form,   setForm]   = useState({});
  const [selCourse, setSelCourse] = useState(null);

  const courses = user.role==="faculty"
    ? data.courses.filter(c=>c.facultyId===user.id)
    : user.role==="student"
    ? data.courses.filter(c=>user.courses?.includes(c.id))
    : data.courses;

  function openAdd() { setForm({ code:"", name:"", credits:3, facultyId:"", department:"", semester:"Fall 2025", maxStudents:30 }); setModal("add"); }
  function openEdit(c) { setForm({...c}); setModal(c); }

  function save() {
    if (!form.code||!form.name) return;
    if (modal==="add") {
      setData(d=>({...d, courses:[...d.courses,{...form,id:uid()}]}));
      toast("Course created");
    } else {
      setData(d=>({...d, courses:d.courses.map(c=>c.id===form.id?{...c,...form}:c)}));
      toast("Course updated");
    }
    setModal(null);
  }

  function remove(id) { setData(d=>({...d,courses:d.courses.filter(c=>c.id!==id)})); toast("Course removed"); }

  function enrollStudent(courseId, studentId) {
    setData(d=>({...d, users:d.users.map(u=>u.id===studentId?{...u,courses:[...new Set([...(u.courses||[]),courseId])]}:u)}));
    toast("Student enrolled");
  }
  function unenroll(courseId, studentId) {
    setData(d=>({...d, users:d.users.map(u=>u.id===studentId?{...u,courses:(u.courses||[]).filter(c=>c!==courseId)}:u)}));
    toast("Student unenrolled");
  }

  const canEdit = user.role==="admin";
  const facultyList = data.users.filter(u=>u.role==="faculty");

  return (
    <div className="fade-in">
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:22, fontWeight:700 }}>Courses</h2>
        {canEdit && <Btn onClick={openAdd}>+ New Course</Btn>}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:16 }}>
        {courses.map(c=>{
          const fac = data.users.find(u=>u.id===c.facultyId);
          const enrolled = data.users.filter(u=>u.role==="student"&&u.courses?.includes(c.id));
          return (
            <Card key={c.id} style={{ cursor:"pointer", transition:"border .2s" }}
              onClick={()=>setSelCourse(c.id===selCourse?null:c.id)}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:10 }}>
                <code style={{ color:G.accent, fontWeight:700, fontSize:14 }}>{c.code}</code>
                <Badge label={`${c.credits} cr`} color={G.green} />
              </div>
              <div style={{ fontWeight:700, fontSize:15, marginBottom:6 }}>{c.name}</div>
              <div style={{ color:G.muted, fontSize:13, marginBottom:4 }}>🏛️ {c.department}</div>
              <div style={{ color:G.muted, fontSize:13, marginBottom:4 }}>🧑‍🏫 {fac?.name||"Unassigned"}</div>
              <div style={{ color:G.muted, fontSize:13, marginBottom:12 }}>📅 {c.semester}</div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <div>
                  <span style={{ fontSize:13, color:G.text }}>{enrolled.length}</span>
                  <span style={{ color:G.muted, fontSize:13 }}>/{c.maxStudents} students</span>
                </div>
                {canEdit && <div style={{ display:"flex", gap:6 }} onClick={e=>e.stopPropagation()}>
                  <Btn size="sm" variant="outline" onClick={()=>openEdit(c)}>Edit</Btn>
                  <Btn size="sm" variant="danger"  onClick={()=>remove(c.id)}>Del</Btn>
                </div>}
              </div>
              {/* Enrollment panel */}
              {selCourse===c.id && (
                <div style={{ marginTop:14, borderTop:`1px solid ${G.border}`, paddingTop:12 }} onClick={e=>e.stopPropagation()}>
                  <div style={{ fontWeight:600, fontSize:13, marginBottom:10 }}>Enrolled Students</div>
                  {enrolled.map(s=>(
                    <div key={s.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:6 }}>
                      <span style={{ fontSize:13 }}>{s.name}</span>
                      {canEdit && <Btn size="sm" variant="danger" onClick={()=>unenroll(c.id,s.id)}>Remove</Btn>}
                    </div>
                  ))}
                  {canEdit && (
                    <select onChange={e=>{ if(e.target.value){ enrollStudent(c.id,e.target.value); e.target.value=""; }}}
                      defaultValue="" style={{ width:"100%", marginTop:6 }}>
                      <option value="" disabled>+ Enroll student…</option>
                      {data.users.filter(u=>u.role==="student"&&!u.courses?.includes(c.id)).map(s=>(
                        <option key={s.id} value={s.id}>{s.name}</option>
                      ))}
                    </select>
                  )}
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {modal && (
        <Modal title={modal==="add"?"New Course":"Edit Course"} onClose={()=>setModal(null)}>
          {[["Course Code","code","text"],["Course Name","name","text"],["Department","department","text"],["Semester","semester","text"]].map(([l,k,t])=>(
            <div key={k} style={{ marginBottom:14 }}>
              <div style={{ color:G.muted, fontSize:12, fontWeight:600, marginBottom:5, textTransform:"uppercase" }}>{l}</div>
              <input type={t} value={form[k]||""} onChange={e=>setForm(f=>({...f,[k]:e.target.value}))} style={{ width:"100%" }} />
            </div>
          ))}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:14 }}>
            <div>
              <div style={{ color:G.muted, fontSize:12, fontWeight:600, marginBottom:5, textTransform:"uppercase" }}>Credits</div>
              <input type="number" min={1} max={6} value={form.credits||3} onChange={e=>setForm(f=>({...f,credits:+e.target.value}))} style={{ width:"100%" }} />
            </div>
            <div>
              <div style={{ color:G.muted, fontSize:12, fontWeight:600, marginBottom:5, textTransform:"uppercase" }}>Max Students</div>
              <input type="number" value={form.maxStudents||30} onChange={e=>setForm(f=>({...f,maxStudents:+e.target.value}))} style={{ width:"100%" }} />
            </div>
          </div>
          <div style={{ marginBottom:20 }}>
            <div style={{ color:G.muted, fontSize:12, fontWeight:600, marginBottom:5, textTransform:"uppercase" }}>Faculty</div>
            <select value={form.facultyId||""} onChange={e=>setForm(f=>({...f,facultyId:e.target.value}))} style={{ width:"100%" }}>
              <option value="">Unassigned</option>
              {facultyList.map(f=><option key={f.id} value={f.id}>{f.name}</option>)}
            </select>
          </div>
          <div style={{ display:"flex", gap:10, justifyContent:"flex-end" }}>
            <Btn variant="ghost" onClick={()=>setModal(null)}>Cancel</Btn>
            <Btn onClick={save}>Save</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ─── ATTENDANCE MODULE ────────────────────────────────────────────────────────
function AttendanceModule({ user, data, setData, toast }) {
  const [selCourse, setSelCourse] = useState(data.courses[0]?.id||"");
  const [selDate,   setSelDate]   = useState(today());
  const [view,      setView]      = useState("mark"); // mark | report

  const courses = user.role==="faculty"
    ? data.courses.filter(c=>c.facultyId===user.id)
    : user.role==="student"
    ? data.courses.filter(c=>user.courses?.includes(c.id))
    : data.courses;

  const course = courses.find(c=>c.id===selCourse);
  const enrolledStudents = course ? data.users.filter(u=>u.role==="student"&&u.courses?.includes(course.id)) : [];

  // Current session attendance map
  const sessionAtt = {};
  data.attendance.filter(a=>a.courseId===selCourse&&a.date===selDate).forEach(a=>{ sessionAtt[a.studentId]=a.status; });

  function setStatus(studentId, status) {
    setData(d=>{
      const existing = d.attendance.find(a=>a.courseId===selCourse&&a.studentId===studentId&&a.date===selDate);
      if (existing) {
        return { ...d, attendance: d.attendance.map(a=>a.id===existing.id?{...a,status}:a) };
      }
      return { ...d, attendance: [...d.attendance, { id:uid(), courseId:selCourse, studentId, date:selDate, status }] };
    });
  }

  function markAll(status) {
    enrolledStudents.forEach(s=>setStatus(s.id,status));
    toast(`All marked ${status}`);
  }

  // Per-student report
  function studentReport(studentId) {
    const records = data.attendance.filter(a=>a.courseId===selCourse&&a.studentId===studentId);
    const total = records.length;
    const present = records.filter(a=>a.status!=="absent").length;
    return { total, present, pct: total ? Math.round(present/total*100) : 0, records };
  }

  const canMark = user.role==="admin"||user.role==="faculty";

  // Student view: their own attendance
  if (user.role==="student") {
    return (
      <div className="fade-in">
        <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:22, fontWeight:700, marginBottom:20 }}>My Attendance</h2>
        <div style={{ marginBottom:16 }}>
          <select value={selCourse} onChange={e=>setSelCourse(e.target.value)} style={{ width:280 }}>
            {courses.map(c=><option key={c.id} value={c.id}>{c.code} – {c.name}</option>)}
          </select>
        </div>
        {(() => {
          const rep = studentReport(user.id);
          return (
            <>
              <div style={{ display:"flex", gap:16, marginBottom:20 }}>
                <StatCard label="Total Classes" value={rep.total} color={G.accent} />
                <StatCard label="Present" value={rep.present} color={G.green} />
                <StatCard label="Attendance %" value={rep.pct+"%"} color={rep.pct<75?G.red:G.green} />
              </div>
              <Card style={{ padding:0, overflow:"hidden" }}>
                <table>
                  <thead><tr><th>Date</th><th>Status</th></tr></thead>
                  <tbody>
                    {rep.records.sort((a,b)=>a.date<b.date?1:-1).map(r=>(
                      <tr key={r.id}>
                        <td>{r.date}</td>
                        <td><Badge label={r.status} color={r.status==="present"?G.green:r.status==="late"?G.yellow:G.red} /></td>
                      </tr>
                    ))}
                    {rep.records.length===0&&<tr><td colSpan={2} style={{textAlign:"center",color:G.muted,padding:24}}>No records</td></tr>}
                  </tbody>
                </table>
              </Card>
            </>
          );
        })()}
      </div>
    );
  }

  return (
    <div className="fade-in">
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:22, fontWeight:700 }}>Attendance</h2>
        <div style={{ display:"flex", gap:8 }}>
          <button onClick={()=>setView("mark")} style={{ padding:"8px 16px", borderRadius:8, border:`1.5px solid ${view==="mark"?G.accent:G.border}`,
            background: view==="mark"?G.accent+"22":"transparent", color:view==="mark"?G.accent:G.muted, fontWeight:600, fontSize:13, cursor:"pointer" }}>Mark</button>
          <button onClick={()=>setView("report")} style={{ padding:"8px 16px", borderRadius:8, border:`1.5px solid ${view==="report"?G.accent:G.border}`,
            background: view==="report"?G.accent+"22":"transparent", color:view==="report"?G.accent:G.muted, fontWeight:600, fontSize:13, cursor:"pointer" }}>Report</button>
        </div>
      </div>

      <div style={{ display:"flex", gap:12, marginBottom:18, flexWrap:"wrap" }}>
        <select value={selCourse} onChange={e=>setSelCourse(e.target.value)} style={{ flex:1, minWidth:220 }}>
          {courses.map(c=><option key={c.id} value={c.id}>{c.code} – {c.name}</option>)}
        </select>
        {view==="mark" && <input type="date" value={selDate} onChange={e=>setSelDate(e.target.value)} />}
        {canMark && view==="mark" && (
          <div style={{ display:"flex", gap:8 }}>
            <Btn size="sm" variant="success" onClick={()=>markAll("present")}>All Present</Btn>
            <Btn size="sm" variant="danger"  onClick={()=>markAll("absent")}>All Absent</Btn>
          </div>
        )}
      </div>

      {view==="mark" ? (
        <Card style={{ padding:0, overflow:"hidden" }}>
          <table>
            <thead><tr><th>Student</th><th>ID</th>{canMark&&<th>Status</th>}{!canMark&&<th>Status</th>}</tr></thead>
            <tbody>
              {enrolledStudents.map(s=>{
                const status = sessionAtt[s.id]||"—";
                return (
                  <tr key={s.id}>
                    <td><div style={{ display:"flex",alignItems:"center",gap:10 }}><Avatar initials={s.avatar} size={28}/>{s.name}</div></td>
                    <td><code style={{ color:G.accent, fontSize:12 }}>{s.studentId}</code></td>
                    <td>
                      {canMark ? (
                        <div style={{ display:"flex", gap:6 }}>
                          {["present","late","absent"].map(st=>(
                            <button key={st} onClick={()=>setStatus(s.id,st)} style={{
                              padding:"5px 12px", borderRadius:6, border:"none", cursor:"pointer", fontSize:12, fontWeight:600,
                              background: status===st ? (st==="present"?G.green:st==="late"?G.yellow:G.red)+"33" : G.border+"55",
                              color: status===st ? (st==="present"?G.green:st==="late"?G.yellow:G.red) : G.muted,
                            }}>{st}</button>
                          ))}
                        </div>
                      ) : (
                        <Badge label={status} color={status==="present"?G.green:status==="late"?G.yellow:G.red} />
                      )}
                    </td>
                  </tr>
                );
              })}
              {enrolledStudents.length===0&&<tr><td colSpan={3} style={{textAlign:"center",color:G.muted,padding:24}}>No students enrolled</td></tr>}
            </tbody>
          </table>
        </Card>
      ) : (
        <Card style={{ padding:0, overflow:"hidden" }}>
          <table>
            <thead><tr><th>Student</th><th>Total</th><th>Present</th><th>Absent</th><th>Attendance %</th><th>Status</th></tr></thead>
            <tbody>
              {enrolledStudents.map(s=>{
                const rep = studentReport(s.id);
                const absent = rep.total - rep.present;
                return (
                  <tr key={s.id}>
                    <td><div style={{ display:"flex",alignItems:"center",gap:10 }}><Avatar initials={s.avatar} size={28}/>{s.name}</div></td>
                    <td>{rep.total}</td>
                    <td style={{ color:G.green }}>{rep.present}</td>
                    <td style={{ color:G.red }}>{absent}</td>
                    <td>
                      <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                        <div style={{ flex:1, height:6, background:G.border, borderRadius:3, overflow:"hidden" }}>
                          <div style={{ width:rep.pct+"%", height:"100%", background:rep.pct<75?G.red:G.green, borderRadius:3 }} />
                        </div>
                        <span style={{ fontSize:12, fontWeight:600, minWidth:36 }}>{rep.pct}%</span>
                      </div>
                    </td>
                    <td><Badge label={rep.pct<75?"At Risk":"Good"} color={rep.pct<75?G.red:G.green} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
}

// ─── MARKS MODULE ─────────────────────────────────────────────────────────────
function MarksModule({ user, data, setData, toast }) {
  const [selCourse, setSelCourse] = useState(data.courses[0]?.id||"");
  const [modal, setModal] = useState(null);
  const [form,  setForm]  = useState({});

  const courses = user.role==="faculty"
    ? data.courses.filter(c=>c.facultyId===user.id)
    : user.role==="student"
    ? data.courses.filter(c=>user.courses?.includes(c.id))
    : data.courses;

  const course = courses.find(c=>c.id===selCourse);
  const enrolledStudents = course ? data.users.filter(u=>u.role==="student"&&u.courses?.includes(course.id)) : [];
  const canEdit = user.role==="admin"||user.role==="faculty";

  function getStudentMarks(studentId) {
    return data.marks.filter(m=>m.courseId===selCourse&&m.studentId===studentId);
  }

  function calcTotal(marks) {
    const total = marks.reduce((s,m)=>s+m.score,0);
    const max   = marks.reduce((s,m)=>s+m.maxScore,0);
    return max ? { pct: Math.round(total/max*100), total, max } : { pct:0, total:0, max:0 };
  }

  function openAdd(studentId) {
    setForm({ studentId, courseId:selCourse, examType:"midterm", score:"", maxScore:100 });
    setModal("add");
  }
  function openEdit(mark) { setForm({...mark}); setModal("edit"); }

  function save() {
    if (form.score===""||!form.examType) return;
    const entry = { ...form, score:+form.score, maxScore:+form.maxScore };
    if (modal==="add") {
      setData(d=>({...d, marks:[...d.marks, {...entry, id:uid()}]}));
      toast("Mark added");
    } else {
      setData(d=>({...d, marks:d.marks.map(m=>m.id===form.id?{...m,...entry}:m)}));
      toast("Mark updated");
    }
    setModal(null);
  }

  function removeMark(id) { setData(d=>({...d,marks:d.marks.filter(m=>m.id!==id)})); toast("Mark removed"); }

  // Student view
  if (user.role==="student") {
    return (
      <div className="fade-in">
        <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:22, fontWeight:700, marginBottom:20 }}>My Marks</h2>
        <div style={{ marginBottom:18 }}>
          <select value={selCourse} onChange={e=>setSelCourse(e.target.value)} style={{ width:300 }}>
            {courses.map(c=><option key={c.id} value={c.id}>{c.code} – {c.name}</option>)}
          </select>
        </div>
        {(() => {
          const marks = getStudentMarks(user.id);
          const { pct, total, max } = calcTotal(marks);
          const grade = calcGrade(pct);
          return (
            <>
              <div style={{ display:"flex", gap:16, marginBottom:20, flexWrap:"wrap" }}>
                <StatCard label="Overall Score" value={`${total}/${max}`} color={G.accent} />
                <StatCard label="Percentage"    value={pct+"%"}           color={grade.color} />
                <StatCard label="Grade"         value={grade.letter}       color={grade.color} />
              </div>
              <Card style={{ padding:0, overflow:"hidden" }}>
                <table>
                  <thead><tr><th>Exam Type</th><th>Score</th><th>Max</th><th>%</th><th>Grade</th></tr></thead>
                  <tbody>
                    {marks.map(m=>{
                      const p = Math.round(m.score/m.maxScore*100);
                      const g = calcGrade(p);
                      return (
                        <tr key={m.id}>
                          <td style={{ textTransform:"capitalize", fontWeight:600 }}>{m.examType}</td>
                          <td>{m.score}</td>
                          <td>{m.maxScore}</td>
                          <td>{p}%</td>
                          <td><Badge label={g.letter} color={g.color} /></td>
                        </tr>
                      );
                    })}
                    {marks.length===0&&<tr><td colSpan={5} style={{textAlign:"center",color:G.muted,padding:24}}>No marks recorded</td></tr>}
                  </tbody>
                </table>
              </Card>
            </>
          );
        })()}
      </div>
    );
  }

  return (
    <div className="fade-in">
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:22, fontWeight:700 }}>Marks Management</h2>
      </div>
      <div style={{ marginBottom:18 }}>
        <select value={selCourse} onChange={e=>setSelCourse(e.target.value)} style={{ width:320 }}>
          {courses.map(c=><option key={c.id} value={c.id}>{c.code} – {c.name}</option>)}
        </select>
      </div>

      {enrolledStudents.map(s=>{
        const marks = getStudentMarks(s.id);
        const { pct, total, max } = calcTotal(marks);
        const grade = calcGrade(pct);
        return (
          <Card key={s.id} style={{ marginBottom:14 }}>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:12 }}>
              <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                <Avatar initials={s.avatar} size={36} />
                <div>
                  <div style={{ fontWeight:700 }}>{s.name}</div>
                  <div style={{ color:G.muted, fontSize:12 }}>{s.studentId}</div>
                </div>
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:16 }}>
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontSize:20, fontWeight:700, color:grade.color }}>{grade.letter}</div>
                  <div style={{ color:G.muted, fontSize:12 }}>{pct}% ({total}/{max})</div>
                </div>
                {canEdit && <Btn size="sm" onClick={()=>openAdd(s.id)}>+ Mark</Btn>}
              </div>
            </div>
            <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
              {marks.map(m=>{
                const p = Math.round(m.score/m.maxScore*100);
                const g = calcGrade(p);
                return (
                  <div key={m.id} style={{ background:G.bg, border:`1px solid ${G.border}`, borderRadius:10, padding:"8px 14px",
                    display:"flex", flexDirection:"column", alignItems:"center", minWidth:100 }}>
                    <div style={{ color:G.muted, fontSize:11, fontWeight:600, textTransform:"uppercase", marginBottom:4 }}>{m.examType}</div>
                    <div style={{ fontSize:18, fontWeight:700, color:g.color }}>{m.score}<span style={{ fontSize:12, color:G.muted }}>/{m.maxScore}</span></div>
                    <div style={{ color:G.muted, fontSize:11 }}>{p}%</div>
                    {canEdit && <div style={{ display:"flex", gap:4, marginTop:6 }}>
                      <button onClick={()=>openEdit(m)} style={{ background:"none",border:"none",color:G.accent,fontSize:12,cursor:"pointer" }}>✏️</button>
                      <button onClick={()=>removeMark(m.id)} style={{ background:"none",border:"none",color:G.red,fontSize:12,cursor:"pointer" }}>🗑️</button>
                    </div>}
                  </div>
                );
              })}
              {marks.length===0 && <div style={{ color:G.muted, fontSize:13 }}>No marks yet.</div>}
            </div>
          </Card>
        );
      })}
      {enrolledStudents.length===0 && <Card><div style={{ textAlign:"center",color:G.muted,padding:20 }}>No students enrolled in this course.</div></Card>}

      {modal && (
        <Modal title={modal==="add"?"Add Mark":"Edit Mark"} onClose={()=>setModal(null)}>
          <div style={{ marginBottom:14 }}>
            <div style={{ color:G.muted, fontSize:12, fontWeight:600, marginBottom:5, textTransform:"uppercase" }}>Exam Type</div>
            <select value={form.examType} onChange={e=>setForm(f=>({...f,examType:e.target.value}))} style={{ width:"100%" }}>
              {["midterm","final","quiz","assignment"].map(t=><option key={t} value={t} style={{ textTransform:"capitalize" }}>{t}</option>)}
            </select>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:20 }}>
            <div>
              <div style={{ color:G.muted, fontSize:12, fontWeight:600, marginBottom:5, textTransform:"uppercase" }}>Score</div>
              <input type="number" value={form.score} onChange={e=>setForm(f=>({...f,score:e.target.value}))} style={{ width:"100%" }} />
            </div>
            <div>
              <div style={{ color:G.muted, fontSize:12, fontWeight:600, marginBottom:5, textTransform:"uppercase" }}>Max Score</div>
              <input type="number" value={form.maxScore} onChange={e=>setForm(f=>({...f,maxScore:e.target.value}))} style={{ width:"100%" }} />
            </div>
          </div>
          <div style={{ display:"flex", gap:10, justifyContent:"flex-end" }}>
            <Btn variant="ghost" onClick={()=>setModal(null)}>Cancel</Btn>
            <Btn onClick={save}>Save</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ─── ANNOUNCEMENTS MODULE ─────────────────────────────────────────────────────
function AnnouncementsModule({ user, data, setData, toast }) {
  const [modal, setModal] = useState(false);
  const [form,  setForm]  = useState({ title:"", body:"", target:"all", courseId:"" });

  const visible = data.announcements.filter(a=>{
    if (user.role==="admin"||user.role==="faculty") return true;
    return a.target==="all" || (user.courses||[]).includes(a.courseId);
  });

  function save() {
    if (!form.title||!form.body) return;
    setData(d=>({...d, announcements:[{ ...form, id:uid(), date:today(), authorId:user.id }, ...d.announcements]}));
    toast("Notice posted");
    setModal(false);
    setForm({ title:"", body:"", target:"all", courseId:"" });
  }

  function remove(id) { setData(d=>({...d, announcements:d.announcements.filter(a=>a.id!==id)})); toast("Notice removed"); }

  const canPost = user.role==="admin"||user.role==="faculty";

  return (
    <div className="fade-in">
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:22, fontWeight:700 }}>Notices & Announcements</h2>
        {canPost && <Btn onClick={()=>setModal(true)}>+ New Notice</Btn>}
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
        {visible.sort((a,b)=>b.date>a.date?1:-1).map(a=>{
          const author = data.users.find(u=>u.id===a.authorId);
          const course = a.courseId ? data.courses.find(c=>c.id===a.courseId) : null;
          return (
            <Card key={a.id}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                <div style={{ flex:1 }}>
                  <div style={{ display:"flex", gap:10, alignItems:"center", marginBottom:6 }}>
                    <div style={{ fontWeight:700, fontSize:16 }}>{a.title}</div>
                    <Badge label={a.target==="all"?"All":"Course"} color={a.target==="all"?G.accent:G.accent2} />
                    {course && <Badge label={course.code} color={G.yellow} />}
                  </div>
                  <div style={{ color:G.muted, fontSize:14, lineHeight:1.6, marginBottom:10 }}>{a.body}</div>
                  <div style={{ display:"flex", gap:16, fontSize:12, color:G.muted }}>
                    <span>📅 {a.date}</span>
                    <span>✍️ {author?.name||"System"}</span>
                  </div>
                </div>
                {canPost && <button onClick={()=>remove(a.id)} style={{ background:"none",border:"none",color:G.red,cursor:"pointer",fontSize:18 }}>🗑️</button>}
              </div>
            </Card>
          );
        })}
        {visible.length===0 && <Card><div style={{ textAlign:"center",color:G.muted,padding:24 }}>No announcements</div></Card>}
      </div>

      {modal && (
        <Modal title="New Notice" onClose={()=>setModal(false)}>
          <div style={{ marginBottom:14 }}>
            <div style={{ color:G.muted, fontSize:12, fontWeight:600, marginBottom:5, textTransform:"uppercase" }}>Title</div>
            <input value={form.title} onChange={e=>setForm(f=>({...f,title:e.target.value}))} style={{ width:"100%" }} />
          </div>
          <div style={{ marginBottom:14 }}>
            <div style={{ color:G.muted, fontSize:12, fontWeight:600, marginBottom:5, textTransform:"uppercase" }}>Message</div>
            <textarea value={form.body} onChange={e=>setForm(f=>({...f,body:e.target.value}))} rows={4} style={{ width:"100%" }} />
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:20 }}>
            <div>
              <div style={{ color:G.muted, fontSize:12, fontWeight:600, marginBottom:5, textTransform:"uppercase" }}>Target</div>
              <select value={form.target} onChange={e=>setForm(f=>({...f,target:e.target.value}))} style={{ width:"100%" }}>
                <option value="all">All Users</option>
                <option value="course">Specific Course</option>
              </select>
            </div>
            {form.target==="course" && (
              <div>
                <div style={{ color:G.muted, fontSize:12, fontWeight:600, marginBottom:5, textTransform:"uppercase" }}>Course</div>
                <select value={form.courseId} onChange={e=>setForm(f=>({...f,courseId:e.target.value}))} style={{ width:"100%" }}>
                  <option value="">Select…</option>
                  {data.courses.map(c=><option key={c.id} value={c.id}>{c.code} – {c.name}</option>)}
                </select>
              </div>
            )}
          </div>
          <div style={{ display:"flex", gap:10, justifyContent:"flex-end" }}>
            <Btn variant="ghost" onClick={()=>setModal(false)}>Cancel</Btn>
            <Btn onClick={save}>Post Notice</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
export default function App() {
  const [user,   setUser]   = useState(null);
  const [page,   setPage]   = useState("dashboard");
  const [data,   setData]   = useState({ ...SEED });
  const [toastMsg, setToastMsg] = useState(null);

  function toast(msg) { setToastMsg(msg); }

  if (!user) return (
    <>
      <style>{css}</style>
      <LoginPage onLogin={u=>{ setUser(u); setPage("dashboard"); }} />
    </>
  );

  const props = { user, data, setData, toast };

  const pages = {
    dashboard:    <Dashboard {...props} />,
    students:     <StudentsModule {...props} />,
    faculty:      <FacultyModule {...props} />,
    courses:      <CoursesModule {...props} />,
    attendance:   <AttendanceModule {...props} />,
    marks:        <MarksModule {...props} />,
    announcements:<AnnouncementsModule {...props} />,
  };

  return (
    <>
      <style>{css}</style>
      <div style={{ display:"flex", minHeight:"100vh" }}>
        <Sidebar user={user} active={page} setActive={setPage} onLogout={()=>{ setUser(null); setPage("dashboard"); }} />
        <main style={{ flex:1, padding:28, overflow:"auto", background:
          `radial-gradient(ellipse at 80% 0%, #1e3a5f18 0%, transparent 50%), ${G.bg}` }}>
          <div style={{ maxWidth:1100, margin:"0 auto" }}>
            {pages[page] || pages.dashboard}
          </div>
        </main>
      </div>
      {toastMsg && <Toast message={toastMsg} onDone={()=>setToastMsg(null)} />}
    </>
  );
}