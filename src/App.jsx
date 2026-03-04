import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import OfferEditor from './pages/OfferEditor';
import PolicyAgreement from './pages/PolicyAgreement';
import RelievingExperienceEditor from './pages/RelievingExperienceEditor';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/editor"
          element={
            <ProtectedRoute>
              <Layout>
                <OfferEditor />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/policy"
          element={
            <ProtectedRoute>
              <Layout>
                <PolicyAgreement />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/relieving-letter"
          element={
            <ProtectedRoute>
              <Layout>
                <RelievingExperienceEditor />
              </Layout>
            </ProtectedRoute>
          }
        />
        {/* Redirect any other path to / */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
