import StudentStats from '../components/StudentStats';

function Dashboard({ students }) {
  return (
    <div className="dashboard-page">
      <div className="section-header">
        <h2 className="section-title">Welcome back! 👋</h2>
        <p className="section-subtitle">
          Here's an overview of your student management system.
        </p>
      </div>
      <StudentStats students={students} />
    </div>
  );
}

export default Dashboard;
