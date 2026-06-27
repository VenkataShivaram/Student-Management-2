import { useState } from 'react';
import EmptyState from './EmptyState';
import ConfirmModal from './ConfirmModal';
import { getGrade, getGradeClass, getMarksColor } from '../utils/grades';

function StudentTable({ students, onDeleteStudent, onClearAll, showToast }) {
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState('rollNumber');
  const [sortOrder, setSortOrder] = useState('asc');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [clearConfirm, setClearConfirm] = useState(false);

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    String(s.rollNumber).includes(search)
  );

  const sorted = [...filtered].sort((a, b) => {
    let valA = a[sortField];
    let valB = b[sortField];
    if (sortField === 'rollNumber' || sortField === 'marks') {
      valA = Number(valA);
      valB = Number(valB);
    } else {
      valA = String(valA).toLowerCase();
      valB = String(valB).toLowerCase();
    }
    if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
    if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(o => o === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const confirmDelete = (student) => setDeleteTarget(student);

  const handleDelete = () => {
    onDeleteStudent(deleteTarget.id);
    showToast('info', 'Student Removed', `${deleteTarget.name} has been deleted.`);
    setDeleteTarget(null);
  };

  const handleClearAll = () => {
    onClearAll();
    showToast('warning', 'All Cleared', 'All student records have been removed.');
    setClearConfirm(false);
  };

  const sortArrow = (field) => {
    if (sortField !== field) return '';
    return sortOrder === 'asc' ? '↑' : '↓';
  };

  const thClass = (field) => `sortable ${sortField === field ? 'sort-active' : ''}`;

  return (
    <>
      <div className="table-wrapper">
        <div className="table-top">
          <div className="students-controls">
            <div className="search-bar">
              <span className="search-icon">🔍</span>
              <input
                className="search-input"
                type="text"
                placeholder="Search by name or roll no..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                id="student-search"
              />
            </div>
            <select
              className="sort-select"
              value={`${sortField}-${sortOrder}`}
              onChange={e => {
                const [f, o] = e.target.value.split('-');
                setSortField(f);
                setSortOrder(o);
              }}
              id="sort-select"
            >
              <option value="rollNumber-asc">Roll No ↑</option>
              <option value="rollNumber-desc">Roll No ↓</option>
              <option value="name-asc">Name A–Z</option>
              <option value="name-desc">Name Z–A</option>
              <option value="marks-desc">Marks High–Low</option>
              <option value="marks-asc">Marks Low–High</option>
            </select>
          </div>

          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <span className="table-info">
              Showing <span>{sorted.length}</span> of <span>{students.length}</span>
            </span>
            {students.length > 0 && (
              <button
                className="btn btn-danger btn-sm"
                onClick={() => setClearConfirm(true)}
                id="clear-all-btn"
              >
                🗑 Clear All
              </button>
            )}
          </div>
        </div>

        <div className="table-scroll">
          {sorted.length === 0 ? (
            <EmptyState
              icon={search ? '🔍' : '🎓'}
              title={search ? 'No Results Found' : 'No Students Yet'}
              subtitle={
                search
                  ? `No students match "${search}". Try a different search term.`
                  : 'Add your first student using the form above to get started.'
              }
            />
          ) : (
            <table className="student-table">
              <thead>
                <tr>
                  <th className={thClass('rollNumber')} onClick={() => handleSort('rollNumber')}>
                    Roll No <span className="sort-arrow">{sortArrow('rollNumber')}</span>
                  </th>
                  <th className={thClass('name')} onClick={() => handleSort('name')}>
                    Name <span className="sort-arrow">{sortArrow('name')}</span>
                  </th>
                  <th className={thClass('marks')} onClick={() => handleSort('marks')}>
                    Marks <span className="sort-arrow">{sortArrow('marks')}</span>
                  </th>
                  <th>Grade</th>
                  <th>Performance</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((student) => {
                  const grade = getGrade(student.marks);
                  const gradeClass = getGradeClass(grade);
                  const color = getMarksColor(student.marks);
                  return (
                    <tr key={student.id}>
                      <td className="roll-cell">#{student.rollNumber}</td>
                      <td className="name-cell">{student.name}</td>
                      <td className="marks-cell">{student.marks}/100</td>
                      <td>
                        <span className={`grade-badge ${gradeClass}`}>{grade}</span>
                      </td>
                      <td>
                        <div className="marks-bar-wrap">
                          <div className="marks-bar">
                            <div
                              className="marks-bar-fill"
                              style={{ width: `${student.marks}%`, background: color }}
                            />
                          </div>
                          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                            {student.marks}%
                          </span>
                        </div>
                      </td>
                      <td>
                        <div className="action-cell">
                          <button
                            className="delete-btn"
                            onClick={() => confirmDelete(student)}
                            title={`Delete ${student.name}`}
                            aria-label={`Delete ${student.name}`}
                          >
                            🗑
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <ConfirmModal
        isOpen={!!deleteTarget}
        title="Delete Student?"
        message={`Are you sure you want to remove ${deleteTarget?.name} (Roll #${deleteTarget?.rollNumber})? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        confirmLabel="Delete"
        confirmVariant="danger"
      />

      <ConfirmModal
        isOpen={clearConfirm}
        title="Clear All Students?"
        message={`This will permanently delete all ${students.length} student records. This action cannot be undone.`}
        onConfirm={handleClearAll}
        onCancel={() => setClearConfirm(false)}
        confirmLabel="Clear All"
        confirmVariant="danger"
      />
    </>
  );
}

export default StudentTable;
