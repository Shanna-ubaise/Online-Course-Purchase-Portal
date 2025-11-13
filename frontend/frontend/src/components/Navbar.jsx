import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import logo from '../assets/logo.png';

function Navbar({ cartCount }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('loggedInUser') || 'null'));

  useEffect(() => {
    const handleStorageChange = () => setUser(JSON.parse(localStorage.getItem('loggedInUser') || 'null'));
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser');
    setUser(null);
    navigate('/');
  };

  return (
    <nav className="bg-white shadow px-6 py-3 flex justify-between items-center">
      <Link to="/"><img src={logo} alt="Logo" className="h-12"/></Link>
      <div className="flex items-center space-x-6">
        <Link to="/courses" className="font-semibold hover:text-blue-600">Courses</Link>
        <Link to="/enrollments" className="font-semibold hover:text-blue-600">My Courses</Link>
        <Link to="/cart" className="relative font-semibold hover:text-blue-600">
          Cart
          {cartCount > 0 && <span className="absolute -top-2 -right-3 bg-red-500 text-white rounded-full px-2 text-xs">{cartCount}</span>}
        </Link>
        {user ? (
          <>
            <span className="font-semibold">{user.username}</span>
            <button onClick={handleLogout} className="bg-red-500 text-white px-3 py-1 rounded">Logout</button>
          </>
        ) : (
          <Link to="/login" className="bg-blue-600 text-white px-3 py-1 rounded">Login</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
