import React from 'react';
import '../styles/PaymentForm.css';

export const PaymentForm = ({ bookingInfo, onPaymentSubmit, isProcessing }) => {
  const [cardData, setCardData] = React.useState({
    cardNumber: '4532123456789010',
    cardName: 'JOHN DOE',
    expiryDate: '12/26',
    cvv: '123',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCardData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onPaymentSubmit(cardData);
  };

  return (
    <div className="payment-form">
      <h2>Thanh toán</h2>
      
      <div className="booking-summary">
        <h3>Tóm tắt đơn hàng</h3>
        <p><strong>Phim:</strong> {bookingInfo.movieTitle}</p>
        <p><strong>Ghế:</strong> {bookingInfo.seats.join(', ')}</p>
        <p><strong>Số lượng:</strong> {bookingInfo.seats.length}</p>
        <p><strong>Giá vé:</strong> {bookingInfo.ticketPrice.toLocaleString('vi-VN')}₫/vé</p>
        <p><strong>Tổng tiền:</strong> <span className="total-price">{bookingInfo.totalPrice.toLocaleString('vi-VN')}₫</span></p>
      </div>

      <form onSubmit={handleSubmit} className="card-form">
        <h3>Thông tin thẻ thanh toán (Giả lập)</h3>
        
        <div className="form-group">
          <label htmlFor="cardNumber">Số thẻ:</label>
          <input
            type="text"
            id="cardNumber"
            name="cardNumber"
            value={cardData.cardNumber}
            onChange={handleChange}
            placeholder="1234 5678 9012 3456"
            maxLength="19"
            disabled={isProcessing}
          />
        </div>

        <div className="form-group">
          <label htmlFor="cardName">Tên chủ thẻ:</label>
          <input
            type="text"
            id="cardName"
            name="cardName"
            value={cardData.cardName}
            onChange={handleChange}
            placeholder="JOHN DOE"
            disabled={isProcessing}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="expiryDate">Ngày hết hạn:</label>
            <input
              type="text"
              id="expiryDate"
              name="expiryDate"
              value={cardData.expiryDate}
              onChange={handleChange}
              placeholder="MM/YY"
              maxLength="5"
              disabled={isProcessing}
            />
          </div>

          <div className="form-group">
            <label htmlFor="cvv">CVV:</label>
            <input
              type="text"
              id="cvv"
              name="cvv"
              value={cardData.cvv}
              onChange={handleChange}
              placeholder="123"
              maxLength="3"
              disabled={isProcessing}
            />
          </div>
        </div>

        <button type="submit" className="btn btn-primary" disabled={isProcessing}>
          {isProcessing ? 'Đang xử lý thanh toán...' : `Thanh toán ${bookingInfo.totalPrice.toLocaleString('vi-VN')}₫`}
        </button>
      </form>

      <p className="payment-note">💳 Đây là giả lập. Bạn có thể nhập bất kỳ dữ liệu nào.</p>
    </div>
  );
};
