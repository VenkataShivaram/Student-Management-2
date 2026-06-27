import StudentForm from '../components/StudentForm';
import StudentTable from '../components/StudentTable';

function Students({ students, addStudent, deleteStudent, clearAllStudents, showToast }) {
  return (
    <div className="students-page">
      <div className="students-header">
        <div className="section-header" style={{ marginBottom: 0 }}>
          <h2 className="section-title">Student Records</h2>
          <p className="section-subtitle">
            Add, search, sort, and manage all student information.
          </p>
        </div>
      </div>

      <StudentForm
        students={students}
        onAddStudent={addStudent}
        showToast={showToast}
      />

      <StudentTable
        students={students}
        onDeleteStudent={deleteStudent}
        onClearAll={clearAllStudents}
        showToast={showToast}
      />
    </div>
  );
}

export default Students;
