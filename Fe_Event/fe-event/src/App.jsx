import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { AuthProvider } from './context/AuthContext';
import { Navigation } from './components/Navigation';
import { Notification } from './components/Notification';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Movies } from './pages/Movies';
import { MovieForm } from './pages/MovieForm';
import { Booking } from './pages/Booking';
import { Payment } from './pages/Payment';
import { Checkout } from './pages/Checkout';
import { useAppContext } from './context/AppContext';
import './styles/global.css';
import './App.css';

const AppContent = () => {
  const { notification } = useAppContext();

  return (
    <>
      <Navigation />
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
        />
      )}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/movies/new" element={<MovieForm />} />
          <Route path="/movies/:id/edit" element={<MovieForm />} />
          <Route path="/booking/:movieId" element={<Booking />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppProvider>
          <AppContent />
        </AppProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;


