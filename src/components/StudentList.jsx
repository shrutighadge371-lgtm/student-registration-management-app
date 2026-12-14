import React from 'react';

const StudentList = ({ students, onEdit, onDelete }) => {
  if (students.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📋</div>
        <h3>No Students Found</h3>
        <p>Register a new student using the form or adjust your search query.</p>
      </div>
    );
  }

  return (
    <div className="table-responsive">
      <table className="student-table">
        <thead>
          <tr>
            <th>Roll ID</th>
            <th>Student Info</th>
            <th>Course</th>
            <th>Phone</th>
            <th>Gender</th>
            <th className="text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>
                <span className="roll-badge">{student.rollNumber}</span>
              </td>
              <td>
                <div className="student-name-cell">
                  <div className="avatar">
                    {student.fullName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="student-name">{student.fullName}</div>
                    <div className="student-email">{student.email}</div>
                  </div>
                </div>
              </td>
              <td>
                <span className="course-pill">{student.course}</span>
              </td>
              <td>{student.phone}</td>
              <td>{student.gender}</td>
              <td className="actions-cell">
                <button
                  className="btn-icon btn-edit"
                  onClick={() => onEdit(student)}
                  title="Edit Student"
                >
                  Edit
                </button>
                <button
                  className="btn-icon btn-delete"
                  onClick={() => onDelete(student.id)}
                  title="Delete Student"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentList;