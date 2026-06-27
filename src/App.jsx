import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import About from './pages/About';
import Toast from './components/Toast';
import './index.css';

const STORAGE_KEY = 'edutrack_students';

function App() {
  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [toasts, setToasts] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);

  const addStudent = useCallback((student) => {
    setStudents(prev => [...prev, { ...student, id: Date.now() }]);
  }, []);

  const deleteStudent = useCallback((id) => {
    setStudents(prev => prev.filter(s => s.id !== id));
  }, []);

  const clearAllStudents = useCallback(() => {
    setStudents([]);
  }, []);

  const showToast = useCallback((type, title, message) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  return (
    <BrowserRouter>
      <div className="app">
        <div className="main-layout">
          <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} studentCount={students.length} />
          <div
            className={`sidebar-overlay ${sidebarOpen ? 'show' : ''}`}
            onClick={() => setSidebarOpen(false)}
          />
          <div className="page-content">
            <Header onMenuClick={() => setSidebarOpen(o => !o)} />
            <div className="page-inner">
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route
                  path="/dashboard"
                  element={<Dashboard students={students} />}
                />
                <Route
                  path="/students"
                  element={
                    <Students
                      students={students}
                      addStudent={addStudent}
                      deleteStudent={deleteStudent}
                      clearAllStudents={clearAllStudents}
                      showToast={showToast}
                    />
                  }
                />
                <Route path="/about" element={<About />} />
              </Routes>
            </div>
          </div>
        </div>
        <Toast toasts={toasts} removeToast={removeToast} />
      </div>
    </BrowserRouter>
  );
}

export default App;
