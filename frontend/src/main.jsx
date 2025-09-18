
import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './main.css'
import Login from './pages/Login'
import EmployeeHome from './pages/EmployeeHome'
import AdminHome from './pages/AdminHome'

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/employee/*" element={<EmployeeHome />} />
      <Route path="/admin/*" element={<AdminHome />} />
    </Routes>
  </BrowserRouter>
)

createRoot(document.getElementById('root')).render(<App />)
