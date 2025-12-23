
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import DormListing from './pages/DormListing';
import DormDetail from './pages/DormDetail';
import AddDorm from './pages/AddDorm';
import EditDorm from './pages/EditDorm';
import About from './pages/About';
import University from './pages/University';
import Universities from './pages/Universities';
import Footer from './components/Footer';
import './App.css';

function App() {
  const { user, isAdmin } = useAuth();

  return (
    <div className="app">
      <Navbar />
      <div className="content">
        <Routes>
          <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
          <Route path="/" element={user ? <DormListing /> : <Navigate to="/login" />} />
          <Route path="/dorms/:id" element={user ? <DormDetail /> : <Navigate to="/login" />} />
          <Route path="/add-dorm" element={isAdmin ? <AddDorm /> : <Navigate to="/" />} />
          <Route path="/edit-dorm/:id" element={isAdmin ? <EditDorm /> : <Navigate to="/" />} />
          <Route path="/about" element={<About />} />
          <Route path="/universities" element={<Universities />} />
          <Route path="/university/:campus" element={<University />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
