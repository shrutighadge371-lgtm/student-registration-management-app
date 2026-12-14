import React, { useState, useEffect } from 'react';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import SearchBar from './components/SearchBar';
import './App.css';

const sampleStudents = [
  {
    id: 1,
    fullName: 'Ananya Verma',
    rollNumber: 'STU-101',
    email: 'ananya.verma@example.com',
    phone: '9876543210',
    course: 'Full-Stack Web Development',
    gender: 'Female',
  },
  {
    id: 2,
    fullName: 'Rohan Kulkarni',
    rollNumber: 'STU-102',
    email: 'rohan.k@example.com',
    phone: '9123456780',
    course: 'Data Science & AI',
    gender: 'Male',
  },
];

function App() {
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem('students_data');
    return saved ? JSON.parse(saved) : sampleStudents;
  });

  const [editingStudent, setEditingStudent] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    localStorage.setItem('students_data', JSON.stringify(students));
  }, [students]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // Add or Update Student
  const handleSaveStudent = (studentData) => {
    if (editingStudent) {
      setStudents((prev) =>
        prev.map((item) =>
          item.id === editingStudent.id ? { ...studentData, id: editingStudent.id } : item
        )
      );
      setEditingStudent(null);
      showToast('Student record updated successfully!');
    } else {
      const newStudent = {
        ...studentData,
        id: Date.now(),
      };
      setStudents((prev) => [newStudent, ...prev]);
      showToast('New student registered successfully!');
    }
  };

  // Delete Student
  const handleDeleteStudent = (id) => {
    if (window.confirm('Are you sure you want to delete this student record?')) {
      setStudents((prev) => prev.filter((student) => student.id !== id));
      if (editingStudent && editingStudent.id === id) {
        setEditingStudent(null);
      }
      showToast('Student record deleted.');
    }
  };

  // Filter students based on search query
  const filteredStudents = students.filter((student) => {
    const q = searchQuery.toLowerCase();
    return (
      student.fullName.toLowerCase().includes(q) ||
      student.email.toLowerCase().includes(q) ||
      student.rollNumber.toLowerCase().includes(q) ||
      student.course.toLowerCase().includes(q)
    );
  });

  return (
    <div className="app-wrapper">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <div>
            <h1>Student Registration & Management</h1>
            <p>Manage enrollments, search student records, and update details seamlessly.</p>
          </div>
          <div className="header-stats">
            <span className="stat-number">{students.length}</span>
            <span className="stat-label">Total Enrolled</span>
          </div>
        </div>
      </header>

      {/* Notification Toast */}
      {toastMessage && <div className="toast-banner">{toastMessage}</div>}

      {/* Main Dashboard Layout */}
      <main className="main-container">
        <aside className="sidebar-column">
          <StudentForm
            onSaveStudent={handleSaveStudent}
            editingStudent={editingStudent}
            onCancelEdit={() => setEditingStudent(null)}
          />
        </aside>

        <section className="content-column">
          <div className="card list-card">
            <div className="card-header">
              <h2>Registered Students Directory</h2>
            </div>

            <SearchBar
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              totalCount={students.length}
              filteredCount={filteredStudents.length}
            />

            <StudentList
              students={filteredStudents}
              onEdit={(student) => setEditingStudent(student)}
              onDelete={handleDeleteStudent}
            />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;