import { useState } from "react";
import "./App.css";

function App() {

  const [students, setStudents] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [search, setSearch] = useState("");

  const addStudent = (e) => {
    e.preventDefault();

    const newStudent = {
      id: Date.now(),
      name,
      email,
      phone
    };

    setStudents([...students, newStudent]);

    setName("");
    setEmail("");
    setPhone("");
  };

  const deleteStudent = (id) => {
    setStudents(
      students.filter(
        student => student.id !== id
      )
    );
  };

  const filteredStudents =
    students.filter(student =>
      student.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  return (
    <div>

      <header>
        <h1>🎓 Student Portal Dashboard</h1>

        <nav>
          <a href="#">Home</a>
          <a href="#">Students</a>
          <a href="#">Contact</a>
        </nav>
      </header>

      <div className="counter">
        Total Students: {students.length}
      </div>

      <div className="container">

        <div className="form-box">

          <h2>Register Student</h2>

          <form onSubmit={addStudent}>

            <input
              type="text"
              placeholder="Student Name"
              value={name}
              onChange={(e)=>setName(e.target.value)}
              required
            />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              required
            />

            <input
              type="tel"
              placeholder="Phone Number"
              value={phone}
              onChange={(e)=>setPhone(e.target.value)}
              required
            />

            <button type="submit">
              Add Student
            </button>

          </form>

        </div>

        <div className="student-box">

          <input
            className="search"
            type="text"
            placeholder="Search Student..."
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
          />

          {filteredStudents.map(student => (

            <div
              className="student-card"
              key={student.id}
            >

              <h3>{student.name}</h3>

              <p>
                📧 {student.email}
              </p>

              <p>
                📱 {student.phone}
              </p>

              <button
                className="delete-btn"
                onClick={() =>
                  deleteStudent(student.id)
                }
              >
                Delete
              </button>

            </div>

          ))}

        </div>

      </div>

      <footer>
        © 2026 Student Portal Dashboard
      </footer>

    </div>
  );
}

export default App;