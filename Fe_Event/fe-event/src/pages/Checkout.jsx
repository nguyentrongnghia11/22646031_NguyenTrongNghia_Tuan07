import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import '../styles/Checkout.css';

export const Checkout = () => {
  const navigate = useNavigate();
  const { currentBooking, bookings } = useAppContext();

  if (!currentBooking) {
    return (
      <div className="checkout-page">
        <div className="error-message">
          <h2>Không có thông tin đặt vé</h2>
          <button onClick={() => navigate('/movies')} className="btn btn-primary">
            Quay lại danh sách phim
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <div className="success-message">
          <div className="success-icon">✅</div>
          <h1>Đặt vé thành công!</h1>
          <p>Cảm ơn bạn đã sử dụng dịch vụ của chúng tôi</p>
        </div>

        <div className="booking-details">
          <h2>Chi tiết đơn hàng</h2>
          <div className="detail-row">
            <span className="label">Mã đơn hàng:</span>
            <span className="value">{currentBooking.id}</span>
          </div>
          <div className="detail-row">
            <span className="label">Phim:</span>
            <span className="value">{currentBooking.movieTitle}</span>
          </div>
          <div className="detail-row">
            <span className="label">Ghế:</span>
            <span className="value">{currentBooking.seats.join(', ')}</span>
          </div>
          <div className="detail-row">
            <span className="label">Số lượng:</span>
            <span className="value">{currentBooking.seats.length} vé</span>
          </div>
          <div className="detail-row">
            <span className="label">Giá vé:</span>
            <span className="value">{currentBooking.ticketPrice.toLocaleString('vi-VN')}₫/vé</span>
          </div>
          <div className="detail-row total">
            <span className="label">Tổng tiền:</span>
            <span className="value">{currentBooking.totalPrice.toLocaleString('vi-VN')}₫</span>
          </div>
          <div className="detail-row">
            <span className="label">Trạng thái:</span>
            <span className="value status">Đã thanh toán</span>
          </div>
          <div className="detail-row">
            <span className="label">Thời gian đặt:</span>
            <span className="value">{new Date(currentBooking.createdAt).toLocaleString('vi-VN')}</span>
          </div>
        </div>

        <div className="notifications">
          <h3>📧 Thông báo</h3>
          <p>Vé của bạn đã được gửi tới email: <strong>{currentBooking.userEmail}</strong></p>
          <p>Vui lòng kiểm tra email để nhận vé và hướng dẫn chi tiết</p>
        </div>

        <div className="checkout-actions">
          <button onClick={() => navigate('/movies')} className="btn btn-primary">
            Đặt vé thêm
          </button>
          <button onClick={() => navigate('/')} className="btn btn-secondary">
            Về trang chủ
          </button>
        </div>

        <div className="all-bookings">
          <h3>Lịch sử đặt vé</h3>
          {bookings.length === 0 ? (
            <p>Chưa có đặt vé nào</p>
          ) : (
            <ul className="bookings-list">
              {bookings.map(booking => (
                <li key={booking.id}>
                  <span>{booking.movieTitle}</span>
                  <span>{booking.seats.join(', ')}</span>
                  <span className={`status ${booking.status}`}>{booking.status === 'completed' ? '✅ Đã thanh toán' : '⏳ Đang chờ'}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
