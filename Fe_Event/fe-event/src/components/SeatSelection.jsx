import React, { useState } from 'react';
import '../styles/SeatSelection.css';

const ROWS = ['A', 'B', 'C', 'D', 'E', 'F'];
const SEATS_PER_ROW = 8;

export const SeatSelection = ({ onSeatsSelect, selectedSeats = [] }) => {
  const [tempSelected, setTempSelected] = useState(selectedSeats);

  const toggleSeat = (seatId) => {
    setTempSelected(prev => {
      if (prev.includes(seatId)) {
        return prev.filter(s => s !== seatId);
      } else {
        return [...prev, seatId];
      }
    });
  };

  const handleConfirm = () => {
    onSeatsSelect(tempSelected);
  };

  const handleClear = () => {
    setTempSelected([]);
  };

  return (
    <div className="seat-selection">
      <h3>Chọn ghế</h3>
      <div className="screen">Màn hình</div>
      <div className="seats-grid">
        {ROWS.map(row => (
          <div key={row} className="seat-row">
            <span className="row-label">{row}</span>
            {Array.from({ length: SEATS_PER_ROW }, (_, i) => i + 1).map(num => {
              const seatId = `${row}${num}`;
              return (
                <button
                  key={seatId}
                  className={`seat ${tempSelected.includes(seatId) ? 'selected' : ''}`}
                  onClick={() => toggleSeat(seatId)}
                >
                  {num}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <div className="seat-legend">
        <div><span className="seat-available">◯</span> Trống</div>
        <div><span className="seat-selected">◉</span> Đã chọn</div>
      </div>
      <div className="selected-seats-info">
        <p>Ghế đã chọn: {tempSelected.length > 0 ? tempSelected.join(', ') : 'Chưa chọn'}</p>
      </div>
      <div className="selection-actions">
        <button onClick={handleConfirm} className="btn btn-primary" disabled={tempSelected.length === 0}>
          Xác nhận {tempSelected.length > 0 && `(${tempSelected.length} ghế)`}
        </button>
        <button onClick={handleClear} className="btn btn-secondary">
          Xóa lựa chọn
        </button>
      </div>
    </div>
  );
};
