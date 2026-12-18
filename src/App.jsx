
import { useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Rahul Kumar", email: "rahul@gmail.com", course: "Computer Science" },
    { id: 2, name: "Priya Sharma", email: "priya@gmail.com", course: "Information Technology" },
    { id: 3, name: "Arjun Reddy", email: "arjun@gmail.com", course: "Electronics" },
  ]);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [newStudent, setNewStudent] = useState({
    name: "",
    email: "",
    course: "",
  });

  function handleAddStudent(e) {
    e.preventDefault();

    const student = {
      id: Date.now(),
      ...newStudent,
    };

    setStudents([...students, student]);

    setNewStudent({ name: "", email: "", course: "" });
    setShowForm(false);
  }

  function deleteStudent(id) {
    setStudents(students.filter((student) => student.id !== id));
  }

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>🎓 StudentHub</h2>
        <p className="menu-title">MAIN MENU</p>
        <div className="menu active">Dashboard</div>
        <div className="menu">Students</div>
        <div className="menu">Settings</div>
      </aside>

      <main className="main">
        <header className="header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome to Student Management System</p>
          </div>
          <span className="profile">Admin</span>
        </header>

        <section className="stats">
          <div className="stat-card">
            <p>Total Students</p>
            <h2>{students.length}</h2>
          </div>
          <div className="stat-card">
            <p>Total Courses</p>
            <h2>3</h2>
          </div>
          <div className="stat-card">
            <p>New Admissions</p>
            <h2>15</h2>
          </div>
        </section>

        <section className="student-section">
          <div className="section-header">
            <h2>Student Records</h2>

            <div className="actions">
              <input
                type="text"
                placeholder="Search student..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <button
                className="add-btn"
                onClick={() => setShowForm(!showForm)}
              >
                + Add Student
              </button>
            </div>
          </div>

          {showForm && (
            <form className="student-form" onSubmit={handleAddStudent}>
              <input
                type="text"
                placeholder="Student Name"
                value={newStudent.name}
                onChange={(e) =>
                  setNewStudent({ ...newStudent, name: e.target.value })
                }
                required
              />

              <input
                type="email"
                placeholder="Email Address"
                value={newStudent.email}
                onChange={(e) =>
                  setNewStudent({ ...newStudent, email: e.target.value })
                }
                required
              />

              <input
                type="text"
                placeholder="Course"
                value={newStudent.course}
                onChange={(e) =>
                  setNewStudent({ ...newStudent, course: e.target.value })
                }
                required
              />

              <button type="submit" className="add-btn">
                Save Student
              </button>
            </form>
          )}

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.course}</td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => deleteStudent(student.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}

export default App;
