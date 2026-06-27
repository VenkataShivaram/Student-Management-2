export function getGrade(marks) {
  const m = Number(marks);
  if (m >= 90) return 'A+';
  if (m >= 80) return 'A';
  if (m >= 70) return 'B';
  if (m >= 60) return 'C';
  return 'D';
}

export function getGradeClass(grade) {
  const map = { 'A+': 'aplus', A: 'a', B: 'b', C: 'c', D: 'd' };
  return map[grade] || 'd';
}

export function getMarksColor(marks) {
  const m = Number(marks);
  if (m >= 90) return '#10b981';
  if (m >= 80) return '#7c3aed';
  if (m >= 70) return '#3b82f6';
  if (m >= 60) return '#f97316';
  return '#ef4444';
}

export function getGradeCounts(students) {
  const counts = { 'A+': 0, A: 0, B: 0, C: 0, D: 0 };
  students.forEach(s => {
    const g = getGrade(s.marks);
    counts[g] = (counts[g] || 0) + 1;
  });
  return counts;
}
