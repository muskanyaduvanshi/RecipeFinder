import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

// Provides access to authentication state and actions from any component
const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default useAuth;
