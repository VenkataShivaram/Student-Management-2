import { useState } from 'react';

function StudentForm({ students, onAddStudent, showToast }) {
  const [form, setForm] = useState({ rollNumber: '', name: '', marks: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const errs = {};

    if (!form.rollNumber.trim()) {
      errs.rollNumber = 'Roll number is required';
    } else if (!/^\d+$/.test(form.rollNumber.trim())) {
      errs.rollNumber = 'Roll number must be numeric';
    } else if (students.some(s => String(s.rollNumber) === form.rollNumber.trim())) {
      errs.rollNumber = 'Roll number already exists';
    }

    if (!form.name.trim()) {
      errs.name = 'Student name is required';
    } else if (form.name.trim().length < 2) {
      errs.name = 'Name must be at least 2 characters';
    }

    if (form.marks === '') {
      errs.marks = 'Marks are required';
    } else {
      const m = Number(form.marks);
      if (isNaN(m) || !Number.isInteger(m)) {
        errs.marks = 'Marks must be a whole number';
      } else if (m < 0 || m > 100) {
        errs.marks = 'Marks must be between 0 and 100';
      }
    }

    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      showToast('error', 'Validation Error', 'Please fix the errors before submitting.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      onAddStudent({
        rollNumber: form.rollNumber.trim(),
        name: form.name.trim(),
        marks: Number(form.marks),
      });
      setForm({ rollNumber: '', name: '', marks: '' });
      setErrors({});
      setIsSubmitting(false);
      showToast('success', 'Student Added', `${form.name.trim()} has been added successfully.`);
    }, 300);
  };

  const handleReset = () => {
    setForm({ rollNumber: '', name: '', marks: '' });
    setErrors({});
  };

  return (
    <div className="form-card">
      <div className="form-card-header">
        <h2 className="form-card-title">
          <span>➕</span> Add New Student
        </h2>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label" htmlFor="rollNumber">Roll Number</label>
            <input
              id="rollNumber"
              name="rollNumber"
              type="text"
              className={`form-input ${errors.rollNumber ? 'error' : ''}`}
              placeholder="e.g. 101"
              value={form.rollNumber}
              onChange={handleChange}
              autoComplete="off"
            />
            {errors.rollNumber && (
              <span className="form-error">⚠ {errors.rollNumber}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="name">Student Name</label>
            <input
              id="name"
              name="name"
              type="text"
              className={`form-input ${errors.name ? 'error' : ''}`}
              placeholder="e.g. Alice Johnson"
              value={form.name}
              onChange={handleChange}
              autoComplete="off"
            />
            {errors.name && (
              <span className="form-error">⚠ {errors.name}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="marks">Marks (0–100)</label>
            <input
              id="marks"
              name="marks"
              type="number"
              className={`form-input ${errors.marks ? 'error' : ''}`}
              placeholder="e.g. 85"
              value={form.marks}
              onChange={handleChange}
              min="0"
              max="100"
            />
            {errors.marks && (
              <span className="form-error">⚠ {errors.marks}</span>
            )}
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="btn btn-ghost" onClick={handleReset}>
            Reset
          </button>
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? '⏳ Adding...' : '➕ Add Student'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default StudentForm;
