import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import '../styles/MovieForm.css';

export const MovieForm = () => {
  const { id } = useParams();
  const { movies, addMovie, updateMovie, showNotification } = useAppContext();
  const navigate = useNavigate();
  const movieToEdit = id ? movies.find(m => m.id === parseInt(id)) : null;
  
  const [formData, setFormData] = useState(() => movieToEdit ? { ...movieToEdit } : {
    title: '',
    genre: '',
    duration: '',
    poster: '🎬',
    description: '',
    releaseDate: '',
    price: '',
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!formData.title) newErrors.title = 'Tên phim không được để trống';
    if (!formData.genre) newErrors.genre = 'Thể loại không được để trống';
    if (!formData.duration || formData.duration <= 0) newErrors.duration = 'Thời lượng phải lớn hơn 0';
    if (!formData.price || formData.price <= 0) newErrors.price = 'Giá vé phải lớn hơn 0';
    if (!formData.releaseDate) newErrors.releaseDate = 'Ngày phát hành không được để trống';
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (movieToEdit?.id) {
      updateMovie(movieToEdit.id, formData);
    } else {
      addMovie({
        ...formData,
        duration: parseInt(formData.duration),
        price: parseInt(formData.price),
      });
    }
    navigate('/movies');
  };

  return (
    <div className="movie-form-page">
      <form onSubmit={handleSubmit} className="movie-form">
        <h2>{movieToEdit ? 'Sửa phim' : 'Thêm phim mới'}</h2>

        <div className="form-group">
          <label htmlFor="title">Tên phim:</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Nhập tên phim"
          />
          {errors.title && <span className="error">{errors.title}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="genre">Thể loại:</label>
          <input
            type="text"
            id="genre"
            name="genre"
            value={formData.genre}
            onChange={handleChange}
            placeholder="Nhập thể loại (Action, Comedy, ...)"
          />
          {errors.genre && <span className="error">{errors.genre}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="duration">Thời lượng (phút):</label>
          <input
            type="number"
            id="duration"
            name="duration"
            value={formData.duration}
            onChange={handleChange}
            placeholder="Nhập thời lượng"
            min="1"
          />
          {errors.duration && <span className="error">{errors.duration}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="price">Giá vé (đ):</label>
          <input
            type="number"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="Nhập giá vé"
            min="1"
          />
          {errors.price && <span className="error">{errors.price}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="releaseDate">Ngày phát hành:</label>
          <input
            type="date"
            id="releaseDate"
            name="releaseDate"
            value={formData.releaseDate}
            onChange={handleChange}
          />
          {errors.releaseDate && <span className="error">{errors.releaseDate}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="poster">Biểu tượng phim:</label>
          <input
            type="text"
            id="poster"
            name="poster"
            value={formData.poster}
            onChange={handleChange}
            placeholder="Nhập emoji"
            maxLength="2"
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Mô tả:</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Nhập mô tả phim"
            rows="4"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {movieToEdit ? 'Cập nhật' : 'Thêm phim'}
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/movies')}>
            Hủy
          </button>
        </div>
      </form>
    </div>
  );
};
