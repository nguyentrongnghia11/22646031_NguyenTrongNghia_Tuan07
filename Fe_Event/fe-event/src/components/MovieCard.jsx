import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/MovieCard.css';

export const MovieCard = ({ movie, onEdit, onDelete, canEdit = false }) => {
  return (
    <div className="movie-card">
      <div className="movie-poster">
        {movie.imageUrl ? (
          <img src={movie.imageUrl} alt={movie.title} />
        ) : (
          <span>{movie.poster || '🎬'}</span>
        )}
      </div>
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p className="genre">{movie.genre || 'Unknown'}</p>
        <p className="duration">⏱️ {movie.duration} phút</p>
        <p className="description">{movie.description}</p>
        {movie.price && <p className="price">Giá: {movie.price.toLocaleString('vi-VN')}₫</p>}
        {movie.releaseDate && <p className="release-date">📅 {movie.releaseDate}</p>}
        <div className="movie-actions">
          <Link to={`/booking/${movie.id}`} className="btn btn-primary">
            Đặt vé
          </Link>
          {canEdit && (
            <>
              <Link to={`/movies/${movie.id}/edit`} className="btn btn-secondary">
                Sửa
              </Link>
              <button onClick={() => onDelete(movie.id)} className="btn btn-danger">
                Xóa
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
