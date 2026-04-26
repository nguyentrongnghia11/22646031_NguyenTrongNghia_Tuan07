import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { PaymentForm } from '../components/PaymentForm';
import '../styles/Payment.css';

export const Payment = () => {
  const { currentBooking, createBooking, updateBookingStatus, showNotification } = useAppContext();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  if (!currentBooking) {
    return (
      <div className="payment-page">
        <div className="error-message">
          <h2>Không có thông tin đặt vé</h2>
          <button onClick={() => navigate('/movies')} className="btn btn-primary">
            Quay lại danh sách phim
          </button>
        </div>
      </div>
    );
  }

  const handlePaymentSubmit = async (cardData) => {
    setIsProcessing(true);
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Create booking with userId
      const booking = await createBooking({
        movieId: currentBooking.movieId,
        movieTitle: currentBooking.movieTitle,
        seats: currentBooking.seats,
        ticketPrice: currentBooking.ticketPrice,
        totalPrice: currentBooking.totalPrice,
        userEmail: currentBooking.userEmail,
        userName: currentBooking.userName,
        cardLast4: cardData.cardNumber.slice(-4),
      }, user.id);

      // Show success notification
      showNotification(`✅ Đặt vé thành công! Mã đơn hàng: ${booking.id}`, 'success', 5000);

      // Navigate to checkout
      setTimeout(() => {
        navigate('/checkout');
      }, 1500);
    } catch (error) {
      showNotification(`Lỗi thanh toán: ${error.message}`, 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="payment-page">
      <div className="payment-container">
        <PaymentForm
          bookingInfo={currentBooking}
          onPaymentSubmit={handlePaymentSubmit}
          isProcessing={isProcessing}
        />
      </div>
    </div>
  );
};
