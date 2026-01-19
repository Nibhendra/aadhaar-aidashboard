import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Insights from './pages/Insights';
import Prediction from './pages/Prediction';
import Admin from './pages/Admin';
import { db } from './db';
import { useLiveQuery } from 'dexie-react-hooks';

// Placeholder components for routes not yet implemented
const DashboardPlaceholder = () => <div className="text-center py-10">Dashboard Page (Coming Soon)</div>;

function App() {
  // IndexedDB Persistence using Dexie
  // `useLiveQuery` automatically updates component when DB changes
  const enrolmentData = useLiveQuery(() => db.enrolments.toArray()) || [];

  // Wrapper to replace old setEnrolmentData
  const updateEnrolmentData = async (newData) => {
    try {
      await db.enrolments.clear();
      if (newData.length > 0) {
        // Bulk add is much faster for large CSVs
        await db.enrolments.bulkAdd(newData);
      }
    } catch (error) {
      console.error("Database update failed:", error);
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
