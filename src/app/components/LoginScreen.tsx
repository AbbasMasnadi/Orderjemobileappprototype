import { useState } from 'react';
import { User, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';

interface LoginScreenProps {
  onLogin: () => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [isVisitor, setIsVisitor] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validate credentials
    if (isVisitor) {
      // Visitor login: email "7654321" and password "7654321"
      if (username === '7654321' && password === '7654321') {
        onLogin();
      } else {
        setError('Invalid visitor credentials. Use 7654321 for both email and password.');
      }
    } else {
      // Student/Staff login: username "1234567" and password "1234567"
      if (username === '1234567' && password === '1234567') {
        onLogin();
      } else {
        setError('Invalid credentials. Use 1234567 for both username and password.');
      }
    }
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-primary to-primary/90">
      {/* Logo & Branding */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-8">
        <div className="w-24 h-24 bg-white rounded-3xl shadow-2xl flex items-center justify-center mb-6">
          <span className="text-4xl text-primary">JE</span>
        </div>
        <h1 className="text-white text-4xl mb-2">Order JE!</h1>
        <p className="text-white/90 text-center text-sm max-w-[280px]">
          Your campus food & mart ordering platform for IIUM students
        </p>
      </div>

      {/* Login Form */}
      <div className="bg-white rounded-t-[40px] px-6 pt-8 pb-12 shadow-2xl">
        <h2 className="text-gray-800 text-2xl mb-2">Welcome Back</h2>
        <p className="text-gray-500 text-sm mb-8">Sign in to continue ordering</p>

        <form onSubmit={handleLogin} className="space-y-5">
          {/* Username/Email Input */}
          <div>
            <label className="block text-sm text-gray-700 mb-2">
              {isVisitor ? 'Email Address' : 'Username'}
            </label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={isVisitor ? 'Enter your email' : 'Enter your matric/staff no'}
                className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                required
              />
            </div>
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-sm text-gray-700 mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full pl-12 pr-12 py-4 bg-gray-50 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl">
              <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {/* Remember & Forgot */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-gray-600 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
              />
              <span>Remember me</span>
            </label>
            <button type="button" className="text-primary hover:text-primary/80">
              Forgot Password?
            </button>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-primary text-white py-4 rounded-2xl shadow-lg hover:bg-primary/90 transition-all active:scale-98 mt-6"
          >
            Sign In
          </button>

          {/* Visitor Toggle */}
          <div className="text-center text-sm text-gray-600 mt-6">
            {isVisitor ? 'IIUM Student/Staff?' : 'Are you a visitor?'}{' '}
            <button
              type="button"
              onClick={() => {
                setIsVisitor(!isVisitor);
                setUsername('');
                setPassword('');
                setError('');
              }}
              className="text-primary hover:text-primary/80"
            >
              {isVisitor ? 'Sign In Here' : 'Click Here'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}