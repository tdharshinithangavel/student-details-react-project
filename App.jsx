import React from "react";

const students = [
  {
    name: "Kavya S",
    course: "BCA",
    rollNo: "BCA101",
    email: "kavya@gmail.com",
    department: "Computer Science"
  },
  {
    name: "Praveen K",
    course: "BCA",
    rollNo: "BCA102",
    email: "praveen@gmail.com",
    department: "Computer Science"
  },
  {
    name: "Nithya R",
    course: "BCA",
    rollNo: "BCA103",
    email: "nithya@gmail.com",
    department: "Computer Science"
  }
];

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Student Management</h2>
      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}

function StudentCard({ student }) {
  return (
    <div className="student-card">
      <h2>{student.name}</h2>
      <p>Course: {student.course}</p>
      <p>Roll No: {student.rollNo}</p>
      <p>Email: {student.email}</p>
      <p>Department: {student.department}</p>
    </div>
  );
}

function StudentList() {
  return (
    <main className="main-content" id="home">
      <h1>Student Information</h1>

      <div className="student-container">
        {students.map((student) => (
          <StudentCard
            key={student.rollNo}
            student={student}
          />
        ))}
      </div>
    </main>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>© 2026 Student Management System</p>
      <p>All Rights Reserved</p>
    </footer>
  );
}

function App() {
  return (
    <div className="page">
      <Navbar />
      <StudentList />
      <Footer />
    </div>
  );
}

export default App;