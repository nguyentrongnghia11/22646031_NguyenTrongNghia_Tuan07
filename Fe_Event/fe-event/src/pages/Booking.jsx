import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { SeatSelection } from '../components/SeatSelection';
import '../styles/Booking.css';

export const Booking = () => {
  const { movieId } = useParams();
  const navigate = useNavigate();
  const { movies, setCurrentBooking, setSelectedSeats } = useAppContext();
  const { user, isAuthenticated } = useAuth();
  const [step, setStep] = useState(1);
  const [selectedSeatsLocal, setSelectedSeatsLocal] = useState([]);

  const movie = movies.find(m => m.id === parseInt(movieId));

  if (!isAuthenticated) {
    return (
      <div className="booking-page">
        <div className="auth-required">
          <h2>Vui lòng đăng nhập</h2>
          <p>Bạn cần đăng nhập để đặt vé</p>
          <button onClick={() => navigate('/login')} className="btn btn-primary">
            Đăng nhập
          </button>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="booking-page">
        <div className="not-found">
          <h2>Phim không tìm thấy</h2>
          <button onClick={() => navigate('/movies')} className="btn btn-primary">
            Quay lại danh sách phim
          </button>
        </div>
      </div>
    );
  }

  const handleSeatsSelect = (seats) => {
    setSelectedSeatsLocal(seats);
    setStep(2);
  };

  const handleConfirmBooking = () => {
    setSelectedSeats(selectedSeatsLocal);
    setCurrentBooking({
      movieId: movie.id,
      movieTitle: movie.title,
      seats: selectedSeatsLocal,
      ticketPrice: movie.price,
      totalPrice: movie.price * selectedSeatsLocal.length,
      userEmail: user.email,
      userName: user.fullName,
    });
    navigate('/payment');
  };

  return (
    <div className="booking-page">
      <div className="booking-container">
        <h1>Đặt vé - {movie.title}</h1>

        <div className="movie-info-booking">
          <div className="movie-poster-large">{movie.poster}</div>
          <div className="movie-details">
            <h2>{movie.title}</h2>
            <p><strong>Thể loại:</strong> {movie.genre}</p>
            <p><strong>Thời lượng:</strong> {movie.duration} phút</p>
            <p><strong>Giá vé:</strong> {movie.price.toLocaleString('vi-VN')}₫</p>
            <p><strong>Mô tả:</strong> {movie.description}</p>
          </div>
        </div>

        {step === 1 && (
          <SeatSelection
            onSeatsSelect={handleSeatsSelect}
            selectedSeats={selectedSeatsLocal}
          />
        )}

        {step === 2 && (
          <div className="booking-confirmation">
            <h3>Xác nhận đặt vé</h3>
            <div className="confirmation-details">
              <p><strong>Phim:</strong> {movie.title}</p>
              <p><strong>Ghế:</strong> {selectedSeatsLocal.join(', ')}</p>
              <p><strong>Số lượng vé:</strong> {selectedSeatsLocal.length}</p>
              <p><strong>Giá vé:</strong> {movie.price.toLocaleString('vi-VN')}₫/vé</p>
              <p className="total"><strong>Tổng tiền:</strong> {(movie.price * selectedSeatsLocal.length).toLocaleString('vi-VN')}₫</p>
            </div>
            <div className="confirmation-actions">
              <button onClick={() => setStep(1)} className="btn btn-secondary">
                Chọn ghế lại
              </button>
              <button onClick={handleConfirmBooking} className="btn btn-primary">
                Tiếp tục thanh toán
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
