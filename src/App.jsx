import { useState, useEffect } from "react";
import AuthForm from "./components/Authform.jsx";
import RegisterForm from "./components/RegisterForm.jsx";
import SymptomForm from "./components/Symptomform.jsx";
import RecommendationList from "./components/RecommendationList.jsx";
import AppointmentForm from "./components/Appointmentform.jsx";

export default function App() {
  const [showRec, setShowRec] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [showWelcome, setShowWelcome] = useState(true);
  const [showRegister, setShowRegister] = useState(false);

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-brandLite2 via-white to-brandLite flex items-center justify-center relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-brand/10 rounded-full animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-brandLite/20 rounded-full animate-pulse delay-1000"></div>
        </div>
        
        <div className="text-center animate-bounceIn relative z-10">
          <div className="w-24 h-24 bg-gradient-to-br from-brand to-brand/80 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl animate-pulse">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold gradient-text mb-4">HealthCare Pro</h1>
          <p className="text-gray-600 text-lg mb-8">Loading your health assistant...</p>
          <div className="flex justify-center space-x-2">
            <div className="w-3 h-3 bg-brand rounded-full animate-bounce"></div>
            <div className="w-3 h-3 bg-brand rounded-full animate-bounce delay-100"></div>
            <div className="w-3 h-3 bg-brand rounded-full animate-bounce delay-200"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-brandLite2 via-white to-brandLite relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-brand/5 rounded-full animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-brandLite/30 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-brand/5 to-brandLite/10 rounded-full animate-pulse delay-500"></div>
      </div>

      <header className="bg-white/90 backdrop-blur-md shadow-lg border-b border-brandLite/20 sticky top-0 z-50 animate-slideDown">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-brand to-brand/80 rounded-2xl flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <div>
                <h1 className="text-3xl font-bold gradient-text">HealthCare Pro</h1>
                <p className="text-sm text-gray-600">Your AI-Powered Health Assistant</p>
              </div>
            </div>
            {isAuthenticated && (
              <div className="flex items-center space-x-3 animate-fadeIn">
                <div className="w-10 h-10 bg-gradient-to-br from-brand to-brand/80 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-white text-sm font-medium">U</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-800">Welcome back!</p>
                  <p className="text-xs text-gray-500">Ready to help you</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

        <main className="max-w-7xl mx-auto px-6 py-8 relative z-10">
          {showRegister && !isAuthenticated ? (
            <RegisterForm 
              onAuthenticated={() => setIsAuthenticated(true)} 
              onBackToLogin={() => {
                console.log("Going back to login page");
                setShowRegister(false);
              }}
            />
          ) : showWelcome && !isAuthenticated ? (
          <div className="text-center animate-fadeIn">
            <div className="max-w-7xl mx-auto">
              {/* Hero Section */}
              <div className="relative mb-20">
                <div className="bg-gradient-to-r from-brand/10 via-brandLite/20 to-brand/10 rounded-4xl p-16 relative overflow-hidden">
                  <div className="relative z-10">
                    <h2 className="text-6xl font-bold text-gray-800 mb-6">
                      Welcome to Your <span className="gradient-text">Health Journey</span>
                    </h2>
                    <p className="text-2xl text-gray-600 mb-12 leading-relaxed max-w-4xl mx-auto">
                      Get personalized healthcare recommendations powered by AI. 
                      Simply describe your symptoms and we'll connect you with the right specialists.
                    </p>
                    
                    {/* Get Started Button */}
                    <div className="flex justify-center">
                      <button 
                        onClick={() => setShowWelcome(false)}
                        className="healthcare-button text-white px-12 py-4 rounded-2xl text-xl font-semibold hover:scale-105 transition-all duration-300 shadow-2xl"
                      >
                        Get Started
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : !isAuthenticated ? (
          <div className="min-h-screen flex flex-col">
            {/* Main Auth Section with Side Content */}
            <div className="flex-1 flex items-start justify-center pt-4">
              <div className="w-full max-w-6xl mx-auto px-6">
                <div className="grid lg:grid-cols-3 gap-8 items-start">
                  {/* Left Side - Healthcare Quote */}
                  <div className="hidden lg:block lg:col-span-1">
                    <div className="healthcare-card rounded-2xl p-6 shadow-xl border border-brandLite/20 relative overflow-hidden">
                      <div className="absolute inset-0 opacity-5">
                        <div className="absolute top-4 right-4 w-20 h-20 bg-brand rounded-full animate-float"></div>
                        <div className="absolute bottom-4 left-4 w-16 h-16 bg-brandLite rounded-full animate-float delay-500"></div>
                      </div>
                      <div className="relative z-10">
                        <div className="w-12 h-12 bg-gradient-to-br from-brand/10 to-brand/20 rounded-xl flex items-center justify-center mb-4">
                          <svg className="w-6 h-6 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                          </svg>
                        </div>
                        <blockquote className="text-gray-700 text-lg italic mb-4">
                          "Your health is your most valuable asset. Take care of it with the same dedication you give to your career."
                        </blockquote>
                        <div className="text-sm text-gray-600">
                          <p className="font-semibold">Dr. Sarah Johnson</p>
                          <p>Chief Medical Officer</p>
                        </div>
                      </div>
                    </div>
                  </div>

                    {/* Center - Auth Form */}
                    <div className="lg:col-span-1">
                      <div className="animate-fadeIn">
                        <AuthForm 
                          onAuthenticated={() => setIsAuthenticated(true)} 
                          onShowRegister={() => {
                            console.log("Setting showRegister to true");
                            setShowRegister(true);
                          }}
                        />
                      </div>
                    </div>

                  {/* Right Side - Healthcare Stats */}
                  <div className="hidden lg:block lg:col-span-1">
                    <div className="healthcare-card rounded-2xl p-6 shadow-xl border border-brandLite/20 relative overflow-hidden">
                      <div className="absolute inset-0 opacity-5">
                        <div className="absolute top-6 left-6 w-24 h-24 bg-brand rounded-full animate-pulse-slow"></div>
                        <div className="absolute bottom-6 right-6 w-20 h-20 bg-brandLite rounded-full animate-pulse-slow delay-1000"></div>
                      </div>
                      <div className="relative z-10">
                        <div className="w-12 h-12 bg-gradient-to-br from-brand/10 to-brand/20 rounded-xl flex items-center justify-center mb-4">
                          <svg className="w-6 h-6 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                          </svg>
                        </div>
                        <h3 className="text-lg font-bold text-gray-800 mb-4">Why Choose Us?</h3>
                        <div className="space-y-3">
                          <div className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-brand rounded-full"></div>
                            <span className="text-sm text-gray-600">AI-Powered Health Analysis</span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-brand rounded-full"></div>
                            <span className="text-sm text-gray-600">24/7 Medical Support</span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-brand rounded-full"></div>
                            <span className="text-sm text-gray-600">Expert Specialist Network</span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-brand rounded-full"></div>
                            <span className="text-sm text-gray-600">HIPAA Compliant & Secure</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Bottom Healthcare Sections */}
            <div className="bg-gradient-to-r from-brand/5 to-brandLite/10 py-8 mt-16">
              <div className="max-w-6xl mx-auto px-6">
                {/* Compact Availability Section */}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">Always Available for Your Health</h3>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="healthcare-card rounded-2xl p-6 shadow-lg border border-brandLite/20 hover:shadow-xl transition-all duration-300 group">
                      <div className="w-12 h-12 bg-gradient-to-br from-brand/10 to-brand/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                        <svg className="w-6 h-6 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <h4 className="text-lg font-bold text-gray-800 mb-2">24/7 Availability</h4>
                      <p className="text-gray-600 text-sm">Our AI health assistant is always ready to help you.</p>
                    </div>
                    
                    <div className="healthcare-card rounded-2xl p-6 shadow-lg border border-brandLite/20 hover:shadow-xl transition-all duration-300 group">
                      <div className="w-12 h-12 bg-gradient-to-br from-brand/10 to-brand/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                        <svg className="w-6 h-6 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <h4 className="text-lg font-bold text-gray-800 mb-2">Instant Response</h4>
                      <p className="text-gray-600 text-sm">Get immediate health insights and recommendations.</p>
                    </div>
                    
                    <div className="healthcare-card rounded-2xl p-6 shadow-lg border border-brandLite/20 hover:shadow-xl transition-all duration-300 group">
                      <div className="w-12 h-12 bg-gradient-to-br from-brand/10 to-brand/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                        <svg className="w-6 h-6 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      </div>
                      <h4 className="text-lg font-bold text-gray-800 mb-2">Secure & Private</h4>
                      <p className="text-gray-600 text-sm">Your health data is protected with enterprise-grade security.</p>
                    </div>
                  </div>
                </div>
                
                {/* Compact Trusted Results Section */}
                <div className="healthcare-card rounded-2xl p-8 shadow-xl border border-brandLite/20 relative overflow-hidden">
                  <div className="relative z-10 text-center">
                    <h3 className="text-2xl font-bold text-gray-800 mb-6">Trusted by Healthcare Professionals</h3>
                    <div className="grid md:grid-cols-4 gap-6 mb-6">
                      <div className="text-center group">
                        <div className="text-3xl font-bold text-brand mb-2 group-hover:scale-110 transition-transform duration-300">10K+</div>
                        <div className="text-gray-600 text-sm">Patients Helped</div>
                        <div className="w-8 h-1 bg-gradient-to-r from-brand to-brandLite mx-auto mt-2 rounded-full"></div>
                      </div>
                      <div className="text-center group">
                        <div className="text-3xl font-bold text-brand mb-2 group-hover:scale-110 transition-transform duration-300">500+</div>
                        <div className="text-gray-600 text-sm">Specialists</div>
                        <div className="w-8 h-1 bg-gradient-to-r from-brand to-brandLite mx-auto mt-2 rounded-full"></div>
                      </div>
                      <div className="text-center group">
                        <div className="text-3xl font-bold text-brand mb-2 group-hover:scale-110 transition-transform duration-300">98%</div>
                        <div className="text-gray-600 text-sm">Accuracy Rate</div>
                        <div className="w-8 h-1 bg-gradient-to-r from-brand to-brandLite mx-auto mt-2 rounded-full"></div>
                      </div>
                      <div className="text-center group">
                        <div className="text-3xl font-bold text-brand mb-2 group-hover:scale-110 transition-transform duration-300">24/7</div>
                        <div className="text-gray-600 text-sm">Available</div>
                        <div className="w-8 h-1 bg-gradient-to-r from-brand to-brandLite mx-auto mt-2 rounded-full"></div>
                      </div>
                    </div>
                    
                    <div className="flex justify-center space-x-6">
                      <div className="flex items-center space-x-1 text-gray-600">
                        <svg className="w-4 h-4 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-sm font-semibold">HIPAA Compliant</span>
                      </div>
                      <div className="flex items-center space-x-1 text-gray-600">
                        <svg className="w-4 h-4 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-sm font-semibold">FDA Approved</span>
                      </div>
                      <div className="flex items-center space-x-1 text-gray-600">
                        <svg className="w-4 h-4 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-sm font-semibold">Medical Grade</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-8 animate-fadeIn">
            <div className="space-y-6">
        <SymptomForm onSubmitted={() => setShowRec(true)} />
            </div>

            <div className="space-y-6">
              {showRec && (
                <div className="space-y-6 animate-slideUp">
                  <RecommendationList />
                  <AppointmentForm />
                </div>
              )}
            </div>
          </div>
        )}

      </main>
    </div>
  );
}