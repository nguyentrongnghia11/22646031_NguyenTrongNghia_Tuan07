import React, { createContext, useState, useContext, useCallback, useEffect } from 'react';
import { movieAPI, bookingAPI } from '../services/api';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [notification, setNotification] = useState(null);
  const [movies, setMovies] = useState([]);
  const [moviesLoading, setMoviesLoading] = useState(true);
  const [moviesError, setMoviesError] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [currentBooking, setCurrentBooking] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);

  useEffect(() => {
    const fetchMovies = async () => {
      setMoviesLoading(true);
      setMoviesError(null);
      try {
        const data = await movieAPI.getAll();
        // Map API data to component format
        const mappedMovies = data.map(movie => ({
          ...movie,
          genre: movie.genre || 'Unknown',
          poster: movie.imageUrl ? '🎬' : '🎬',
          releaseDate: movie.createdAt ? movie.createdAt.split('T')[0] : new Date().toISOString().split('T')[0],
          price: movie.price || 150000,
        }));
        setMovies(mappedMovies);
      } catch (error) {
        console.error('Failed to fetch movies:', error);
        setMoviesError(error.message);
        // Fallback to empty array if API fails
        setMovies([]);
      } finally {
        setMoviesLoading(false);
      }
    };

    fetchMovies();
  }, []);

  const showNotification = useCallback((message, type = 'success', duration = 3000) => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), duration);
  }, []);

  const addMovie = useCallback(async (movie) => {
    try {
      const newMovie = await movieAPI.create({
        title: movie.title,
        description: movie.description,
        duration: parseInt(movie.duration),
        genre: movie.genre,
        price: parseInt(movie.price),
        releaseDate: movie.releaseDate,
      });
      
      const mappedMovie = {
        ...newMovie,
        poster: movie.poster || '🎬',
      };
      
      setMovies(prev => [...prev, mappedMovie]);
      showNotification(`Phim "${newMovie.title}" đã được thêm thành công`, 'success');
    } catch (error) {
      showNotification(`Lỗi khi thêm phim: ${error.message}`, 'error');
    }
  }, [showNotification]);

  const updateMovie = useCallback(async (id, updatedMovie) => {
    try {
      await movieAPI.update(id, {
        title: updatedMovie.title,
        description: updatedMovie.description,
        duration: parseInt(updatedMovie.duration),
        genre: updatedMovie.genre,
        price: parseInt(updatedMovie.price),
        releaseDate: updatedMovie.releaseDate,
      });
      
      setMovies(prev => prev.map(m => m.id === id ? { ...m, ...updatedMovie } : m));
      showNotification(`Phim đã được cập nhật thành công`, 'success');
    } catch (error) {
      showNotification(`Lỗi khi cập nhật phim: ${error.message}`, 'error');
    }
  }, [showNotification]);

  const deleteMovie = useCallback(async (id) => {
    try {
      await movieAPI.delete(id);
      setMovies(prev => prev.filter(m => m.id !== id));
      showNotification('Phim đã được xóa', 'success');
    } catch (error) {
      showNotification(`Lỗi khi xóa phim: ${error.message}`, 'error');
    }
  }, [showNotification]);

  const createBooking = useCallback(async (booking, userId) => {
    try {
      // Create booking for each selected seat
      const bookingPromises = booking.seats.map(seatNumber =>
        bookingAPI.create({
          userId: userId,
          movieId: booking.movieId,
          seatNumber: seatNumber,
        })
      );
      
      const results = await Promise.all(bookingPromises);
      
      const bookingData = {
        ...booking,
        id: results[0]?.id,
        status: 'pending',
        createdAt: new Date().toISOString(),
      };
      
      setBookings(prev => [...prev, bookingData]);
      setCurrentBooking(bookingData);
      showNotification(`Đặt vé thành công cho ${booking.seats.length} ghế`, 'success');
      return bookingData;
    } catch (error) {
      showNotification(`Lỗi khi tạo booking: ${error.message}`, 'error');
      throw error;
    }
  }, [showNotification]);

  const updateBookingStatus = useCallback(async (bookingId, status) => {
    try {
      await bookingAPI.updateStatus(bookingId, status);
      
      setBookings(prev => 
        prev.map(b => b.id === bookingId ? { ...b, status } : b)
      );
      if (currentBooking?.id === bookingId) {
        setCurrentBooking(prev => ({ ...prev, status }));
      }
    } catch (error) {
      showNotification(`Lỗi khi cập nhật booking: ${error.message}`, 'error');
    }
  }, [currentBooking, showNotification]);

  const value = {
    notification,
    showNotification,
    movies,
    moviesLoading,
    moviesError,
    addMovie,
    updateMovie,
    deleteMovie,
    bookings,
    currentBooking,
    setCurrentBooking,
    createBooking,
    updateBookingStatus,
    selectedSeats,
    setSelectedSeats,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};
