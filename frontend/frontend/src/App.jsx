import { useState } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';

const API_URL = 'http://localhost:8000';
const api = {
  register: async (username, email, password) => {
    const res = await fetch(`${API_URL}/register/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password })
    });
    return res.json();
  },
  login: async (username, password) => {
    const res = await fetch(`${API_URL}/login/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    return res.json();
  },
  getCourses: async () => {
    const res = await fetch(`${API_URL}/courses/`);
    return res.json();
  },
  getCart: async (token) => {
    const res = await fetch(`${API_URL}/cart/`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    return res.json();
  },
  addToCart: async (token, courseId) => {
    const res = await fetch(`${API_URL}/cart/add/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ course_id: courseId, quantity: 1 })
    });
    return res.json();
  },
  removeFromCart: async (token, itemId) => {
    const res = await fetch(`${API_URL}/cart/remove/${itemId}/`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    return res.json();
  },
  placeOrder: async (token) => {
    const res = await fetch(`${API_URL}/order/place/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ payment_status: 'success' })
    });
    return res.json();
  },
  getEnrollments: async (token) => {
    const res = await fetch(`${API_URL}/enrollments/`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    return res.json();
  }
};

export default function App() {
  const [user, setUser] = useState(null);
  const [showRegister, setShowRegister] = useState(false);

  const handleLogin = (userData) => setUser(userData);
  const handleLogout = () => setUser(null);
  const handleRegister = () => setShowRegister(false);

  if (!user) {
    return showRegister ? (
      <Register onRegister={handleRegister} onToggle={() => setShowRegister(false)} api={api} />
    ) : (
      <Login onLogin={handleLogin} onToggle={() => setShowRegister(true)} api={api} />
    );
  }

  return <Dashboard user={user} onLogout={handleLogout} api={api} />;
}
