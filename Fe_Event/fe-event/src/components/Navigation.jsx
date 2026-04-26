import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Navigation.css';

export const Navigation = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🎬 Event Booking
        </Link>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-link">Trang chủ</Link>
          </li>
          <li className="nav-item">
            <Link to="/movies" className="nav-link">Danh sách phim</Link>
          </li>
          <li className="nav-item">
            <Link to="/movies/new" className="nav-link">Thêm phim</Link>
          </li>
          {user ? (
            <>
              <li className="nav-item user-info">
                <span className="user-name">👤 {user.fullName}</span>
                <button onClick={handleLogout} className="nav-link logout-btn">
                  Đăng xuất
                </button>
              </li>
            </>
          ) : (
            <>
              <li className="nav-item">
                <Link to="/login" className="nav-link">Đăng nhập</Link>
              </li>
              <li className="nav-item">
                <Link to="/register" className="nav-link">Đăng ký</Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};
