import React, { useState, useEffect } from 'react';

const initialFormState = {
  fullName: '',
  rollNumber: '',
  email: '',
  phone: '',
  course: '',
  gender: 'Male',
};

const StudentForm = ({ onSaveStudent, editingStudent, onCancelEdit }) => {
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});

  // Populate form when editing a student
  useEffect(() => {
    if (editingStudent) {
      setFormData(editingStudent);
      setErrors({});
    } else {
      setFormData(initialFormState);
    }
  }, [editingStudent]);

  // Validation logic
  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 3) {
      newErrors.fullName = 'Full name must be at least 3 characters.';
    }

    if (!formData.rollNumber.trim()) {
      newErrors.rollNumber = 'Roll / Student ID is required.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(formData.phone.replace(/\s+/g, ''))) {
      newErrors.phone = 'Enter a valid 10-digit phone number.';
    }

    if (!formData.course) {
      newErrors.course = 'Please select a course.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear field error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    onSaveStudent(formData);
    setFormData(initialFormState);
    setErrors({});
  };

  return (
    <div className="card form-card">
      <div className="card-header">
        <h2>{editingStudent ? '✏️ Edit Student Details' : '🎓 Register New Student'}</h2>
        <p className="subtitle">
          {editingStudent
            ? 'Update the information below and click save.'
            : 'Fill out all required fields to enroll a student.'}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="student-form">
        <div className="form-group">
          <label>Full Name *</label>
          <input
            type="text"
            name="fullName"
            placeholder="e.g., Aarav Sharma"
            value={formData.fullName}
            onChange={handleChange}
            className={errors.fullName ? 'input-error' : ''}
          />
          {errors.fullName && <span className="error-text">{errors.fullName}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Roll Number / ID *</label>
            <input
              type="text"
              name="rollNumber"
              placeholder="e.g., STU-104"
              value={formData.rollNumber}
              onChange={handleChange}
              className={errors.rollNumber ? 'input-error' : ''}
            />
            {errors.rollNumber && <span className="error-text">{errors.rollNumber}</span>}
          </div>

          <div className="form-group">
            <label>Gender</label>
            <select name="gender" value={formData.gender} onChange={handleChange}>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Email Address *</label>
          <input
            type="email"
            name="email"
            placeholder="e.g., aarav@example.com"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? 'input-error' : ''}
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label>Phone Number *</label>
          <input
            type="tel"
            name="phone"
            placeholder="10-digit mobile number"
            value={formData.phone}
            onChange={handleChange}
            className={errors.phone ? 'input-error' : ''}
          />
          {errors.phone && <span className="error-text">{errors.phone}</span>}
        </div>

        <div className="form-group">
          <label>Course / Program *</label>
          <select
            name="course"
            value={formData.course}
            onChange={handleChange}
            className={errors.course ? 'input-error' : ''}
          >
            <option value="">-- Select a Course --</option>
            <option value="Full-Stack Web Development">Full-Stack Web Development</option>
            <option value="Data Science & AI">Data Science & AI</option>
            <option value="UI/UX Product Design">UI/UX Product Design</option>
            <option value="Cloud & DevOps">Cloud & DevOps</option>
            <option value="Cybersecurity">Cybersecurity</option>
          </select>
          {errors.course && <span className="error-text">{errors.course}</span>}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingStudent ? 'Update Student' : '+ Register Student'}
          </button>
          {editingStudent && (
            <button type="button" className="btn btn-secondary" onClick={onCancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default StudentForm;