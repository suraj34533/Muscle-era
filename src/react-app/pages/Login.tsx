import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { Eye, EyeOff, Mail, Lock, UserPlus } from 'lucide-react';

type View = 'login' | 'register';

const LoginPage: React.FC = () => {
  const [view, setView] = useState<View>('login');
  const { theme } = useTheme();

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className={`text-4xl md:text-6xl font-luxury font-bold mb-4 ${
            theme === 'dark'
              ? 'bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent'
              : 'bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent'
          }`}>
            Welcome to Muscle Era
          </h1>
          <p className={`text-lg font-elegant ${
            theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
          }`}>
            {view === 'login' ? 'Sign in to access your fitness journey' : 'Create your account to start your fitness journey'}
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, x: view === 'login' ? -50 : 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: view === 'login' ? 50 : -50 }}
            transition={{ duration: 0.5 }}
          >
            {view === 'login' ? (
              <LoginForm onViewChange={() => setView('register')} />
            ) : (
              <RegisterForm onViewChange={() => setView('login')} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

const LoginForm: React.FC<{ onViewChange: () => void }> = ({ onViewChange }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { login, loginAsGuest } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Invalid email or password');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGuestLogin = () => {
    loginAsGuest();
    navigate('/dashboard');
  };

  return (
    <div className={`p-8 rounded-2xl backdrop-blur-lg ${
        theme === 'dark'
          ? 'bg-slate-800/50 border border-cyan-500/20'
          : 'bg-white/70 border border-orange-200/50'
      }`}>
      <h2 className={`text-2xl font-elegant font-semibold mb-6 ${
        theme === 'dark' ? 'text-cyan-300' : 'text-orange-600'
      }`}>
        Sign In
      </h2>
      <form onSubmit={handleLogin} className="space-y-6">
        <InputField icon={Mail} type="email" value={email} onChange={setEmail} placeholder="Email" />
        <InputField icon={Lock} type={showPassword ? 'text' : 'password'} value={password} onChange={setPassword} placeholder="Password" showPasswordToggle onShowPasswordToggle={() => setShowPassword(!showPassword)} isPasswordVisible={showPassword} />
        {error && <div className="text-red-500 text-sm bg-red-100 dark:bg-red-900/20 p-3 rounded-lg">{error}</div>}
        <motion.button type="submit" disabled={isLoading} className={`w-full py-3 rounded-lg font-semibold text-white transition-all duration-300 ${
            theme === 'dark'
              ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700'
              : 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600'
          } disabled:opacity-50 disabled:cursor-not-allowed shadow-lg`} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          {isLoading ? 'Signing In...' : 'Sign In'}
        </motion.button>
      </form>
      <div className="mt-6 text-center text-sm">
        <p className="text-gray-500 dark:text-gray-400">Don't have an account? <button onClick={onViewChange} className="font-semibold text-cyan-400 hover:text-cyan-300">Register here</button></p>
        <p className="mt-4 text-gray-500 dark:text-gray-400">Or</p>
        <motion.button onClick={handleGuestLogin} className={`w-full py-3 mt-4 rounded-lg font-semibold transition-all duration-300 ${
            theme === 'dark'
              ? 'bg-gray-700 text-white hover:bg-gray-600'
              : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
          } shadow-lg`} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          Continue as Guest
        </motion.button>
      </div>
    </div>
  );
};

const RegisterForm: React.FC<{ onViewChange: () => void }> = ({ onViewChange }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { register } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setIsLoading(true);
    setError('');
    
    try {
      await register(name, email, password);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Failed to register');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`p-8 rounded-2xl backdrop-blur-lg ${
        theme === 'dark'
          ? 'bg-slate-800/50 border border-cyan-500/20'
          : 'bg-white/70 border border-orange-200/50'
      }`}>
      <h2 className={`text-2xl font-elegant font-semibold mb-2 ${
        theme === 'dark' ? 'text-cyan-300' : 'text-orange-600'
      }`}>
        Register
      </h2>
      <p className="text-sm mb-6 font-elegant text-cyan-400">Create your account to start your fitness journey</p>
      <form onSubmit={handleRegister} className="space-y-6">
        <InputField icon={UserPlus} type="text" value={name} onChange={setName} placeholder="Full Name" />
        <InputField icon={Mail} type="email" value={email} onChange={setEmail} placeholder="Email" />
        <InputField icon={Lock} type={showPassword ? 'text' : 'password'} value={password} onChange={setPassword} placeholder="Password" showPasswordToggle onShowPasswordToggle={() => setShowPassword(!showPassword)} isPasswordVisible={showPassword} />
        <InputField icon={Lock} type={showConfirmPassword ? 'text' : 'password'} value={confirmPassword} onChange={setConfirmPassword} placeholder="Confirm Password" showPasswordToggle onShowPasswordToggle={() => setShowConfirmPassword(!showConfirmPassword)} isPasswordVisible={showConfirmPassword} />
        {error && <div className="text-red-500 text-sm bg-red-100 dark:bg-red-900/20 p-3 rounded-lg">{error}</div>}
        <motion.button type="submit" disabled={isLoading} className={`w-full py-3 rounded-lg font-semibold text-white transition-all duration-300 ${
            theme === 'dark'
              ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700'
              : 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600'
          } disabled:opacity-50 disabled:cursor-not-allowed shadow-lg`} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          {isLoading ? 'Creating Account...' : 'Register'}
        </motion.button>
      </form>
      <div className="mt-6 text-center text-sm">
        <p className="text-gray-500 dark:text-gray-400">Already have an account? <button onClick={onViewChange} className="font-semibold text-cyan-400 hover:text-cyan-300">Login here</button></p>
      </div>
    </div>
  );
};

const InputField: React.FC<{
  icon: React.ElementType;
  type: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  showPasswordToggle?: boolean;
  onShowPasswordToggle?: () => void;
  isPasswordVisible?: boolean;
}> = ({ icon: Icon, type, value, placeholder, onChange, showPasswordToggle, onShowPasswordToggle, isPasswordVisible }) => {
  const { theme } = useTheme();
  return (
    <div className="relative">
      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-400"><Icon size={20} /></div>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full p-3 pl-12 rounded-lg transition-all duration-200 ${
          theme === 'dark'
            ? 'bg-slate-900/50 border border-slate-600 text-white focus:border-cyan-500'
            : 'bg-white/80 border border-gray-300 text-gray-900 focus:border-orange-500'
        } focus:outline-none focus:ring-2 focus:ring-opacity-50 ${
          theme === 'dark' ? 'focus:ring-cyan-500' : 'focus:ring-orange-500'
        }`}
      />
      {showPasswordToggle && (
        <button type="button" onClick={onShowPasswordToggle} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600">
          {isPasswordVisible ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
        </button>
      )}
    </div>
  );
}

export default LoginPage;
