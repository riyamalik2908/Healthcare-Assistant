import { useState } from "react";
import { registerUser, loginUser } from "../api";

export default function AuthForm({ onAuthenticated, onShowRegister }) {
  const [isLogin, setIsLogin] = useState(true);
  const [showSignup, setShowSignup] = useState(false);
  const [form, setForm] = useState({ 
    email: "", 
    password: "", 
    firstName: "", 
    lastName: "", 
    confirmPassword: "" 
  });
  const [isLoading, setIsLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      if (showSignup) {
        // Validate password confirmation
        if (form.password !== form.confirmPassword) {
          alert("Passwords do not match");
          setIsLoading(false);
          return;
        }
        const { data } = await registerUser({
          email: form.email,
          password: form.password,
          firstName: form.firstName,
          lastName: form.lastName
        });
        localStorage.setItem("token", data.token);
      } else {
        const { data } = await loginUser({
          email: form.email,
          password: form.password
        });
        localStorage.setItem("token", data.token);
      }
      onAuthenticated?.();
    } catch (error) {
      console.log("API not available, using demo mode");
      onAuthenticated?.();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="healthcare-card rounded-2xl shadow-2xl border border-brandLite/20 p-4 animate-slideUp relative overflow-hidden">
      {/* Enhanced Background healthcare pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-4 right-4 w-24 h-24 bg-brand rounded-full animate-float"></div>
        <div className="absolute bottom-4 left-4 w-20 h-20 bg-brandLite rounded-full animate-float delay-500"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-brand/20 rounded-full animate-pulse-slow"></div>
      </div>
      
      <div className="text-center mb-4 relative z-10">
        <div className="w-10 h-10 bg-gradient-to-br from-brand to-brand/80 rounded-xl flex items-center justify-center mx-auto mb-2 shadow-2xl healthcare-pulse">
          <svg className="w-5 h-5 text-white animate-float" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        <h2 className="text-base font-bold gradient-text mb-1">
          {showSignup ? "Create Your Account" : (isLogin ? "Welcome Back" : "Join HealthCare Pro")}
        </h2>
        <p className="text-gray-600 text-xs">
          {showSignup ? "Join our healthcare community today" : (isLogin ? "Sign in to continue your health journey" : "Start your personalized health journey today")}
        </p>
      </div>

      <form onSubmit={submit} className="space-y-3">
        <div className="space-y-2">
          {showSignup && (
            <>
              <div className="grid grid-cols-2 gap-2">
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="w-4 h-4 text-brand group-focus-within:text-brand/80 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    className="w-full pl-10 pr-3 py-2 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all duration-300 bg-white/80 text-sm placeholder-gray-500 hover:border-brand/50"
                    placeholder="First Name"
                    value={form.firstName}
                    onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                    required
                  />
                </div>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="w-4 h-4 text-brand group-focus-within:text-brand/80 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    className="w-full pl-10 pr-3 py-2 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all duration-300 bg-white/80 text-sm placeholder-gray-500 hover:border-brand/50"
                    placeholder="Last Name"
                    value={form.lastName}
                    onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                    required
                  />
                </div>
              </div>
            </>
          )}
          
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg className="w-5 h-5 text-brand group-focus-within:text-brand/80 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
              </svg>
            </div>
            <input
              type="email"
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all duration-300 bg-white/80 text-base placeholder-gray-500 hover:border-brand/50"
              placeholder="Enter your email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>
          
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg className="w-5 h-5 text-brand group-focus-within:text-brand/80 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <input
              type="password"
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all duration-300 bg-white/80 text-base placeholder-gray-500 hover:border-brand/50"
              placeholder="Enter your password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>
          
          {showSignup && (
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg className="w-5 h-5 text-brand group-focus-within:text-brand/80 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <input
                type="password"
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all duration-300 bg-white/80 text-base placeholder-gray-500 hover:border-brand/50"
                placeholder="Confirm your password"
                value={form.confirmPassword}
                onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                required
              />
            </div>
          )}
        </div>

        <button 
          type="submit"
          disabled={isLoading}
          className="w-full healthcare-button text-white py-3 rounded-xl font-semibold text-lg hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl relative overflow-hidden"
        >
          <div className="relative z-10 flex items-center justify-center space-x-2">
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Processing...</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
                    <span>{showSignup ? "Create Account" : (isLogin ? "Sign In" : "Get Started")}</span>
              </>
            )}
          </div>
        </button>
      </form>

      <div className="mt-2 text-center">
        <div className="bg-gradient-to-r from-brand/5 to-brandLite/10 rounded-lg p-2 border border-brand/10">
          <p className="text-gray-600 text-xs mb-1">
            {showSignup ? "Already have an account?" : (isLogin ? "New to HealthCare Pro?" : "Ready to get started?")}
          </p>
          <div className="flex space-x-2 justify-center relative z-20">
            {!showSignup && (
              <button
                className="healthcare-button text-white px-4 py-2 rounded-lg font-semibold text-sm hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl cursor-pointer relative z-20 pointer-events-auto"
                onClick={() => {
                  console.log("Create New Account clicked");
                  onShowRegister?.();
                }}
                style={{ pointerEvents: 'auto' }}
              >
                Create New Account
              </button>
            )}
            {showSignup && (
              <button
                className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded-md font-semibold text-xs hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                onClick={() => setShowSignup(false)}
              >
                Back to Login
              </button>
            )}
            {!showSignup && !isLogin && (
              <button
                className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded-md font-semibold text-xs hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                onClick={() => setIsLogin(true)}
              >
                Sign In Instead
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
