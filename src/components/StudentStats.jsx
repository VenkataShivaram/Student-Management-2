import { getGrade, getGradeCounts } from '../utils/grades';

function StudentStats({ students }) {
  const total = students.length;
  const avgMarks = total > 0
    ? (students.reduce((sum, s) => sum + Number(s.marks), 0) / total).toFixed(1)
    : 0;
  const topScore = total > 0
    ? Math.max(...students.map(s => Number(s.marks)))
    : 0;
  const topStudent = total > 0
    ? students.find(s => Number(s.marks) === topScore)
    : null;

  const gradeCounts = getGradeCounts(students);
  const grades = ['A+', 'A', 'B', 'C', 'D'];
  const gradeClassMap = { 'A+': 'aplus', A: 'a', B: 'b', C: 'c', D: 'd' };
  const gradeGradients = {
    'A+': 'var(--gradient-green)',
    'A': 'var(--gradient-accent)',
    'B': 'linear-gradient(135deg, #3b82f6, #60a5fa)',
    'C': 'var(--gradient-orange)',
    'D': 'linear-gradient(135deg, #ef4444, #f97316)',
  };

  const topStudents = [...students]
    .sort((a, b) => Number(b.marks) - Number(a.marks))
    .slice(0, 5);

  return (
    <>
      {/* Stat Cards */}
      <div className="stats-grid">
        <div className="stat-card blue">
          <div className="stat-card-header">
            <div className="stat-icon">🎓</div>
            <span className="stat-change positive">↑ Active</span>
          </div>
          <div className="stat-value">{total}</div>
          <div className="stat-label">Total Students</div>
          <div className="stat-sub">Enrolled this session</div>
        </div>

        <div className="stat-card green">
          <div className="stat-card-header">
            <div className="stat-icon">📈</div>
            <span className={`stat-change ${Number(avgMarks) >= 60 ? 'positive' : 'neutral'}`}>
              {Number(avgMarks) >= 60 ? '↑' : '↓'} {Number(avgMarks) >= 60 ? 'Pass' : 'Low'}
            </span>
          </div>
          <div className="stat-value">{total > 0 ? avgMarks : '—'}</div>
          <div className="stat-label">Average Marks</div>
          <div className="stat-sub">Class performance</div>
        </div>

        <div className="stat-card pink">
          <div className="stat-card-header">
            <div className="stat-icon">🏆</div>
            <span className="stat-change positive">Top Score</span>
          </div>
          <div className="stat-value">{total > 0 ? topScore : '—'}</div>
          <div className="stat-label">Highest Marks</div>
          <div className="stat-sub">{topStudent ? topStudent.name : 'No students yet'}</div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="dashboard-bottom">
        {/* Grade Distribution */}
        <div className="glass-card">
          <div className="card-title">📊 Grade Distribution</div>
          {total === 0 ? (
            <div className="empty-state-mini">No data to display</div>
          ) : (
            <div className="grade-bars">
              {grades.map(g => (
                <div key={g} className="grade-bar-item">
                  <span className="grade-bar-label">{g}</span>
                  <div className="grade-bar-track">
                    <div
                      className={`grade-bar-fill ${gradeClassMap[g]}`}
                      style={{
                        width: total > 0 ? `${(gradeCounts[g] / total) * 100}%` : '0%',
                        background: gradeGradients[g],
                      }}
                    />
                  </div>
                  <span className="grade-bar-count">{gradeCounts[g]}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Top Students */}
        <div className="glass-card">
          <div className="card-title">🏅 Top Performers</div>
          {total === 0 ? (
            <div className="empty-state-mini">Add students to see rankings</div>
          ) : (
            <div className="top-students-list">
              {topStudents.map((student, idx) => {
                const rankClass = idx === 0 ? 'rank-1' : idx === 1 ? 'rank-2' : idx === 2 ? 'rank-3' : 'rank-other';
                const rankEmoji = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`;
                return (
                  <div key={student.id} className="top-student-item">
                    <div className={`rank-badge ${rankClass}`}>{rankEmoji}</div>
                    <div className="top-student-info">
                      <div className="top-student-name">{student.name}</div>
                      <div className="top-student-roll">Roll #{student.rollNumber}</div>
                    </div>
                    <div className="top-student-marks">{student.marks}</div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default StudentStats;
