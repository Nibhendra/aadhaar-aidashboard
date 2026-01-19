import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Insights from './pages/Insights';
import Prediction from './pages/Prediction';
import Admin from './pages/Admin';
import { db } from './db';


// Placeholder components for routes not yet implemented
const DashboardPlaceholder = () => <div className="text-center py-10">Dashboard Page (Coming Soon)</div>;

function App() {
  // Hybrid Persistance: Instant UI (State) + Reliable Backup (DB)
  const [enrolmentData, setEnrolmentData] = React.useState([]);

  // Load from DB on startup - DISABLED per user request (Fresh start on refresh)
  /*
  React.useEffect(() => {
    db.enrolments.toArray().then(data => {
      if (data && data.length > 0) {
        setEnrolmentData(data);
      }
    });
  }, []);
  */

  // Hybrid Updater
  const updateEnrolmentData = async (newData) => {
    // 1. Instant UI Update (Zero Latency)
    setEnrolmentData(newData || []);

    // 2. Background Persistence (Don't make the user wait)
    if (Array.isArray(newData)) {
      try {
        await db.enrolments.clear();
        if (newData.length > 0) {
          // We still chunk to keep the background thread happy, but UI is already done
          const CHUNK_SIZE = 5000;
          for (let i = 0; i < newData.length; i += CHUNK_SIZE) {
            const chunk = newData.slice(i, i + CHUNK_SIZE);
            await db.enrolments.bulkAdd(chunk);
          }
        }
      } catch (e) {
        console.error("Background sync failed", e);
      }
    }
  };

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
                setEnrolmentData={updateEnrolmentData}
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
