import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Home.css';

export const Home = () => {
  const { user } = useAuth();

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>🎬 Chào mừng đến với Event Booking</h1>
          <p>Đặt vé xem phim yêu thích của bạn một cách dễ dàng</p>
          <div className="hero-buttons">
            <Link to="/movies" className="btn btn-primary btn-large">
              Xem danh sách phim
            </Link>
            {!user && (
              <Link to="/login" className="btn btn-secondary btn-large">
                Đăng nhập
              </Link>
            )}
          </div>
        </div>
      </section>

      <section className="features">
        <h2>Tính năng chính</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🎥</div>
            <h3>Danh sách phim</h3>
            <p>Xem các bộ phim mới nhất và phổ biến</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🪑</div>
            <h3>Chọn ghế</h3>
            <p>Chọn ghế yêu thích của bạn một cách dễ dàng</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💳</div>
            <h3>Thanh toán</h3>
            <p>Thanh toán an toàn và tiện lợi</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📧</div>
            <h3>Thông báo</h3>
            <p>Nhận thông báo khi đặt vé thành công</p>
          </div>
        </div>
      </section>
    </div>
  );
};
