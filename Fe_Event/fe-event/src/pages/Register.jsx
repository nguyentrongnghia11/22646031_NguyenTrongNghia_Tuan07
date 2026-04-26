import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { RegisterForm } from '../components/RegisterForm';
import '../styles/RegisterPage.css';

export const Register = () => {
  const { register, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    try {
      await register(formData.email, formData.password, formData.fullName);
      navigate('/movies');
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="register-page">
      <div className="register-container">
        <RegisterForm onSubmit={handleSubmit} isLoading={isLoading} />
      </div>
    </div>
  );
};
