import React from 'react';
import { useAppContext } from '../context/AppContext';
import { MovieCard } from '../components/MovieCard';
import '../styles/Movies.css';

export const Movies = () => {
  const { movies, moviesLoading, moviesError, deleteMovie } = useAppContext();

  if (moviesLoading) {
    return (
      <div className="movies-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Đang tải danh sách phim...</p>
        </div>
      </div>
    );
  }

  if (moviesError) {
    return (
      <div className="movies-page">
        <div className="error-container">
          <p>⚠️ Lỗi khi tải danh sách phim: {moviesError}</p>
          <p>Vui lòng kiểm tra xem API backend đang chạy trên http://localhost:8080</p>
        </div>
      </div>
    );
  }

  return (
    <div className="movies-page">
      <div className="movies-header">
        <h1>Danh sách phim</h1>
        <p>Chọn phim để xem chi tiết và đặt vé</p>
      </div>

      {movies.length === 0 ? (
        <div className="no-movies">
          <p>Hiện chưa có phim nào</p>
        </div>
      ) : (
        <div className="movies-grid">
          {movies.map(movie => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onDelete={deleteMovie}
              canEdit={true}
            />
          ))}
        </div>
      )}
    </div>
  );
};
