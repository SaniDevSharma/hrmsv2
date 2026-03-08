import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './pages/Dashboard';
import { EmployeeDirectory } from './pages/EmployeeDirectory';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { ToastContainer } from './components/ui/Toast';

function App() {
  return (
    <Router>
      <ToastContainer />
      <Routes>
        {/* Login — standalone, no Layout */}
        <Route path="/login" element={<LoginPage />} />

        {/* All pages — wrapped in the same Layout (TopNavbar + glass-card container) */}
        <Route element={<Layout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/employee" element={<EmployeeDirectory />} />
          <Route path="*" element={
            <div
              className="text-center py-20 glass-card mt-8"
              style={{ animation: 'scaleIn 0.4s ease-out both' }}
            >
              <div
                className="inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-6 text-4xl bg-white/50 dark:bg-slate-800/50 border border-gray-200/40 dark:border-white/10"
                style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.04)' }}
              >
                🚧
              </div>
              <h2 className="text-xl font-bold gradient-text dark:text-white dark:!bg-none dark:!text-fill-color-initial mb-2">Module Not Found</h2>
              <p className="text-gray-400 dark:text-slate-400 text-sm">This module is part of the prototype and hasn't been implemented yet.</p>
            </div>
          } />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
