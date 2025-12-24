import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import Directory from './pages/Directory';
import TeacherProfile from './pages/TeacherProfile';
import ManageTeacher from './pages/ManageTeacher';
import Importer from './pages/Importer';
import Login from './pages/Login';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Directory />} />
            <Route path="/teacher/:id" element={<TeacherProfile />} />
            <Route path="/teacher/new" element={<ManageTeacher />} />
            <Route path="/teacher/:id/edit" element={<ManageTeacher />} />
            <Route path="/import" element={<Importer />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </Layout>
      </AuthProvider>
    </Router>
  );
}

export default App;
