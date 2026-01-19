import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Insights from './pages/Insights';
import Prediction from './pages/Prediction';
import Admin from './pages/Admin';

// Placeholder components for routes not yet implemented
const DashboardPlaceholder = () => <div className="text-center py-10">Dashboard Page (Coming Soon)</div>;

function App() {
  const [enrolmentData, setEnrolmentData] = React.useState(() => {
    try {
      const saved = localStorage.getItem('aadhaar_data');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Failed to load data:", e);
      return [];
    }
  });

  React.useEffect(() => {
    try {
      if (enrolmentData.length > 0) {
        localStorage.setItem('aadhaar_data', JSON.stringify(enrolmentData));
      }
    } catch (e) {
      console.warn("Data too large for local storage, persistence disabled for this session.", e);
      // Optional: notify user via UI, but for now just prevent crash
    }
  }, [enrolmentData]);

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/dashboard"
            element={
              <Dashboard
                enrolmentData={enrolmentData}
                setEnrolmentData={setEnrolmentData}
              />
            }
          />
          <Route
            path="/insights"
            element={<Insights data={enrolmentData} />}
          />
          <Route
            path="/prediction"
            element={<Prediction data={enrolmentData} />}
          />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
